<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./public/images/icon-512x512.png" />
    <source media="(prefers-color-scheme: light)" srcset="./public/images/icon-512x512.png" />
    <img src="./public/images/icon-512x512.png" alt="Locked in">
  </picture>
</div>

# Giornalino Alberti Dante

The public website of the school newspaper: browse the issues by year and read the PDFs, in Italian or English. It is a static site, with no accounts, database or server code.

It is built with TanStack Start (prerendered), React, Tailwind CSS v4 and shadcn/ui, and hosted as static assets on Cloudflare Workers. The PDFs are not part of the build: they are served from this repository through `raw.githubusercontent.com`.

## Publishing an issue

1. Add the PDF as `pdfs/<year>/<mese>_<year>.pdf`, where `<mese>` is the Italian month name in lowercase (`gennaio`, `febbraio`, `marzo`, `aprile`, `maggio`, `giugno`, `luglio`, `agosto`, `settembre`, `ottobre`, `novembre`, `dicembre`). Example: `pdfs/2026/gennaio_2026.pdf`.
2. Commit it on a branch and merge it into `master`, where the site reads the PDFs from.
3. [Deploy](#deploying) from an up-to-date `master`. The list of issues is generated at build time, so a new issue appears only after a new build.

## School branding and discoverability

The institute's name, address and logo are in `src/config/institute.ts` and `public/images/institute/`, taken from the [official website](https://www.iisalberti-dante.edu.it). The public address of the site is `SITE.url`: canonical links, the sitemap and `llms.txt` are built from it, and `public/robots.txt` repeats it.

## Development

You need [bun](https://bun.sh) 1.5.0.

```bash
bun install          # install the dependencies
bun run dev          # start the development server
bun run build        # prerender the site into dist/client
bun run preview      # serve the build locally
bun run typecheck    # TypeScript
bun run check        # lint and format check
bun run fix          # apply lint and format fixes
bun test             # tests
```

`src/routeTree.gen.ts` is generated and not committed: on a fresh clone, run `bun run dev` or `bun run build` before `bun run typecheck`.

The project rules are in [`AGENTS.md`](./AGENTS.md).

## Deploying

The site runs on Cloudflare Workers static assets, configured in [`wrangler.jsonc`](./wrangler.jsonc). Deploys are manual: CI only checks the code, and no Cloudflare credentials are stored in the repository.

```bash
bunx wrangler login  # once per machine
bun run deploy       # build, then wrangler deploy
```

## The old app

The previous Next.js app, with login, dashboard and editor, is kept on the `legacy` branch for reference. It is no longer developed.
