// Club facts used across the site.
// Edit here once and every page updates.

export const club = {
  name: 'Rotary Club of Fruita',
  tagline: 'Good People Doing Good Things',
  chartered: 1936,
  email: 'rotaryclub.fruita@gmail.com',
  mailingAddress: 'P.O. Box 471, Fruita, CO 81521',
  district: 'District 5470',
  districtUrl: 'https://rotary5470.com/clubinfo/fruita-rotary/',

  // TODO: replace with the club's Google Form link once it exists.
  interestFormUrl: '',

  // TODO: add once the club confirms it has a Facebook Page.
  facebookUrl: '',

  meetings: [
    { when: '1st Tuesday, 5:30 pm', what: 'Evening potluck. Bring a dish if you like, or just yourself.' },
    { when: '3rd Tuesday, noon', what: 'Lunch meeting, lunch provided.' },
  ],
  venue: {
    name: 'Rotary Room, 2nd floor, Fruita Civic Center',
    street: '325 E. Aspen Ave., Fruita, CO 81521',
    mapEmbed:
      'https://maps.google.com/maps?hl=en-US&q=325+E+Aspen+Ave,+Fruita,+CO+81521&z=17&output=embed',
    mapLink: 'https://maps.google.com/maps?q=325+E+Aspen+Ave,+Fruita,+CO+81521',
  },

  // The club's public Google Calendar (already public on the current site).
  // Planned: replace the embed with a styled list read from the calendar's public feed.
  calendarEmbed:
    'https://calendar.google.com/calendar/embed?src=rotaryclub.fruita%40gmail.com&ctz=America%2FDenver&mode=AGENDA&showTitle=0&showPrint=0&showTabs=1&showCalendars=0&showTz=0',
};

// Officers as listed on the District 5470 club page (Dec 2026). Confirm with the club.
export const officers = [
  { role: 'President', name: 'Joni Ellis' },
  { role: 'Vice President', name: 'Chris Endreson' },
  { role: 'Secretary', name: 'Karen Leonhart' },
  { role: 'Treasurer', name: 'Pat Wathen' },
  { role: 'Immediate Past President', name: 'Chris Endreson' },
  { role: 'Young Leaders Contact', name: 'Rena Kimball' },
  { role: 'Beermeister', name: 'Lou Mudd' },
];

export const news = [
  { title: 'In Focus: Fruita Rotary Club', source: 'Grand Junction Daily Sentinel', year: 2022, url: 'https://www.gjsentinel.com/lifestyle/you_saw_it/in-focus-fruita-rotary-club/article_7e2a708e-c711-11ec-8411-97c40f71b1d6.html' },
  { title: 'Fruita Monument graduates receive Rotary Club scholarships', source: 'Business Times', url: 'https://thebusinesstimes.com/fruita-monument-graduates-receive-rotary-club-scholarships/' },
  { title: 'Meet your neighbors: Fruita Rotary Club', source: 'Post Independent', url: 'https://www.postindependent.com/news/local/meet-your-neighbors-fruita-rotary-club/' },
  { title: 'Rotary club contributions buy equipment for Fruita hospital', source: 'Business Times', url: 'https://thebusinesstimes.com/rotary-club-contributions-buy-equipment-for-fruita-hospital/' },
  { title: 'Rotary clubs donate to Family Health West', source: 'KJCT8', year: 2020, url: 'https://www.kjct8.com/2020/09/11/rotary-clubs-donate-to-family-health-west/' },
  { title: 'Fruita Rotary on Epic Day of Service', source: 'Epic Day of Service', url: 'https://epicdayofservice.org/entry/2913/' },
  { title: 'Fruita Rotary Club provides valuable services to Fruita, including beer pouring', source: 'Blog post', year: 2015, url: 'https://arildefonso.wordpress.com/2015/10/26/fruita-rotary-club-provides-valuable-services-to-fruita-including-beer-pouring/' },
];
