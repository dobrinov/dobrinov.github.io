# dobrinov.github.io

My CV, tools and blog, published with [{me}](https://github.com/dobrinov/jsonme/tree/main/me) to https://dobrinov.github.io/.

- `me.json` is the CV. `meta.me.tools` picks the projects on the Tools page and their order; each of those projects has a `tagline`, `icon`, `problem`, `solves` and `links`.
- `posts/*.md` are blog posts.
- `icons/` and other images are published as they are; `public/` is copied to the root of the site (the 404 page with the old-address redirects, Google's verification file, the `/me/` redirect).
- Every push to `master` rebuilds the site with the Action in `.github/workflows/publish.yml`. GitHub: **Settings → Pages → Source: GitHub Actions**.

The tools themselves (`/shape/`, `/schema/`, `/investor/`, …) are separate repositories with their own Pages sites.

Check the site locally without publishing:

```sh
git clone --depth 1 https://github.com/dobrinov/jsonme.git /tmp/jsonme
node /tmp/jsonme/me/src/build.mjs --check                                         # validate me.json
node /tmp/jsonme/me/src/build.mjs --out _site --site-url https://dobrinov.github.io # build, then open _site/index.html
```
