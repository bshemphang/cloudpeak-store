'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Navbar from './Navbar';
import CartSidebar from './CartSidebar';
import { SITE } from '../lib/site';

const exploreLinks = [
  { label: 'Shillong', href: '/destinations/shillong' },
  { label: 'Sohra', href: '/destinations/sohra' },
  { label: 'Dawki', href: '/destinations/dawki' },
  { label: 'Nongriat', href: '/destinations/nongriat' },
  { label: 'Laitlum', href: '/destinations/laitlum' },
];

const guideLinks = [
  { label: 'December Events Notes', href: '/shillong-december-events-notes' },
  { label: 'Plan your trip', href: '/#plan' },
  { label: 'Field Log', href: '/#field-log' },
  { label: 'All notes and roadmap', href: '/#the-notes' },
  { label: 'About x3npai', href: '/about' },
  { label: 'Editorial policy', href: '/editorial-policy' },
];

const legalLinks = [
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms and Conditions', href: '/terms-and-conditions' },
  { label: 'Affiliate disclosure', href: '/editorial-policy#affiliate' },
  { label: 'Image credits', href: '/image-credits' },
];

export default function StoreLayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');
  const isHome = pathname === '/';

  if (isAdmin) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen flex flex-col bg-cloudPaper text-pineInk">
      <Navbar />
      <CartSidebar />
      {/* Fixed navbar sits over the full-bleed hero on the homepage. On every
          other page, hold 72px of space so page content starts below it. */}
      {!isHome && <div className="h-[76px] shrink-0" aria-hidden="true" />}

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <footer className="relative bg-mistSurface text-pineInk overflow-hidden">
        {/* Thread hairline entering the footer, same line as the journey */}
        <svg
          aria-hidden="true"
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[min(720px,90vw)] h-16 pointer-events-none"
          viewBox="0 0 720 64"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            d="M 360 0 C 340 24, 300 36, 220 44 C 150 51, 80 54, 0 56 M 360 0 C 380 24, 420 36, 500 44 C 570 51, 640 54, 720 56"
            stroke="#0F6B5C"
            strokeOpacity="0.4"
            strokeWidth="1.25"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <div className="relative max-w-[1600px] mx-auto px-5 sm:px-8 pt-24 pb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <img
                src="/images/logo-mark-navy.png"
                alt="Cloudpeak logo"
                className="w-40 h-auto"
                loading="lazy"
              />
              <p className="font-display text-3xl font-semibold tracking-[0.12em] uppercase mt-5">
                Cloudpeak
              </p>
              <p className="font-display italic text-xl text-pineMuted mt-2">
                Meghalaya, without the guesswork.
              </p>
              <p className="text-base text-pineMuted leading-relaxed mt-4 max-w-md">
                Independent Meghalaya travel notes from Shillong, published by x3npai.
                Free notes. No affiliate links or paid products live right now.
              </p>
              <p className="text-base font-semibold mt-5">
                <a
                  href={`mailto:${SITE.email}`}
                  className="text-umngotTealDark underline underline-offset-4 hover:text-umngotTeal"
                >
                  {SITE.email}
                </a>
              </p>
            </div>

            <nav className="lg:col-span-2" aria-label="Explore">
              <h3 className="eyebrow text-pineMuted mb-5">Explore</h3>
              <ul className="space-y-3 text-base">
                {exploreLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="font-display text-xl text-pineInk hover:text-umngotTeal transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav className="lg:col-span-3" aria-label="Practical guides">
              <h3 className="eyebrow text-pineMuted mb-5">Guides</h3>
              <ul className="space-y-3 text-base">
                {guideLinks.map((link) => (
                  <li key={link.href + link.label}>
                    <Link href={link.href} className="text-pineMuted hover:text-umngotTeal transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav className="lg:col-span-2" aria-label="Site notes and legal">
              <h3 className="eyebrow text-pineMuted mb-5">Site notes</h3>
              <ul className="space-y-3 text-base">
                {legalLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-pineMuted hover:text-umngotTeal transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <a href={`mailto:${SITE.email}?subject=Correction%20on%20Cloudpeak`} className="text-pineMuted hover:text-umngotTeal transition-colors">
                    Report an error
                  </a>
                </li>
              </ul>
            </nav>
          </div>

          <div className="border-t border-stoneBorder mt-16 pt-7 flex flex-col md:flex-row md:items-baseline justify-between gap-3 text-xs text-pineMuted leading-relaxed">
            <p>
              © 2026 Cloudpeak. Author: x3npai, Shillong, Meghalaya · 25.5788° N, 91.8933° E
            </p>
            <p>
              Reference images: Wikimedia Commons (CC BY-SA 4.0, CC BY 4.0, and public domain).
              Full credits on the image credits page.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
