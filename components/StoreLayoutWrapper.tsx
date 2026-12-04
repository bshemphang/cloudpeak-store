'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import AnnouncementBar from './AnnouncementBar';
import Navbar from './Navbar';
import CartSidebar from './CartSidebar';
import { SITE } from '../lib/site';

export default function StoreLayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');

  if (isAdmin) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen flex flex-col bg-cloudPaper text-pineInk">
      <AnnouncementBar />
      <Navbar />
      <CartSidebar />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <footer className="bg-mistSurface border-t border-stoneBorder text-pineInk mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Column 1: Author and Zero-Commission Stance */}
            <div>
              <h2 className="font-display text-xl font-bold text-pineInk mb-3">
                Cloudpeak Shillong
              </h2>
              <p className="text-base text-pineMuted leading-relaxed mb-4">
                Street-checked anti-scam and DIY local notes for Shillong and Meghalaya, written by x3npai, a local resident. Zero tour agencies, zero cab commissions, zero paid links right now.
              </p>
              <p className="text-sm font-semibold text-pineInk">
                Corrections or questions:{' '}
                <a
                  href={`mailto:${SITE.email}`}
                  className="text-umngotTeal underline underline-offset-2 hover:text-umngotTealDark"
                >
                  {SITE.email}
                </a>
              </p>
            </div>

            {/* Column 2: Hub Navigation */}
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-pineInk mb-3">
                Local Hub
              </h3>
              <ul className="space-y-2.5 text-base">
                <li>
                  <Link href="/" className="text-pineMuted hover:text-umngotTeal transition-colors">
                    All Notes &amp; Roadmap
                  </Link>
                </li>
                <li>
                  <Link
                    href="/shillong-december-events-notes"
                    className="text-pineMuted hover:text-umngotTeal transition-colors"
                  >
                    December Events Notes (Dec 12 &amp; 17 to 19)
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="text-pineMuted hover:text-umngotTeal transition-colors">
                    About x3npai &amp; Verification Rules
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-pineMuted hover:text-umngotTeal transition-colors">
                    Report a Wrong Price or Timing
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Transparency and Archive */}
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-pineInk mb-3">
                Site Notes &amp; Legal
              </h3>
              <ul className="space-y-2.5 text-base">
                <li>
                  <Link href="/privacy-policy" className="text-pineMuted hover:text-umngotTeal transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/return-policy" className="text-pineMuted hover:text-umngotTeal transition-colors">
                    Return Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms-and-conditions" className="text-pineMuted hover:text-umngotTeal transition-colors">
                    Terms &amp; Conditions
                  </Link>
                </li>
                <li>
                  <Link href="/shop" className="text-pineMuted hover:text-umngotTeal transition-colors">
                    Archived Apparel Shop (Unused Test)
                  </Link>
                </li>
              </ul>
              <p className="text-xs text-pineMuted leading-relaxed mt-4">
                No free shipping or promo banners: this site currently publishes free informational notes only.
              </p>
            </div>
          </div>

          <div className="border-t border-stoneBorder mt-10 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-pineMuted">
            <p>
              Author: x3npai, Shillong, Meghalaya. Contact: {SITE.email}
            </p>
            <p>
              Reference images: Wikimedia Commons (CC BY-SA 4.0 / CC BY 2.0), stored locally and compressed for 2G loading.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
