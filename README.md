# Cloudpeak Store

Online storefront for Cloudpeak. Browse products, check out with Razorpay, and manage the catalogue from an admin section. Built with Next.js and Supabase.

## Tech stack

- Next.js (App Router), React, TypeScript
- Tailwind CSS
- Supabase (database and auth)
- Razorpay (payments)
- Vercel Analytics

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

Create a `.env.local` file with your keys first:

```bash
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
RAZORPAY_KEY_ID=your-razorpay-key-id
RAZORPAY_KEY_SECRET=your-razorpay-key-secret
RAZORPAY_WEBHOOK_SECRET=your-razorpay-webhook-secret
ADMIN_PASSWORD=your-admin-password
```

## Scripts

- `npm run dev` - start the development server
- `npm run build` - production build
- `npm run start` - serve the production build
- `npm run lint` - run ESLint
