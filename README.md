# Rotary Club of Fruita website

A small static website built with [Astro](https://astro.build) and published free on GitHub Pages.
Status: draft for the club to review (December 2026).

## Where things live

- Club facts used on every page (meeting times, address, email, officers, news links): `src/data/club.js`.
- Pages: `src/pages/` (one file per page: `index`, `what-we-do`, `meetings`, `about`, `join`).
- Look and feel: `src/styles/global.css` and `src/layouts/Base.astro` (header, footer, draft banner).
- Photos: `public/photos/` (copied from the club's Google Site in Dec 2026, resized to 1400px wide). To add one, drop a JPEG there and pass `src="/photos/name.jpg"` to a `<Photo>` slot.
- Text still needed from the club is wrapped in `<Todo>…</Todo>` and shows yellow in the draft.

## Common edits

- New officers each July: edit the `officers` list in `src/data/club.js`.
- Meeting time or place change: edit `meetings` and `venue` in `src/data/club.js`.
- Events: add them to the club Google Calendar (`rotaryclub.fruita@gmail.com`). The site reads the calendar's public feed each time it builds (every push, and nightly), so new events appear by the next morning. Code: `src/data/calendar.js`.
- Interest form: once the Google Form exists, paste its link into `interestFormUrl` in `src/data/club.js`.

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
