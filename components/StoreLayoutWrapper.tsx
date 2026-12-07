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

      <footer className="bg-mistSurface border-t border-stoneBorder text-pineInk mt-16">
        <div className="max-w-wide mx-auto px-4 sm:px-6 py-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            <div>
              <h2 className="font-display text-2xl font-semibold text-pineInk">
                Cloudpeak
              </h2>
              <p className="font-display text-lg text-pineInk mt-3">
                Explore better. Prepare smarter.
              </p>
              <p className="text-base text-pineMuted leading-relaxed mt-2">
                Independent Meghalaya travel notes from Shillong.
              </p>
              <p className="text-sm font-semibold text-pineInk mt-4">
                <a
                  href={`mailto:${SITE.email}`}
                  className="text-umngotTeal underline underline-offset-2 hover:text-umngotTealDark"
                >
                  {SITE.email}
                </a>
              </p>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-pineInk mb-4">
                Explore
              </h3>
              <ul className="space-y-2.5 text-base">
                {exploreLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-pineMuted hover:text-umngotTeal transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-pineInk mb-4">
                Practical guides
              </h3>
              <ul className="space-y-2.5 text-base">
                {guideLinks.map((link) => (
                  <li key={link.href + link.label}>
                    <Link href={link.href} className="text-pineMuted hover:text-umngotTeal transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-pineInk mb-4">
                Site notes and legal
              </h3>
              <ul className="space-y-2.5 text-base">
                {legalLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-pineMuted hover:text-umngotTeal transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <a href="mailto:cloudpeakindia@gmail.com?subject=Correction%20on%20Cloudpeak" className="text-pineMuted hover:text-umngotTeal transition-colors">
                    Report an error
                  </a>
                </li>
              </ul>
              <p className="text-xs text-pineMuted leading-relaxed mt-4">
                Free notes. No affiliate links or paid products live right now.
              </p>
            </div>
          </div>

          <div className="border-t border-stoneBorder mt-12 pt-6 flex flex-col gap-2 text-xs text-pineMuted">
            <p>
              © 2026 Cloudpeak. Author: x3npai, Shillong, Meghalaya · 25.5788° N, 91.8933° E. Contact: {SITE.email}
            </p>
            <p>
              Reference images: Wikimedia Commons (CC BY-SA 4.0, CC BY 4.0, and public domain), stored locally and compressed. Full credits on the image credits page.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
