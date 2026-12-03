# dobrinov.github.io

My CV, tools and blog, published with [{me}](https://github.com/dobrinov/jsonme/tree/main/me) to https://dobrinov.github.io/.

- `me.json` is the CV. `meta.me.tools` picks the projects on the Tools page and their order; each of those projects has a `tagline`, `icon`, `problem`, `solves` and `links`.
- `posts/*.md` are blog posts.
- `icons/` and other images are published as they are; `public/` is copied to the root of the site (the 404 page with the old-address redirects, Google's verification file, the `/me/` redirect).
- Every push to `master` rebuilds the site with the Action in `.github/workflows/publish.yml`. GitHub: **Settings → Pages → Source: GitHub Actions**.

Each tool's landing page lives here, at `/tools/<tool>/` (`public/tools/<tool>/`): a guided product tour made with [Landing](https://github.com/dobrinov/landing). Each page is an `index.html`, a `<tool>.tour.js` that builds a fake screen of the tool and its slides, and a stylesheet for the parts of the screen the kit doesn't have. They all load the library from `public/tools/_landing/`, a copy you refresh with `scripts/sync-landing.sh [path to landing]` (default `../landingpage`); don't edit it here.

The tools' apps and downloads stay in their own repositories (`/shape/app/`, `/schema/app/`, GitHub releases, …).

Migrated: Roadmap, Wireframe, Tweak, Schema, Investor, Shape, Circle and {me} (`/tools/jsonme/`; its write page, example CV and prompts stay at /jsonme/), plus Landing's own tour at `/tools/landing/`: this is its only home, the landing repository holds just the library.

Check the site locally without publishing:

```sh
git clone --depth 1 https://github.com/dobrinov/jsonme.git /tmp/jsonme
node /tmp/jsonme/me/src/build.mjs --check                                         # validate me.json
node /tmp/jsonme/me/src/build.mjs --out _site --site-url https://dobrinov.github.io # build, then open _site/index.html
```

The tours are ES modules, so open them through a server, not from the file system: `npx serve public`, then `/tools/roadmap/`.
