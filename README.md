# Weekend Cakes

A responsive React storefront for browsing the Weekend Cakes cake collection, viewing cake details, maintaining an in-browser request bag, and requesting an order through Instagram.

**Live site:** https://custom-cake-shop.netlify.app/

This project is a frontend-only storefront. It does not process payments, confirm availability, or send/store orders through a backend.

## Technology

- React 19
- React Router 7
- Vite 8
- Vitest 5, Testing Library, and jsdom
- CSS modules and global CSS
- Netlify static hosting and SPA redirect rules

## Features

- Cake catalog on the home page
- Individual cake-detail pages
- Quantity selection and an in-browser bag
- Bag estimate and request summary
- Prefilled cake request links
- Instagram order-request handoff
- 404 and unknown-route handling
- Responsive, accessible storefront UI
- PWA manifest metadata

The bag is session/UI state managed by React context and is not persisted or sent to a server. Request summaries are estimates only; final pricing and availability are handled with the bakery.

## Local setup

### Prerequisites

- Node.js `26.14.0` (see [`.nvmrc`](./.nvmrc) and `package.json`)
- npm (included with Node.js)

With nvm:

```sh
nvm install
nvm use
```

Install the locked dependencies and start Vite:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`). No environment variables or API keys are required for the current project.

## Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm test` | Run the Vitest suite once |
| `npm run test:watch` | Run Vitest in watch mode |

## Routes

| Route | Page |
| --- | --- |
| `/` | Storefront and cake catalog |
| `/cakes/:slug` | Cake details |
| `/order` | Order-request page |
| `/contact` | Order-request page (alias) |
| Other routes | 404/not-found page |

React Router handles these routes in the browser. [`netlify.toml`](./netlify.toml) adds a Netlify rewrite so direct requests and refreshed pages under these routes continue to load the SPA entry point:

```text
/* -> /index.html (200)
```

## Project structure

```text
.
├── .github/workflows/       # GitHub CodeQL workflow
├── public/                  # Static manifest and robots files
├── src/
│   ├── assets/              # Optimized images used by the storefront
│   ├── components/
│   │   ├── cart/            # Bag modal and bag items
│   │   ├── core/            # Catalog/shop components
│   │   ├── layout/          # Header and footer
│   │   ├── store/           # Bag context/reducer
│   │   └── ui/              # Shared UI components
│   ├── data/products.js     # Catalog, slugs, prices, descriptions, and images
│   ├── pages/               # Route pages
│   ├── App.jsx              # Route and layout setup
│   ├── App.test.jsx         # Storefront interaction tests
│   └── index.jsx            # React entry point
├── index.html
├── netlify.toml
├── package.json
└── vite.config.mjs
```

## Catalog and contact information

The cake catalog is maintained in [`src/data/products.js`](./src/data/products.js). It contains product names, slugs, descriptions, displayed prices, and imported image references.

The order page currently hands users to the Instagram account `@pranshu__bakery`; its link is configured in [`src/pages/Contact.jsx`](./src/pages/Contact.jsx). Verify the following with the bakery before changing or launching:

- Names and descriptions
- Displayed prices and currency
- Cake sizing, variants, and availability
- Instagram account and fulfillment arrangements
- Whether a request should include payment or another contact method

## Netlify deployment

The live production URL is:

**https://custom-cake-shop.netlify.app/**

The checked-in [`netlify.toml`](./netlify.toml) is the deployment configuration source:

```text
Build command: npm run build
Publish directory: dist
Node.js: 26.14.0
SPA fallback: /* -> /index.html (200)
```

There is no Netlify configuration for serverless functions, edge functions, environment variables, or a separate SSR application in this repository. The deployed app is a Vite-built static SPA.

### Git-backed deployment

The repository has a `main` branch and Netlify can be connected to this GitHub repository for continuous deployment. In the Netlify site settings:

1. Connect/add the GitHub repository `Rohinipatil812/cake_Shop`.
2. Set the production branch to `main`.
3. Use the repository root as the base directory.
4. Allow [`netlify.toml`](./netlify.toml) to provide the build command, publish directory, Node version, and redirect rule.
5. Deploy the site; Netlify installs dependencies, runs `npm run build`, and publishes `dist/`.

The repository does not contain Netlify site/account identifiers or deployment logs, so whether the live site was originally linked to Git or deployed manually cannot be verified from this project alone. Netlify dashboard settings should be checked for the current Git provider, branch, deploy context, custom domain, and deploy notifications.

### Manual/CLI deployment

After logging in to Netlify and linking this project to a site, a manual production deploy can be run with the Netlify CLI:

```sh
npm install -g netlify-cli
netlify login
netlify init
npm run build
netlify deploy --prod --dir=dist
```

If the Netlify site is already linked, `netlify deploy --build --prod` can use the configured build command. The publish directory should remain `dist`.

## Tests

The test suite exercises storefront user journeys, including:

- Adding a cake to the bag
- Rejecting invalid quantities
- Opening and closing the bag
- Routing to and prefilling an order request
- Restoring focus when closing the bag

Run:

```sh
npm test
```
