# Quantum India Engineering

Industrial engineering and flow-solutions website built with Next.js App Router,
React, TypeScript, Tailwind CSS, and Lucide React. The app is configured for
static export to GitHub Pages.

## Requirements

- Node.js 22.24.0 (see `.nvmrc`)
- npm 10 or later

## Development

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Validation

```bash
npm run typecheck
npm run build
npm audit
```

The production build writes the static site to `out/`.

## Deployment

The `Deploy to GitHub Pages` workflow runs on pushes to `master` and can also be
started manually from the Actions tab. Before the first deployment, set
**Settings → Pages → Build and deployment → Source** to **GitHub Actions**.

## Project structure

- `src/app/` — routes and page metadata
- `src/components/` — shared layout and page components
- `src/data/` — site, product, industry, and article content
- `public/images/` — local brand and product images
- `public/downloads/` — downloadable reference files

Routes include Home, About, Products, Industries, Services, Brands, Downloads,
Blog, Assembly, and Contact.

## Notes

- The contact form opens a prefilled message in the visitor's email app; it
  does not submit to a server.
- Product imagery is illustrative, not manufacturer-specific. See
  `public/images/products/ASSET_SOURCES.txt` for image sources.
- Some homepage imagery is loaded from Unsplash.
