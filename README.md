# GreenCart

A responsive local marketplace for eco-friendly vendors — capstone project for the
IBM SkillsBuild Web Development Fundamentals course. Built with plain HTML5, CSS3,
and vanilla JavaScript (no frameworks, no build step, no backend).

## Running it

No install needed. Two options:

1. Double-click `index.html` to open it directly in a browser, or
2. Serve it locally so the pages behave exactly like a real site:
   ```bash
   cd greencart-site
   python3 -m http.server 8000
   # then open http://localhost:8000
   ```

## Structure

```
index.html        Home page: hero, feature highlights, full catalog with
                   search + category filters
vendor.html        Vendor profile page — reads ?v=<vendor name> from the URL
                   and renders that vendor's info + their listings
cart.html          Cart page — quantities, line totals, order summary
css/style.css       All styling and design tokens (colors, type, spacing)
js/products.js      Product and vendor data — edit this to add your own
js/app.js           Shared logic: cart storage, nav, toast notifications
js/catalog.js        Home page rendering, search, and filtering
js/vendor.js         Vendor page rendering
js/cart.js           Cart page rendering and quantity controls
```

## How the cart works

The cart is stored in the browser's `localStorage` under the key
`greencart_cart`, as `{ productId: quantity }`. There's no backend — this
is intentional, matching the "core web fundamentals" scope of the course
project. `js/app.js` has the read/write helpers (`addToCart`, `setCartQty`,
`removeFromCart`) if you want to wire in a real backend later.

## Adding a product or vendor

Open `js/products.js`:

- Add a new object to the `PRODUCTS` array (id must be unique).
- If it's a new vendor, add a matching entry to the `VENDORS` object with
  a tagline, location, about text, and badges — that's what powers
  `vendor.html?v=<name>`.

## Design tokens

Colors, fonts, and spacing all live as CSS custom properties at the top of
`css/style.css`. The palette matches the GreenCart pitch deck (deep forest
`#1E2E29`, sage `#84B59F`, slate `#3E6B62`), with **Fraunces** for display
type and **Public Sans** for body text, loaded from Google Fonts with
Cambria/Calibri as offline-safe fallbacks.

## What's not implemented (by design)

This is a front-end-only prototype, matching the "how it works" roadmap in
the pitch deck:
- Checkout is a disabled button with an explanatory note — no payment
  processing.
- There's no login/account system.
- No real backend/database — everything lives in the browser.

These are called out as the "Vision for Scale" next steps in the deck if
you want to extend the project further.
