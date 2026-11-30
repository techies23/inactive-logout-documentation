# Inactive Logout Documentation

Documentation for the free Inactive Logout plugin and Inactive Logout Pro, built with the Stratus Astro documentation template.

## Local development

```bash
npm install
npm run dev
```

There is no search index on the dev server. Run `npm run search:dev` to build one locally.

## Build

```bash
npm run build
```

The build runs `astro build`, writes the CloudCannon routing data, and indexes the output with Pagefind. The static site is generated into `site/`, which is the directory published by GitHub Actions for `docs.inactive-logout.com`.

Documentation pages live in `src/content/docs/` as `.mdx` files. Site data (navigation, header, footer, SEO, and theme) lives in `src/data/`. Fonts are configured in `site-fonts.mjs`.

## Components

<!-- generated:catalog:counts:start (npm run docs:catalog) -->

58 page-builder components — 9 page sections, 46 building blocks and 3 navigation blocks — plus
10 pieces of site chrome and 343 icons.

<!-- generated:catalog:counts:end -->

## Checks

```bash
npm run check
```

This runs linting, formatting, type checking, CMS validation, link checks, and template placeholder checks before a change is committed.
