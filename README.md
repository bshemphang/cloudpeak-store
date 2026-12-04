# Cloudpeak Shillong

Honest, street-checked local notes for DIY travellers visiting Shillong and Meghalaya, by x3npai, a local in Shillong. Sunday closures, real cab prices, cash and network reality, Dawki and Sohra timing.

The old apparel store is still in the repo under `/shop`, tucked out of the main navigation. Built with Next.js and Supabase.

## Tech stack

- Next.js (App Router), React, TypeScript
- Tailwind CSS
- Supabase (database and auth)
- Razorpay (payments, shop only)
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
RAZORPAY_KEY_SECRET=<redacted>
RAZORPAY_WEBHOOK_SECRET=<redacted>
ADMIN_PASSWORD=<redacted>
```

## Scripts

- `npm run dev` - start the development server
- `npm run build` - production build
- `npm run start` - serve the production build
- `npm run lint` - run ESLint
