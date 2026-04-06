# ShopWave — Modern E-Commerce App

A clean, responsive e-commerce frontend built with React + Vite + Tailwind CSS.


## 🛠️ Tech Stack

- **React 18** — UI library
- **Vite** — Build tool & dev server
- **React Router v6** — Client-side routing
- **Tailwind CSS v3** — Utility-first styling
- **react-hot-toast** — Toast notifications
- **Context API + localStorage** — State management & persistence

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Sticky nav with cart/wishlist counts
│   ├── ProductCard.jsx     # Reusable product card
│   ├── SearchBar.jsx       # Search input with clear button
│   ├── EmptyState.jsx      # Reusable empty state component
│   └── LoadingSkeleton.jsx # Loading placeholder grid
├── context/
│   ├── CartContext.jsx     # Cart state + localStorage
│   ├── WishlistContext.jsx # Wishlist state + localStorage
│   └── ThemeContext.jsx    # Dark/light mode + localStorage
├── data/
│   └── products.js         # Static product catalog (16 items)
├── pages/
│   ├── Home.jsx            # Product listing with search/filter/sort
│   ├── ProductDetail.jsx   # Full product page + related items
│   ├── Cart.jsx            # Cart with quantity controls + order summary
│   └── Wishlist.jsx        # Saved items grid
├── App.jsx                 # Router + providers
├── main.jsx                # Entry point
└── index.css               # Tailwind + custom styles
```


## ✨ Features

- **Product Listing** — 16 curated products with image, title, price, rating
- **Product Detail** — Full info, tags, related products
- **Cart** — Add/remove, quantity controls, order summary with tax
- **Wishlist** — Save/unsave, move to cart
- **Search** — Filter by name, category, or tags
- **Category Filter** — Pill-style category tabs
- **Sorting** — Featured, price low/high, name A–Z, top rated
- **Dark/Light Mode** — Toggle with persistence
- **Toast Notifications** — Feedback on all actions
- **Loading States** — Skeleton grid on initial load
- **Empty States** — Friendly messages with CTAs
- **Fully Responsive** — Mobile-first, works on all screen sizes
- **Persistent State** — Cart, wishlist, and theme survive page refresh

## 🎨 Design

- **Font:** Playfair Display (headings) + DM Sans (body) + DM Mono (numbers/badges)
- **Palette:** Cream whites + Obsidian blacks with warm amber accents
- **Aesthetic:** Editorial minimalism — refined, clean, high contrast


## 🚀 Quick Start

```bash
npm install
npm run dev
```

