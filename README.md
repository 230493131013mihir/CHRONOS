# CHRONOS — Luxury & Vintage Watch Boutique

### A Digital Museum of Horological Excellence

CHRONOS is a premium luxury and vintage watch e-commerce web application designed for watch enthusiasts, collectors, and lovers of mechanical timepieces.

Our platform offers an elegant digital shopping experience with curated collections, detailed watch specifications, interactive product previews, and a personalized shopping experience.

## Project Overview

- **Project Name:** CHRONOS
- **Category:** Luxury E-commerce Web Application
- **Frontend:** React.js (Vite)
- **Styling:** Tailwind CSS (v4 with `@tailwindcss/vite`)
- **Routing:** React Router DOM (v7)
- **Animations:** Framer Motion (v12) — shared easing `[0.22, 1, 0.36, 1]`
- **Icons:** Lucide React
- **State Management:** React Context API
- **Storage:** LocalStorage

## Key Features

- Luxury editorial homepage
- Curated watch collections
- Product catalog with advanced filters (`/products`)
- Interactive watch detail pages (`/watch/:id`, `/products/:id`)
- Day/Night Lume Mode
- Interactive dial magnifier
- Shopping cart and wishlist
- Checkout experience
- Certificate of Authenticity
- Collector's Journal
- Private viewing booking

## Team Structure

This project is developed collaboratively by a five-member team using Git and GitHub.

## Team Members

| Name | Role | Branch | Responsibilities |
|---|---|---|---|
| Mihir | Team Leader | `feat/mihir-foundation` | Project Foundation, GitHub Management & Integration |
| Kunal | Frontend Developer | `feat/home-editorial` | Homepage & Editorial |
| Vaishnavi | Frontend Developer | `vaishnavi/product-catalog` / `feat/catalog-filters` | Product Catalog & Filters |
| Om | Frontend Developer | `feat/product-detail` | Product Details & Interactive Features |
| Roshni | Frontend Developer | `feat/cart-checkout` / `feat/journal-wishlist` | Cart, Checkout, Journal & Wishlist |

### Git Branch Strategy

Each team member will work on a dedicated feature branch. All completed features will be submitted through Pull Requests and reviewed before merging into `main`.

## Git Workflow

Each team member will work on a dedicated feature branch. Changes will be submitted through Pull Requests and reviewed before merging into the main branch.

## Design System

| Token | Hex | Tailwind Utility |
|---|---|---|
| Obsidian Black | `#0B0B0D` | `bg-obsidian`, `text-obsidian` |
| Deep Charcoal | `#141418` | `bg-charcoal` |
| Crisp Ivory | `#F4F1EA` | `text-ivory`, `bg-ivory` |
| Muted Slate | `#8E8E93` | `text-slate-muted` |
| Champagne Gold | `#C5A059` | `text-gold`, `bg-gold`, `border-gold` |
| Platinum Silver | `#C8CCD4` | `text-platinum`, `border-platinum` |

- **Headings:** `Playfair Display` (`font-serif`) / `Cormorant Garamond` (catalog editorial)
- **Body / UI:** `Inter` (`font-sans`)

## Folder Structure

```text
CHRONOS/
├── public/
│   ├── favicon.svg
│   └── images/
│       └── watches/          # 12 day + 12 night lume SVG illustrations
├── src/
│   ├── assets/
│   │   ├── .gitkeep
│   │   └── watches/          # Sample catalog watch photography
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   └── catalog/          # Search, filters, chips, grid, cards, sort
│   ├── context/
│   │   ├── CartContext.jsx
│   │   ├── ShopContext.jsx
│   │   └── WishlistContext.jsx
│   ├── data/
│   │   └── watches.js
│   ├── pages/
│   │   ├── Home.jsx                  # Placeholder → feat/home-editorial
│   │   ├── Collection.jsx            # Placeholder → feat/catalog-filters
│   │   ├── ProductCatalog.jsx        # Full catalog & filters → /products
│   │   ├── ProductDetailPlaceholder.jsx # Catalog detail handoff → /products/:id
│   │   ├── WatchDetail.jsx           # Placeholder → feat/product-detail
│   │   ├── Journal.jsx               # Placeholder → feat/journal-wishlist
│   │   ├── Checkout.jsx              # Placeholder → feat/cart-checkout
│   │   ├── Wishlist.jsx
│   │   └── cart.jsx
│   ├── styles/
│   │   └── catalog.css
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── .gitignore
```

## Shared Foundation API

> **Demonstration Notice:** All watches, watchmaking maisons, and mechanical specifications in `src/data/watches.js` are fictional/sample demonstration entries and do not represent genuine products or authenticity claims.

- **`Navbar`** (`src/components/Navbar.jsx`): Default export `Navbar({ onWishlistClick, onCartClick })`. Displays global navigation and live wishlist/bag badges; optional drawer callbacks default to `WishlistContext.openWishlist()` and `CartContext.openCart()`.
- **`Footer`** (`src/components/Footer.jsx`): Default export `Footer()`. Boutique overview, collection links, journal/checkout links, placeholder salon contact details, and demo newsletter signup.
- **`CartContext`** (`src/context/CartContext.jsx`): Exports `CartProvider`, `useCart`. LocalStorage key: `chronos_cart_v1`. Exposes `cartItems`, `addToCart`, `removeFromCart`, `updateQuantity` (clamped ≥ 1), `clearCart`, `cartTotal`, `itemCount`, `isCartOpen`, `setIsCartOpen`, `openCart`, `closeCart`.
- **`WishlistContext`** (`src/context/WishlistContext.jsx`): Exports `WISHLIST_STORAGE_KEY`, `WishlistProvider`, `useWishlist`. LocalStorage key: `chronos_wishlist_v1`. Exposes `wishlistItems` (and alias `wishlistIds`), `wishlistCount`, `addToWishlist`, `removeFromWishlist`, `toggleWishlist`, `isWishlisted` (and alias `isInWishlist`), `clearWishlist`, `isWishlistOpen`, `setIsWishlistOpen`, `openWishlist`, `closeWishlist`.
- **`watches`** (`src/data/watches.js`):
  - Foundation dataset exports: `watches` (12 fictional pieces), `CATALOG_NOTICE`, `watchCategories`, `getWatchById(id)` (searches `watches` and falls back to `WATCHES`).
  - Product catalog exports: `WATCHES` (9 sample catalog pieces), `FILTER_OPTIONS`, `PRICE_BOUNDS`, `formatINR`.

## Getting Started

```bash
npm install
npm run dev      # Start local development server (http://localhost:5173)
npm run build    # Create production bundle in dist/
npm run lint     # Run ESLint across the repository
npm run preview  # Preview the production build locally
```

## Project Goal

To create a sophisticated, immersive, and premium digital boutique that celebrates the art of luxury watchmaking.

---

**CHRONOS — Time, Preserved.**
