# OpenPonk Website (`openponk.org`)

Static website for the [OpenPonk](https://openponk.org) modeling platform, published via GitHub Pages.

## Maintenance

- Edit `index.html`, `docs/dev/index.html`, and static assets under `lib/` / `images/` directly in this repository (the legacy static-site generator in `openponk.github.io-sources` is deprecated).
- `docs/user/` is **generated** from the single-source Markdown chapters in `openponk/docs/user-guide/` and the sibling notation plugin repositories. Do not hand-edit files inside `docs/user/`; regenerate them with `node openponk/scripts/docs/build-docs.mjs` (see `openponk/scripts/docs/README.md`).
- `OntoUML/1.0/` serves the public landing page for the OntoUML 1.0 profile URI (`https://openponk.org/OntoUML/1.0/`).
- The site is the single source of truth for user downloads, supported Pharo versions (`#direct-installation`), contact details, and sponsors.

## Licensing & Third-Party Assets

Website HTML, CSS, JavaScript, and OpenPonk content are licensed under the [MIT License](./LICENSE). Partner and sponsor logos in `images/` remain subject to their respective licenses and trademarks.
