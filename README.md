# Cloudpeak Shillong

Independent Meghalaya travel notes by x3npai, a local in Shillong. Street-checked Sunday closures, shared-cab norms, cash rules, and event-night transport. Meghalaya, without the guesswork.

## What this is

Cloudpeak started as an unfinished apparel test. The domain now hosts a travel field journal: practical, dated, sourced notes for DIY travellers visiting Shillong and Meghalaya. No tour agency, no cab fleet, no commissions, no paid links live right now.

## Design: Cinematic Field Journal

Built from five award-design answers (Gemini, Claude, ChatGPT, Perplexity, AI Studio, Dec 4 2026). The shared direction: a utility-first planner with editorial craft, not a luxury agency site.

- Palette: warm paper #FBFBF9, pine ink #15221E, river teal #0F6B5C as the only brand accent, amber #8F530B as a functional signal only (warnings, dates, last-checked stamps).
- Type: Newsreader display serif, Inter body, IBM Plex Mono for facts, dates, and verification metadata. Fluid clamp() scale, 16px minimum body.
- Hero: 88svh, photo first, short muted film as enhancement on wide screens, static on mobile and reduced motion. One idea only.
- Signature: a living trail line (Shillong to Dawki, with elevations) and a sunset and cost widget that answers "will you make it back before dark?"
- Motion: CSS scroll-driven animations with @supports fallbacks, expo-out easing, content always visible without JS. No Lenis, no WebGL, no runtime CDN scripts. The 3D hills section was cut Dec 4 2026 after it failed to load three times in the browser.
- Navbar: 72px, wordmark left, four links, one outlined "Report an error" pill, transparent over the hero, solid paper after scroll, hides on scroll down.

## Structure

- `/` - hero, field status, live December Events note, the land, the trail line and sunset widget, notes roadmap, method and proof, FAQ.
- `/shillong-december-events-notes` - Field note 001. Winter Tales Dec 17 to 19, Dec 12 Polo and LARITI, Madan Kurkalang reference. Field-check block, fast plan, clickable sources, corrections log.
- `/about` - story, checking method, corrections policy, changelog.

## Verification rules

Every live note carries a last-checked date, a confidence label, and clickable sources. Unpublished notes are marked coming soon, not verified. Fares are never guessed. Corrections are logged in public on the note.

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

## Contact

x3npai, Shillong, Meghalaya. cloudpeakindia@gmail.com
