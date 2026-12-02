# siwonp.github.io

Source of my tech blog on software development, data engineering, data science, infrastructure and AI.
Live at **https://siwonp.github.io**. Built with [Astro](https://astro.build), deployed to GitHub Pages by GitHub Actions.

## Run it locally

Requires Node.js 22.23 or newer.

```sh
npm ci
npm run dev       # http://localhost:4321
npm run build     # static site in dist/
npm run preview   # serve dist/
```

## Write a post

Posts are Markdown files under `src/content/blog/<lang>/<slug>.md`, with English in `en/` and French in `fr/`.
A French translation uses **the same file name** as the English post, so the two link to each other
(language switch and `hreflang` tags) automatically.

```md
---
title: 'Unifying RBAC across Trino and Spark with OPA'
description: 'One or two sentences, used for the post list, RSS and social cards.'
pubDate: 2027-01-15
updatedDate: 2027-01-20     # optional
category: data-engineering  # one of: dev, data-engineering, data-science, infra, ai
tags: ['opa', 'trino', 'spark', 'polaris']
draft: false                # true = only visible with `npm run dev`
ogImage: '/og/my-post.png'  # optional, 1200x630 in public/; defaults to /og-default.png
---
```

Code blocks are highlighted by Shiki at build time with light and dark themes.

## Publishing

Every push to `main` builds and deploys the site. Pull requests are built but not deployed.

One-time setup: in the repository **Settings → Pages**, set **Source** to **GitHub Actions**.

## Customize

- `src/consts.ts`: site title, description, GitHub and LinkedIn links, the five categories.
- `src/pages/about.astro` and `src/pages/fr/about.astro`: About / CV page (fill in the `TODO`s).
- `src/i18n/ui.ts`: interface strings and category labels in both languages.
- `src/styles/global.css`: styling, including automatic dark mode.

## Custom domain (later)

1. Add a `public/CNAME` file containing only the domain, e.g. `blog.example.com`.
2. In `astro.config.mjs`, set `site` to `https://blog.example.com`, and update the sitemap line in `public/robots.txt`.
3. At your DNS provider, add a `CNAME` record from `blog` to `siwonp.github.io`
   (for an apex domain, use GitHub's A/AAAA records instead).
4. In **Settings → Pages**, enter the domain and tick **Enforce HTTPS** once the certificate is issued.
