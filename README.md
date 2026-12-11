# sensotrend-connect-ui

Sensotrend Connect was the onboarding and data transfer service that connected Sensotrend's
services to the Kanta PHR (Omatietovaranto). Data transfer between Sensotrend services and the
Kanta PHR ended on 1 December 2023.

This repository is now a static single-page app on GitHub Pages that keeps the service's pages
online as an archive:

- The end-of-service notices: `/` (the latest), `/goodbye-1` and `/goodbye-2`
- The instructions (`/instructions/...`), including the device-specific Uploader guides
- The onboarding flow (`/welcome`, `/kanta`, `/devices`, `/uploaders`, ...), the terms of use
  (`/eula`) and the privacy statement (`/privacy`)

Every page other than the notices shows a banner saying the service has ended and the page is an
archive. Nothing is sent to a server: the buttons only move between pages. The two flow steps
that only worked against the server (accepting the updated terms and the final data copy) and the
build for the old Tomcat hosting are still in the git history.

The version number and date shown on the instruction pages are fixed to the last release
(`vite.config.js`).

The pages are translated with i18next; the translations are in `public/locales/`.

## Development

```bash
npm install
npm run dev      # local dev server
npm run build    # static site into dist/
```

## Deployment

`.github/workflows/pages.yml` builds the site and deploys it to GitHub Pages on every push to
`master`. In the repository settings, set **Pages → Source** to **GitHub Actions**.

The site is built for the root path (`/`), which suits a custom domain. To serve it from
`https://sensotrend.github.io/sensotrend-connect-ui/` instead, add a repository variable
`BASE_PATH` with the value `/sensotrend-connect-ui/`.

`dist/404.html` is a copy of `index.html`, so deep links still open the app. Old links under
`/connect/...` (the app's former path on www.sensotrend.fi) redirect to the matching page.
