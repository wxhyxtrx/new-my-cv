# Portfolio

One-page portfolio of Wahyu Tricahyo Mulyo. Built with React, TypeScript, Vite, Tailwind CSS, and shadcn/ui.

## Run it

Needs Node 20.19+ or 22.12+ and pnpm 10.

```bash
pnpm install
pnpm dev      # local site
pnpm test     # timeline tests
pnpm lint
pnpm build    # output in dist/
```

## Change the content

Texts, dates, and links are in `src/data/content.ts`.

- **New job or project:** add it to `entries` (this draws the timeline bar), then to `jobs` or `projects` with the same `id`.
- **New picture:** put a `.webp` file in `src/assets` and use its file name, width, and height in `content.ts`. A card without its picture still works.
- **New CV:** replace `public/cv-wahyu-tricahyo-mulyo.pdf`.
- **Name, title, tagline, or email:** also update `index.html`, which holds the link preview text.

Pictures in `src/assets/pending` are not committed.

## Folders

`src/components` follows atomic design: `atoms`, `molecules`, `organisms`, `templates`, `pages`. Only organisms and pages read `content.ts`. Colors for both themes are at the top of `src/index.css`.
