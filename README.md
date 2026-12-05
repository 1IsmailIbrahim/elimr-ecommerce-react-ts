# Elimr

A storefront and admin dashboard for a small home & lifestyle shop, built with React, TypeScript and RTK Query.

**Live:** [elimr-ecommerce-react-ts.vercel.app](https://elimr-ecommerce-react-ts.vercel.app)

![Home page](docs/home.webp)

## What's in it

**Store**

- Catalog with category, brand and price filters, sorting and search. Filters live in the URL, so a filtered view can be shared or bookmarked.
- Product pages with a gallery, colours, stock status, reviews and related products
- Cart with quantity controls and coupon codes
- Checkout with saved addresses and cash or card payment
- Account area: profile, addresses, order history and wishlist
- Light and dark themes, built mobile-first

**Admin** (`/dashboard`)

- Overview with revenue, open orders, low stock and best sellers
- Orders: filter by status, mark orders as paid or delivered
- Products: search, create, edit and delete
- Categories, brands and a customer list

![Catalog](docs/catalog.webp)
![Dashboard](docs/dashboard.webp)

## Demo mode

The app was first built against a Node/Express API ([ecommerce-backend](https://github.com/1IsmailIbrahim/ecommerce-backend)). That API is no longer hosted, so by default the app runs on an in-browser mock of the same routes. The mock returns the same response shapes and saves data to `localStorage`, so you can register, place orders and manage the catalog. The demo bar at the top of the page resets everything.

| Account  | Email               | Password    |
| -------- | ------------------- | ----------- |
| Customer | `demo@elimr.store`  | `demo1234`  |
| Admin    | `admin@elimr.store` | `admin1234` |

The login page also has one-click buttons for both accounts. Try the coupon `WELCOME10` in the cart.

To use a real backend instead, set the API URL:

```bash
VITE_API_URL=https://your-api.example.com/api/v1
```

## Stack

React 18, TypeScript, Vite, Redux Toolkit / RTK Query, React Router, Tailwind CSS, Radix UI (shadcn/ui), Formik + Yup

## Running locally

```bash
npm install
npm run dev
```

Other scripts: `npm run build`, `npm run lint`, `npm run preview`.

## Project layout

```
src/
  app/          store, RTK Query slices, baseQuery (real API or mock)
  mock/         mock server and seed data
  pages/        route components (store, account, admin)
  components/   UI by feature, plus shared primitives in ui/
  lib/          session, formatting and small helpers
```

Product photos come from [DummyJSON](https://dummyjson.com).
