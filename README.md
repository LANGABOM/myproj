# Form & Field

A responsive demo shop built with Next.js App Router, TypeScript, and Zustand. Ten dummy products, category filtering, search, price sorting, a cart drawer, demo login, and a protected checkout flow. No backend or commerce API is connected.

## Run locally

Requires Node.js 20.9 or newer and npm.

```sh
npm install
npm run dev
```

Open http://localhost:3000.

```sh
npm run lint
npm run typecheck
npm test
npm run build
```

## Structure

```text
src/
  app/                 # Routes, root layout, and responsive styles
    checkout/page.tsx   # Login-gated delivery form and demo order confirmation
    login/page.tsx      # Demo login
    page.tsx            # Landing page
  components/
    cart/              # Cart drawer and quantity controls
    layout/            # Shared header and footer
    shop/              # Product cards, filtering, search, and sorting
  data/products.ts     # Ten typed dummy products; replace with a repository later
  hooks/               # SSR-safe hydration helper
  lib/format.ts        # Currency formatting and shared shipping rules
  stores/              # Separate Zustand cart and demo authentication stores
  types/               # Shared domain types
```

## Demo behavior

- The cart persists in localStorage across reloads. Quantities range from 1–99, and items can be removed.
- Shipping is $8, or free from $150. All prices are USD. Demo totals have no additional taxes.
- Checkout redirects signed-out visitors to `/login`. Enter any name and a syntactically valid email; use fictional details. Your cart is retained through login.
- The demo user is stored in sessionStorage for the current browser tab. Use the header’s sign-out button to end the session.
- The checkout form validates delivery inputs, then clears the cart and displays confirmation. It never collects card information, charges money, sends email, or creates a real order. Delivery details are not persisted.
- Product photography loads from Unsplash and fonts from Google Fonts, so those assets need internet access. System fonts provide a fallback. There are no product, authentication, or payment API calls.

## Connecting a real backend

Replace the dummy data source, introduce server-validated authentication and route authorization, and calculate and validate order totals on the server. Use a payment provider’s hosted or tokenized payment flow. The current client-side login gate is only a demonstration and is not a security boundary.
