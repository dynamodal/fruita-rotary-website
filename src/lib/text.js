// Turns the plain text members type in Pages CMS into safe HTML.
//   **bold**             -> <strong>bold</strong>
//   [[needs club input]] -> yellow highlight (shown in the draft)
//   blank line           -> new paragraph
const esc = (s) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function inline(s) {
  return esc(s)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[\[(.+?)\]\]/g, '<mark class="todo" title="Needs input from the club">$1</mark>');
}

export function paragraphs(s) {
  return String(s ?? '')
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => `<p>${inline(p)}</p>`)
    .join('');
}
