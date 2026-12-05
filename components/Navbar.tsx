'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SITE } from '../lib/site';

const navLinks = [
  { label: 'Notes', href: '/#the-notes' },
  { label: 'Dec Events', href: '/shillong-december-events-notes' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const pathname = usePathname();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Mobile menu: Escape closes, focus goes to Close on open and back to Menu on close.
  useEffect(() => {
    if (!menuOpen) return;
    closeButtonRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      menuButtonRef.current?.focus();
    };
  }, [menuOpen]);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 50);
      setHidden(y > lastY && y > 240 && !menuOpen);
      lastY = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [menuOpen]);

  const overHero = !scrolled && pathname === '/';

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ease-expoOut ${
          hidden ? '-translate-y-full' : 'translate-y-0'
        } ${
          overHero
            ? 'bg-transparent text-cloudPaper'
            : 'bg-cloudPaper/95 backdrop-blur-sm border-b border-stoneBorder text-pineInk'
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="max-w-wide mx-auto px-4 sm:px-6 h-[72px] flex items-center justify-between gap-4"
        >
          <Link
            href="/"
            className="flex flex-col leading-tight group"
            onClick={() => setMenuOpen(false)}
          >
            <span className="font-display text-xl sm:text-2xl font-semibold tracking-tight group-hover:text-umngotTeal transition-colors">
              Cloudpeak
            </span>
            <span
              className={`font-mono text-[10px] tracking-[0.18em] uppercase ${
                overHero ? 'text-cloudPaper/70' : 'text-pineMuted'
              }`}
            >
              Shillong · 25.5788° N, 91.8933° E
            </span>
          </Link>

          {/* Desktop navigation */}
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href.startsWith('/#') && pathname === '/');
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-semibold transition-colors ${
                    isActive
                      ? 'text-umngotTeal underline underline-offset-4 decoration-2'
                      : overHero
                        ? 'text-cloudPaper/90 hover:text-cloudPaper'
                        : 'text-pineInk hover:text-umngotTeal'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <a
              href={`mailto:${SITE.email}?subject=Correction%20on%20Cloudpeak`}
              className={`text-sm font-semibold px-4 py-2 rounded-full border transition-colors ${
                overHero
                  ? 'border-cloudPaper/60 text-cloudPaper hover:bg-cloudPaper/10'
                  : 'border-umngotTeal text-umngotTealDark hover:bg-umngotTint'
              }`}
            >
              Report an error
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            ref={menuButtonRef}
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            className={`md:hidden inline-flex items-center justify-center px-4 py-2 border rounded-full text-sm font-semibold transition-colors ${
              overHero
                ? 'border-cloudPaper/60 text-cloudPaper'
                : 'border-stoneBorder text-pineInk bg-mistSurface'
            }`}
          >
            Menu
          </button>
        </nav>
      </header>

      {/* Mobile full-screen overlay menu */}
      {menuOpen && (
        <div
          id="mobile-nav-menu"
          className="fixed inset-0 z-50 bg-deepForest text-cloudPaper flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
        >
          <div className="flex items-center justify-between px-4 sm:px-6 h-[72px]">
            <span className="font-display text-xl font-semibold">Cloudpeak</span>
            <button
              type="button"
              ref={closeButtonRef}
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center justify-center px-4 py-2 border border-cloudPaper/60 rounded-full text-sm font-semibold"
            >
              Close
            </button>
          </div>
          <nav className="flex-1 flex flex-col justify-center px-6 gap-2" aria-label="Mobile navigation">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="font-display text-4xl font-semibold py-3 border-b border-cloudPaper/15 hover:text-umngotTeal transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={`mailto:${SITE.email}?subject=Correction%20on%20Cloudpeak`}
              className="mt-8 inline-flex items-center justify-center bg-umngotTeal text-white text-base font-semibold px-6 py-4 rounded-full"
            >
              Report an error
            </a>
            <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-cloudPaper/60 mt-8">
              By x3npai · Shillong resident · {SITE.email}
            </p>
          </nav>
        </div>
      )}
    </>
  );
}
