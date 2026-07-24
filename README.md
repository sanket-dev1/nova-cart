# NovaCart — Futuristic Amazon-Style E-Commerce UI

A premium, 2026-futuristic redesign of an Amazon-style shopping experience — dark theme, glassmorphism, neon purple/blue/cyan accents, floating cards, and smooth Framer Motion animations. Built with React (Vite) + Tailwind CSS.

## Tech Stack

- React 18 (Vite)
- Tailwind CSS (custom neon theme, glassmorphism utilities)
- React Router DOM (multi-page routing + animated transitions)
- Framer Motion (fade/slide/scale/hover-glow/float/parallax animations)
- Swiper.js (AI-recommended product slider)
- React Icons (Feather + Simple Icons brand logos)
- Context API (Cart, Wishlist, Toast notifications — no Redux dependency needed)

## Getting Started

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

> **Note:** This project was authored in a sandboxed environment without network access, so `npm install` has not been run/verified here. All source files have been syntax-checked with esbuild and all icon imports verified against the installed `react-icons` package, but please run `npm install && npm run dev` locally as the first step and let me know if anything needs adjusting.

## Pages Included

- **Home** — Hero with parallax gradient blobs, categories grid, trending products, Today's Deals with live countdown, featured products, AI-recommended slider, brand partners, customer reviews, newsletter
- **Product Details** — Image gallery, price/discount/rating, description/specs/reviews tabs, quantity selector, frequently bought together, related products
- **Search / Category Results** — Filtering, sorting, pagination
- **Cart** — Quantity controls, coupon box (try `NOVA10` or `FUTURE20`), price summary with tax/delivery, animated empty state
- **Checkout** — Shipping + payment form, animated order confirmation
- **Wishlist** — Move to cart, remove, animated empty state
- **Login / Register** — Glassmorphism cards, validation UI, animated password rules, social login buttons
- **Profile** — Avatar, recent orders, wishlist, saved addresses, settings tabs
- **Orders** — Animated timeline/tracking progress, invoice download button

## Reusable Components

`Navbar`, `Footer`, `Button`, `ProductCard`, `CategoryCard`, `Rating`, `SearchBar`, `Hero`, `OfferBanner`, `ProductGrid`, `ProductSlider`, `ReviewCard`, `Loader`, `Skeleton`, `Toast` (via `ToastContext`), `Modal`, `Sidebar`, `Breadcrumb`, `Pagination`.

## Design Notes

- Colors, shadows (`shadow-neon-purple` etc.), and animations are defined centrally in `tailwind.config.js` — tweak them there to re-theme the whole app.
- `src/index.css` defines reusable classes: `.glass`, `.glass-strong`, `.gradient-text`, `.gradient-border`, `.btn-primary`, `.chip`, `.input-futuristic`.
- All product/review/brand data is mocked in `src/data/products.js` — swap this for a real API (Axios is already installed) whenever ready.
- Dark mode toggle in the navbar flips the `dark` class on `<html>`; Tailwind's `darkMode: 'class'` strategy is already configured if you want to add light-theme variants later.

## Known Follow-ups (not yet built)

- Real backend / persisted auth (Login/Register currently simulate success client-side)
- Redux Toolkit variant of cart state (Context API is used instead — swap-able if you prefer Redux)
- Full test suite
