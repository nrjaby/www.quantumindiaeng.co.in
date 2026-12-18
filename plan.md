# Development plan

## Project baseline

- The workspace was empty; there is no existing app, dependency manifest, or installed Next.js/Tailwind version to preserve.
- Create a TypeScript Next.js App Router project with Tailwind CSS, Lucide React, and static TypeScript content. The project is set up with Next.js 16.5.3, React 19, and Tailwind CSS 4.
- Keep branding, copy, and page composition original. Use Unsplash-hosted image assets under the Unsplash License.

## Modules

1. **Foundation and home page** — global design tokens, root layout, responsive header/footer, and the complete home page. Complete; production build, typecheck, and dependency audit pass.
2. **Products** — product listing, filtering, product detail routes, and typed static product data.
3. **Company pages** — About, Industries, Services, and Brands / Partners.
4. **Resources** — Downloads and Blog listing/detail pages backed by static TypeScript data.
5. **Contact and quality pass** — enquiry form UX, accessibility, responsive/browser checks, metadata, and performance review.

Each module will be implemented and checked before moving to the next. No database, authentication, admin dashboard, or checkout is planned for the initial site.

## Current folder structure

```text
src/
  app/
  components/
    common/
    home/
    layout/
    products/
  data/
  lib/
  types/
public/
  images/
    brands/
    hero/
    industries/
    products/
```

The public image folders are reserved for later locally managed assets; the initial homepage uses licensed Unsplash image URLs.

## Local setup

- Node.js 22.24.0 is installed under `~/.local/opt/node-v22.24.0`.
- npm dependencies and `package-lock.json` are installed/generated.
- See `README.md` for run and validation commands.
