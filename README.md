# Quantum India Engineering

Industrial engineering and flow solutions website built with Next.js App Router, React, TypeScript, Tailwind CSS, and Lucide React.

## Requirements

- Node.js 22.24.0 (see `.nvmrc`)
- npm 10 or later

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Checks

```bash
npm run typecheck
npm run build
npm audit
```

## Deployment

The `Deploy to GitHub Pages` workflow builds the app as a static site and deploys
it on pushes to `master` or when run manually from the Actions tab. In the
repository settings, set **Pages → Build and deployment → Source** to **GitHub
Actions**. The workflow accounts for GitHub Pages project-site paths
automatically.

Homepage content is in `src/data/home.ts`. Public image directories are ready under `public/images/`; the initial homepage uses Unsplash-hosted image URLs.

## Routes

- `/` — Home
- `/about` — About Us
- `/products` — Products
- `/products/categories` — Product Categories
- `/industries` — Industries
- `/services` — Services
- `/brands` — Brands & Partners
- `/downloads` — Downloads
- `/blog` — Blog
- `/contact` — Contact Us

The contact form opens a prefilled message in the visitor's default email app. Replace the sample contact details and connect a server-side form delivery service before production.

## Scope

The initial app uses local TypeScript data only. It has no database, admin dashboard, authentication, or checkout.
