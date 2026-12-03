// Club facts used across the site.
// Members edit src/content/settings.json (through Pages CMS); this file adds fixed values.
import settings from '../content/settings.json';

const street = settings.venueStreet;
const q = encodeURIComponent(street);

export const club = {
  name: 'Rotary Club of Fruita',
  tagline: 'Good People Doing Good Things',
  chartered: 1936,
  district: 'District 5470',
  districtUrl: 'https://rotary5470.com/clubinfo/fruita-rotary/',
  email: settings.email,
  mailingAddress: settings.mailingAddress,
  interestFormUrl: settings.interestFormUrl,
  facebookUrl: settings.facebookUrl,
  meetings: settings.meetings,
  venue: {
    name: settings.venueName,
    street,
    mapEmbed: `https://maps.google.com/maps?hl=en-US&q=${q}&z=17&output=embed`,
    mapLink: `https://maps.google.com/maps?q=${q}`,
  },
};
