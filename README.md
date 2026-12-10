# Deep Gandhi’s portfolio

A custom, buildless portfolio for a Senior iOS Engineer & Team Lead. Designed for hiring teams and freelance clients, with two flagship ecosystems, supporting project contributions, an interactive iOS-style study, public Swift demos, and direct contact links.

## Run locally

```sh
npm start
```

Open http://127.0.0.1:4173. Python 3 and Node.js are required for the preview and checks. There are no npm dependencies to install.

```sh
npm run check
```

## Deploy on GitHub Pages

The root `index.html` and relative assets work directly on GitHub Pages. Push the reviewed changes to the branch configured in the repository’s Pages settings. No build service or environment variables are required. This task does not change the repository’s remote or Pages settings.

## Content

- `index.html`: portfolio text, project cards, professional links, metadata.
- `assets/portfolio/style.css`: design system, responsive layouts, reduced motion and print styles.
- `assets/portfolio/main.js`: interface studies, contribution dialogs, menu, copy email, India clock, and after-hours interaction.
- `assets/portfolio/Deep-Gandhi-Resume.pdf`: supplied latest resume, unchanged.
- `assets/portfolio/fonts`: locally hosted DM Sans and Manrope with their OFL license files.
- `docs/portfolio-direction.md`: audience, research sources, strategy, copy and implementation decisions.
- `docs/github-review.md`: the separately requested GitHub review and suggested profile improvements.
- `docs/validation.md`: observed checks and remaining verification limits.

The fictional `daily` interface, App Clip concept, and smaller project artwork are original presentation studies. The five ecosystem images are promotional screenshots from official App Store listings, with sources in `assets/portfolio/projects/sources.json`. Project contribution text is grounded in the supplied resumes, including the older resume for FaceTimeMe, Cozie, BasidiaMed, and Speakeasy SSO. No invented project metrics or endorsements.

## Maintenance

Replace the PDF when the resume changes. Edit project contributions in both the HTML overview and the `projects` object in JavaScript. App Store links come from the supplied resume. The other projects use contact links because a verified public destination was not supplied. Update canonical, Open Graph, and sitemap URLs if moving to a custom domain. Keep self-hosted font licenses with the assets.

The old Bootstrap/Gulp template, stock imagery, and vendored libraries were removed. `LICENSE.txt` is retained for the repository’s prior license history.
