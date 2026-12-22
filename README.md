# Weekend Cakes

A responsive React storefront for browsing the Weekend Cakes collection and contacting the bakery to request an order. The site does not take payment or confirm order availability.

## Requirements

Use Node.js `26.14.0`. With nvm, run `nvm install && nvm use` from the project directory.

## Development

```sh
npm install
npm run dev
```

Open the local URL printed by Vite.

## Checks

```sh
npm test
npm run build
```

`npm test` runs the storefront interaction tests with Vitest and Testing Library. `npm run build` creates the production site in `dist`.

## Routes

- `/` — storefront and cake collection
- `/cakes/:slug` — individual cake details
- `/order` and `/contact` — request-order contact options

Netlify rewrites client-side routes to `index.html`; static assets continue to be served normally.

## Product and order information

Product names, displayed prices, copy, and image references live in `src/data/products.js`. Verify product details, pricing/currency, social contact, and fulfillment arrangements with the bakery before launch. The current request flow links to Instagram; there is no checkout or order-management backend.
