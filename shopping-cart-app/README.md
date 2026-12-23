# Everyday Store — React + Express shopping cart

A small full-stack shopping cart project. Product information comes from DummyJSON,
but the browser only makes requests to the Express API. The cart is stored in
server memory, so it resets when the server restarts.

## Requirements
- Node.js 18 or newer (the server uses the built-in `fetch`)
- npm

## Run it

Open a terminal in the project folder:

```bash
cd server
npm install
npm run dev
```

Open a second terminal:

```bash
cd client
npm install
npm run dev
```

Visit http://localhost:5173.

## API routes

| Method | Route | Purpose |
| --- | --- | --- |
| GET | `/products` | List products |
| GET | `/products/:id` | Get one product |
| GET | `/products/search?q=phone` | Search products |
| POST | `/cart` | Add `{ "productId": 1, "quantity": 1 }` |
| GET | `/cart` | Read cart |
| GET | `/cart/summary` | Read item count and subtotal |
| PUT | `/cart/:id` | Update `{ "quantity": 2 }` |
| DELETE | `/cart/:id` | Remove one cart line |
| DELETE | `/cart` | Empty the cart |

The cart is intentionally in-memory to keep the starter project easy to follow.
For a deployed app, use a database and associate each cart with a user/session.


## Currency display
Product prices from DummyJSON are treated as USD and displayed in INR using a demo conversion rate of ₹83 per US dollar. Change the `* 83` value in `App.jsx`, `ProductCard.jsx`, and `CartItem.jsx` if you want to use another rate. This is a fixed demo rate, not a live exchange rate.
