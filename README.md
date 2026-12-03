# Rotary Club of Fruita website

A small static website built with [Astro](https://astro.build) and published free on GitHub Pages.
Status: draft for the club to review (December 2026).

## Editing (for club members)

Most text, photos, officers, meeting times and news links are edited in [Pages CMS](https://app.pagescms.org), a free web editor.
Each save publishes to the website about a minute later.

- Text tips: `**bold**` makes text bold; `[[like this]]` shows as a yellow "needs input" highlight; a blank line starts a new paragraph.
- Photos: upload them in the Media section, then pick them in a photo field. Always fill in the photo description.
- Events are not edited here: add them to the club Google Calendar (`rotaryclub.fruita@gmail.com`). The site reads the calendar's public feed every time it builds (every save, and nightly), so new events appear by the next morning.

What the editor shows is defined in `.pages.yml`.

## Where things live (for whoever maintains the site)

- Editable content: `src/content/*.json` (settings, home, what-we-do, about, join, news).
- Page layouts: `src/pages/` (one file per page), `src/layouts/Base.astro` (header, footer, draft banner), `src/styles/global.css`.
- Fixed club facts (name, district link) and the map links: `src/data/club.js`.
- Calendar import: `src/data/calendar.js`.
- Photos: `public/photos/` (first set copied from the club's Google Site in Dec 2026, resized to 1400px wide with metadata stripped).

## Setting up Pages CMS (one time)

1. Sign in at https://app.pagescms.org with the GitHub account that administers this repository.
2. Install the Pages CMS GitHub App when asked, giving it access to this repository only.
3. Open the repository in Pages CMS; it reads `.pages.yml`.
4. Invite club editors by email under Collaborators. They sign in with an emailed link and don't need GitHub accounts.

## Run it locally

Needs Node.js 22.

```bash
npm install
npm run dev
```

Then open http://localhost:4321.

## Publishing

`.github/workflows/deploy.yml` builds and publishes on every push to `main`, nightly, and on demand from the Actions tab.
One-time setup in the GitHub repository: Settings → Pages → Source: GitHub Actions.
For the review copy, add a repository variable `DRAFT` = `1` (Settings → Secrets and variables → Actions → Variables); delete it when the site goes live.

Custom domain: add it under Settings → Pages → Custom domain, and point the domain's DNS at GitHub Pages as GitHub's instructions describe.

## Keep in mind

- The repository is public, so nothing private goes in it: no member phone numbers, personal emails, or passwords.
- Accounts (GitHub organization, domain registrar) should be owned by the club email, with at least two admins.

## Moving to another platform later

All the content is plain text in `src/pages/` and `src/data/club.js`, and the photos are ordinary files.
To move back to Google Sites or anything else: copy each page's text into the new site, upload the photos, re-embed the Google Calendar and Form, then point the domain at the new site.
Expect a few hours of copy-and-paste for five pages.
