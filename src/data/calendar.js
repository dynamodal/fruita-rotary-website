// Reads the club's public Google Calendar feed when the site is built
// and returns the next few months of events, with repeating meetings expanded.
// If the feed can't be reached, the build still succeeds and the page shows a link instead.
import ICAL from 'ical.js';

const FEED =
  'https://calendar.google.com/calendar/ical/rotaryclub.fruita%40gmail.com/public/basic.ics';
const TZ = 'America/Denver';

export async function getUpcomingEvents({ days = 120, limit = 12 } = {}) {
  let text;
  try {
    const res = await fetch(FEED, { signal: AbortSignal.timeout(15000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    text = await res.text();
  } catch (err) {
    console.warn(`[calendar] could not load feed: ${err.message}`);
    return null;
  }

  const comp = new ICAL.Component(ICAL.parse(text));
  for (const tz of comp.getAllSubcomponents('vtimezone')) {
    ICAL.TimezoneService.register(new ICAL.Timezone(tz));
  }

  // Group by UID so moved or cancelled single meetings override their series.
  const masters = new Map();
  const exceptions = [];
  for (const v of comp.getAllSubcomponents('vevent')) {
    const ev = new ICAL.Event(v);
    if (ev.isRecurrenceException()) exceptions.push(ev);
    else masters.set(ev.uid, ev);
  }
  for (const ex of exceptions) {
    const m = masters.get(ex.uid);
    if (m) m.relateException(ex);
  }

  const now = new Date();
  const end = new Date(now.getTime() + days * 86400000);
  const out = [];

  const push = (ev, start, finish) => {
    const s = start.toJSDate();
    if (s < now || s > end) return;
    if ((ev.component.getFirstPropertyValue('status') || '').toUpperCase() === 'CANCELLED') return;
    out.push({
      title: ev.summary || 'Event',
      location: ev.location || '',
      start: s,
      end: finish ? finish.toJSDate() : null,
      allDay: start.isDate,
    });
  };

  for (const ev of masters.values()) {
    if (!ev.isRecurring()) {
      push(ev, ev.startDate, ev.endDate);
      continue;
    }
    const it = ev.iterator();
    let next;
    let guard = 0;
    while ((next = it.next()) && guard++ < 500) {
      if (next.toJSDate() > end) break;
      const d = ev.getOccurrenceDetails(next);
      push(d.item, d.startDate, d.endDate);
    }
  }

  out.sort((a, b) => a.start - b.start);
  return out.slice(0, limit);
}

const dayFmt = new Intl.DateTimeFormat('en-US', { timeZone: TZ, weekday: 'short' });
const monFmt = new Intl.DateTimeFormat('en-US', { timeZone: TZ, month: 'short' });
const dateFmt = new Intl.DateTimeFormat('en-US', { timeZone: TZ, day: 'numeric' });
const timeFmt = new Intl.DateTimeFormat('en-US', { timeZone: TZ, hour: 'numeric', minute: '2-digit' });

export function formatEvent(e) {
  const time = e.allDay
    ? 'All day'
    : `${timeFmt.format(e.start)}${e.end ? ` – ${timeFmt.format(e.end)}` : ''}`;
  return {
    weekday: dayFmt.format(e.start),
    month: monFmt.format(e.start),
    day: dateFmt.format(e.start),
    time: time.replace(/:00/g, ''),
  };
}
