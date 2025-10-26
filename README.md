# Mini E-commerce Storefront (Next.js + MongoDB + Stripe)

This is a minimal example storefront with an admin panel.

Features implemented:
- Product catalog, search
- Shopping cart (localStorage)
- Checkout using Stripe Checkout (test mode)
- Minimal admin panel to create products
- Simple auth endpoints (register/login) storing JWT in cookie (no UI for login in scaffold)

Getting started

1) Install dependencies

```powershell
npm install
```

2) Create `.env.local` in the project root with these values:

```
MONGODB_URI=mongodb+srv://user:pass@cluster0.mongodb.net/mydb?retryWrites=true&w=majority
JWT_SECRET=change_this_to_a_secure_random_value
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

3) Run dev server

```powershell
npm run dev
```

4) Admin panel: open `http://localhost:3000/admin` to create products.

5) Checkout: add items to cart and press Checkout — you'll be redirected to Stripe test checkout.

Notes & next steps
- This scaffold omits some production-grade features: CSRF protection, Stripe webhook handling (to mark orders paid), detailed auth UI, and admin route protection. These are natural next steps.
