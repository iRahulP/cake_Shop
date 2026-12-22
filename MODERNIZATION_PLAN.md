# Cake Shop modernization plan

## Goal

Evolve the current bakery catalog and in-memory cart into a polished, mobile-first storefront that feels current in 2026: editorial food photography, warm and distinctive branding, clear product discovery, fast interactions, accessible design, and a trustworthy path from browsing to ordering.

The agreed first-release direction is a warm editorial storefront with multiple shareable page URLs and a contact/request-order handoff. This is a plan, not an implementation commitment. The experience should stay aligned with the actual bakery's products, service area, and order-handling capabilities rather than imply online checkout or delivery that does not exist yet.

## Implementation status — initial slice

- Upgraded the app to React 19 and React Router 7, and added Vitest/Testing Library coverage for core storefront journeys.
- Added catalog, product-detail, contact/request-order, and not-found routes; refreshed the layout with a responsive editorial design.
- Moved product records into a data module and resized the existing photos for web delivery.
- Added a contact request summary and Instagram handoff. The phone number has been removed from the storefront.
- The cart still lives only in memory. Online checkout, order submission, business-rule verification, lint/type-check automation, and CI improvements remain future work.

## Baseline module map (before the first implementation slice)

| Area | Files | What it does today | Modernization notes |
| --- | --- | --- | --- |
| App shell | `src/index.jsx`, `src/App.jsx` | Mounts the React app; owns whether the cart modal is open; renders header, shop, and footer inside the cart provider. | Use the current React root API. Keep shell concerns separate from page and feature components. Add a current router for the agreed catalog, product, and information-page URLs. |
| Cart state | `src/components/store/CartContext.jsx`, `src/components/store/CartProvider.jsx` | Shares cart items and total through Context and a reducer; supports adding and decrementing quantities. State is lost on reload. | Keep Context/reducer while the cart remains small. Add safe reducer actions, persistence, derived item counts, and focused tests. Avoid a state-library migration without a real need. |
| Catalog page | `src/components/core/Shop.jsx`, `src/components/core/CakesSummary.jsx`, `src/components/core/AvailableCakes.jsx` | Renders the introductory text and maps a local array of 12 products into cards. | Move product records out of the rendering component; make catalog composition responsive and add discovery controls only after the product taxonomy is agreed. |
| Product data and images | `src/components/core/AvailableCakes.jsx`, `src/assets/` | Product names, descriptions, prices, and image imports are hard-coded. Several descriptions are generic/repeated, and “Muffins” currently uses a cake image. | Define a validated product shape and accurate content. Optimize image dimensions/formats and provide meaningful alt text. Decide currency and product options before integrating a service. |
| Product card and add form | `src/components/core/cakeItems/BakeItem.jsx`, `src/components/core/cakeItems/BakeItemForm.jsx` | Displays a product and submits a quantity from 1 to 5 to the cart. | Use typed/validated props, unique input IDs, accessible error messages, consistent currency formatting, and clear add-to-cart feedback. Consider variants/customization as a product requirement, not a visual-only feature. |
| Cart UI | `src/components/cart/Cart.jsx`, `src/components/cart/CartItem.jsx`, `src/components/cart/CartIcon.jsx` | Shows line items, quantity controls, total, and a modal. The “Order” button has no action. | Complete empty/loading/error states and keyboard/screen-reader behavior. Wire “Order” only to an agreed order or checkout flow; do not present a non-functional action as checkout. |
| Shared UI | `src/components/ui/Card.jsx`, `src/components/ui/Input.jsx`, `src/components/ui/Modal.jsx` | Small presentational components; the modal portals backdrop/content into `#overlays`. | Establish a small, consistent design system. The dialog needs accessible labeling, focus handling, Escape-to-close, and reliable focus restoration. |
| Site chrome | `src/components/layout/Header.jsx`, `src/components/layout/HeaderCartButton.jsx`, `src/components/layout/Footer.jsx` | Header shows the brand, hero image, and animated cart count. Footer contains social, phone, and map details. | Make navigation and cart behavior responsive and accessible; confirm business details and links; remove stale copyright and unused embed content; use icons with accessible names. |
| Not-found page | `src/pages/NotFound.jsx` | Displays a basic “Page Not Found” message but is not connected to routing. | Connect it as the not-found route when adding the agreed multi-page URL structure. |
| Styles | `src/index.css`, component CSS/CSS Modules, `src/components/layout/Footer.css` | Global reset and component styles; the catalog/card styles use fixed minimum widths and the header/hero rely on overlapping positioning. | Replace ad hoc layout with responsive tokens, grid/flex layouts, focus states, reduced-motion support, and a coherent visual system. |
| Build and hosting | `package.json`, `package-lock.json`, `vite.config.js`, `netlify.toml`, `.nvmrc`, `index.html` | Vite builds a static React app and Netlify publishes `dist`. HTML still has Create React App placeholder metadata. | Retain Vite unless a concrete SEO/server-rendering requirement justifies a larger platform change. Update metadata, runtime/dependency compatibility, and deployment checks. |
| Quality and documentation | `src/setupTests.jsx`, `README.md`, `.github/workflows/codeql-analysis.yml` | Testing Library packages/setup exist but there are no test files or test script. README has stale CRA-era statements. CodeQL workflow uses old action majors. | Add a working test/lint/type-check/CI baseline, update supported action versions, and document the real development and release workflow. |
| Public assets | `public/manifest.json`, `public/robots.txt` | Manifest still identifies the site as a generic React app; robots file is present. | Replace generic brand metadata and verify crawl/indexing behavior for the final routes. |

