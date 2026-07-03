# ShopEase — MERN E-commerce App

A full-stack e-commerce site: React (Vite + Tailwind) frontend, Node/Express backend,
MongoDB database, JWT authentication, product filtering, and Stripe Checkout payments.

## Folder structure

```
ecommerce-app/
├── backend/     # Express API + MongoDB models
└── frontend/    # React (Vite) app
```

## Prerequisites

- Node.js 18+ installed
- MongoDB running locally (`mongod`) OR a free MongoDB Atlas connection string
- (Optional, for real payments) A free Stripe account — https://dashboard.stripe.com/register

## 1. Backend setup

```bash
cd ecommerce-app/backend
npm install
cp .env.example .env
```

Open `.env` and set:
- `MONGO_URI` — your MongoDB connection string
- `JWT_SECRET` — any long random string
- `STRIPE_SECRET_KEY` — your Stripe **test** secret key (starts with `sk_test_...`)
- `CLIENT_URL` — leave as `http://localhost:5173` for local dev

Seed the database with some sample products:

```bash
npm run seed
```

Start the API server:

```bash
npm run dev
```

The API will run at `http://localhost:5000`.

## 2. Frontend setup

Open a **new terminal**:

```bash
cd ecommerce-app/frontend
npm install
npm run dev
```

The app will run at `http://localhost:5173`.

## 3. Using the app

1. Visit `http://localhost:5173`, browse and filter products.
2. Register an account, add items to your cart.
3. Go to checkout, fill in a shipping address, and click "Pay with Card".
4. You'll be redirected to Stripe's hosted checkout page. Use Stripe's test card
   `4242 4242 4242 4242`, any future expiry date, and any CVC.
5. After payment you're redirected back and the order shows as "Paid" under **My Orders**.

## Notes on payments

This project uses **Stripe Checkout** (a Stripe-hosted payment page), which is the
simplest and most secure way to accept real card payments without handling raw card
data yourself. If you don't set `STRIPE_SECRET_KEY`, the checkout button will show a
friendly error explaining that Stripe isn't configured — everything else (browsing,
auth, cart) still works without it.

In production you should confirm payment via a **Stripe webhook** rather than the
redirect URL (the redirect can be spoofed). This project marks orders as paid from the
redirect for simplicity — see `backend/controllers/orderController.js` for where to
plug in a webhook handler (`stripe.webhooks.constructEvent`).

## Tech stack

- **Frontend:** React 18, React Router, Tailwind CSS, Axios, Vite
- **Backend:** Node.js, Express, Mongoose
- **Database:** MongoDB
- **Auth:** JWT + bcrypt password hashing
- **Payments:** Stripe Checkout

## Extending this project

- Add product image upload (e.g. with Multer + Cloudinary)
- Add an admin dashboard for managing products/orders (the `admin` middleware and
  `isAdmin` user flag are already wired up — just set `isAdmin: true` on a user in
  MongoDB to test it)
- Add pagination to the product list
- Add product reviews/ratings
- Replace `localStorage` cart with a server-persisted cart for logged-in users