## Baseline user flow and constraints

1. The browser loaded the one-page app and local product images.
2. The visitor enters a quantity on a product card and adds that quantity to the Context cart.
3. The header cart count updates; the cart can be opened as an overlay.
4. The visitor can increment/decrement items. The cart total is calculated in the browser.
5. The “Order” button did nothing. There was no API, inventory, customer/order record, payment integration, delivery scheduling, or persistence.

The current UI uses dollar signs, while the footer points to Ottawa-area business details. Confirm the currency, service area, pickup/delivery rules, and whether orders should be submitted online before choosing a backend or checkout provider.

## Recommended experience direction

- **Visual identity:** warm artisan/editorial rather than generic template: cream and cocoa neutrals, one intentional fruit/berry accent, expressive but legible display typography, generous whitespace, and authentic product photography.
- **Homepage:** clear brand and service promise; one featured seasonal/custom cake; a direct “Browse cakes” or “Start an order” action; concise pickup/delivery information and credible social proof if the bakery can supply it.
- **Catalog:** image-led responsive cards with accurate names, descriptions, prices, and useful categories. Add search/filter/sort only where the product set and customer needs warrant them.
- **Ordering:** make the next step explicit. If orders are currently handled by phone or social media, use a clear contact/request-order path. If online checkout is required, define its fulfillment, payment, confirmation, and failure behavior before implementation.
- **Motion and interaction:** restrained transitions and useful feedback; honor `prefers-reduced-motion`. Avoid effects that delay browsing or obscure content.
- **Quality:** mobile-first layouts, accessible keyboard and screen-reader behavior, optimized images, good contrast, meaningful metadata, and no placeholder links or dead-end buttons.

## Phased roadmap

### Phase 0 — Confirm the product and business rules

The following direction is agreed:

- Warm editorial artisan-bakery design.
- Multiple shareable URLs, with a modern router and real not-found behavior.
- Catalog plus a contact/request-order handoff; no online checkout is implied for the first release.

Still confirm:

- Brand assets and whether the current contact/location information is still correct.
- Currency, accurate product catalog/content, sizes/servings, customization options, allergens/dietary claims, availability, and seasonal items.
- Contact/request-order method and pickup/delivery coverage, lead time, order limits, and confirmation process.

**Exit:** a small approved content/model brief; no invented business policies.

### Phase 1 — Establish a reliable React foundation

- Audit and upgrade React/React DOM and related packages to supported compatible versions; retain Vite and the existing deploy model unless requirements change.
- Decide whether to add TypeScript now or migrate incrementally. Prefer gradual typing of product, cart, and component interfaces over a disruptive rewrite.
- Replace the unused React Router v5 dependency with a supported current router and configure the agreed catalog, product-detail, contact/order-information, and not-found routes.
- Add scripts and CI for production build, lint/type checks, and unit/component tests; modernize the CodeQL workflow actions.
- Update README, HTML title/description/social metadata, manifest, and deployment behavior.

**Exit:** reproducible install/build and automated checks on pull requests.

### Phase 2 — Build the responsive storefront and design system

- Define typography, color, spacing, radius, elevation, and focus tokens.
- Recompose the homepage and catalog into responsive, semantic sections and a product-card grid.
- Replace inaccurate placeholder copy, improve image selection/alt text, and optimize assets for responsive loading.
- Review every breakpoint and interaction with keyboard navigation, reduced-motion settings, and screen-reader labels.

**Exit:** approved desktop/mobile layouts with no horizontal overflow, broken links, or inaccessible primary controls.

### Phase 3 — Make cart and ordering dependable

- Correctly model cart line items and totals, persist the cart where appropriate, and handle empty cart, invalid actions, and reloads.
- Add tests for add/increment/decrement/remove/total/persistence and the important user journeys.
- Implement the agreed contact/request-order handoff. If online payment is added later, use a trusted payment provider and server-side order validation; never trust browser-calculated prices as final.
- Add order success, validation, and recovery states; collect only information the bakery needs.

**Exit:** a customer can complete the agreed order journey end-to-end, including understandable failure/recovery behavior.

### Phase 4 — Launch and iterate

- Test representative phones/tablets/desktops and current supported browsers.
- Check accessibility manually and automatically; target WCAG 2.2 AA for the storefront.
- Monitor Core Web Vitals with goals of LCP <= 2.5s, INP <= 200ms, and CLS <= 0.1 on representative mobile traffic.
- Verify metadata, robots/indexing, analytics consent/privacy needs, and Netlify redirects/fallbacks for any routes.
- Review real customer feedback before adding personalization, loyalty, subscriptions, or other features.

## Suggested initial implementation order

1. Confirm the decisions in Phase 0.
2. Add a working test/lint baseline and characterize current cart behavior.
3. Build the new mobile-first shell and product catalog using the agreed product content.
4. Refactor cart behavior and accessible dialog interactions.
5. Implement the selected ordering handoff and validate the full journey.
6. Finish metadata, performance/accessibility checks, and deployment verification.

## Decisions to make before implementation

The launch model, visual direction, and multi-page structure are agreed. Confirm the currency, service area, fulfillment/contact rules, product details, and approved brand assets before implementing customer-facing copy or order behavior.
