'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SITE } from '../lib/site';
import SearchOverlay from './SearchOverlay';

type MenuId = 'explore' | 'plan' | 'fieldlog' | null;

const menus: { id: Exclude<MenuId, null>; label: string; links: { label: string; href: string; img?: string; imgAlt?: string }[] }[] = [
  {
    id: 'explore',
    label: 'Explore',
    links: [
      { label: 'Shillong', href: '/destinations/shillong', img: '/images/shillong-main.webp', imgAlt: 'Shillong city seen from Don Bosco Museum' },
      { label: 'Sohra', href: '/destinations/sohra', img: '/images/sohra-main.webp', imgAlt: 'Nohkalikai Falls near Sohra' },
      { label: 'Dawki', href: '/destinations/dawki', img: '/images/dawki-boats.webp', imgAlt: 'Wooden boats on the Umngot River at Dawki' },
      { label: 'Nongriat', href: '/destinations/nongriat', img: '/images/nongriat-main.webp', imgAlt: 'Double Decker Living Root Bridge at Nongriat' },
      { label: 'Laitlum', href: '/destinations/laitlum', img: '/images/laitlum-main.webp', imgAlt: 'Layered ridges seen from the Laitlum viewpoint' },
    ],
  },
  {
    id: 'plan',
    label: 'Plan Your Trip',
    links: [
      { label: 'Transport', href: '/shillong-december-events-notes' },
      { label: 'Routes and itineraries', href: '/#plan' },
      { label: 'Weather and seasons', href: '/destinations/sohra' },
      { label: 'Cash and payments', href: '/shillong-december-events-notes#cash' },
      { label: 'Trail preparation', href: '/destinations/nongriat' },
      { label: 'Travel essentials', href: '/#the-notes' },
    ],
  },
  {
    id: 'fieldlog',
    label: 'Field Log',
    links: [
      { label: 'Latest local checks', href: '/#field-log' },
      { label: 'Events and closures', href: '/shillong-december-events-notes' },
      { label: 'Corrections and updates', href: '/shillong-december-events-notes#corrections' },
    ],
  },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<MenuId>(null);
  const [mobileExpanded, setMobileExpanded] = useState<MenuId>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const pathname = usePathname();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Close menus on route change.
  useEffect(() => {
    setOpenMenu(null);
    setMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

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

  // Escape closes a desktop dropdown.
  useEffect(() => {
    if (!openMenu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenMenu(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openMenu]);

  // Lock body scroll while the mobile menu or search is open.
  useEffect(() => {
    document.body.style.overflow = menuOpen || searchOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen, searchOpen]);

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
            className="flex flex-col leading-tight group shrink-0"
            onClick={() => setMenuOpen(false)}
          >
            <span className="font-display text-xl sm:text-2xl font-semibold tracking-tight group-hover:text-umngotTeal transition-colors">
              Cloudpeak
            </span>
            <span
              className={`font-mono text-[10px] tracking-[0.22em] uppercase ${
                overHero ? 'text-cloudPaper/70' : 'text-pineMuted'
              }`}
            >
              Shillong
            </span>
          </Link>

          {/* Desktop navigation with dropdowns */}
          <div className="hidden md:flex items-center gap-6">
            {menus.map((menu) => (
              <div key={menu.id} className="relative">
                <button
                  type="button"
                  aria-expanded={openMenu === menu.id}
                  aria-haspopup="true"
                  onClick={() => setOpenMenu(openMenu === menu.id ? null : menu.id)}
                  className={`text-sm font-semibold transition-colors inline-flex items-center gap-1.5 py-2 ${
                    openMenu === menu.id
                      ? 'text-umngotTeal'
                      : overHero
                        ? 'text-cloudPaper/90 hover:text-cloudPaper'
                        : 'text-pineInk hover:text-umngotTeal'
                  }`}
                >
                  {menu.label}
                  <svg
                    width="10"
                    height="6"
                    viewBox="0 0 10 6"
                    fill="none"
                    aria-hidden="true"
                    className={`transition-transform duration-300 ${openMenu === menu.id ? 'rotate-180' : ''}`}
                  >
                    <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </button>
                {openMenu === menu.id && (
                  <div className={`absolute top-full left-0 mt-1 ${menu.id === 'explore' ? 'w-80' : 'w-64'} bg-cloudPaper border border-stoneBorder rounded-lg shadow-lg py-2 text-pineInk`}>
                    {menu.links.map((link) => (
                      <Link
                        key={link.href + link.label}
                        href={link.href}
                        onClick={() => setOpenMenu(null)}
                        className="flex items-center gap-3 px-3 py-2 text-sm font-semibold hover:bg-mistSurface hover:text-umngotTealDark transition-colors"
                      >
                        {link.img && (
                          <img
                            src={link.img}
                            alt=""
                            width={64}
                            height={48}
                            loading="lazy"
                            className="w-16 h-12 object-cover rounded shrink-0"
                          />
                        )}
                        <span className={link.img ? '' : 'px-1 py-0.5'}>{link.label}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <Link
              href="/about"
              className={`text-sm font-semibold transition-colors py-2 ${
                pathname === '/about'
                  ? 'text-umngotTeal underline underline-offset-4 decoration-2'
                  : overHero
                    ? 'text-cloudPaper/90 hover:text-cloudPaper'
                    : 'text-pineInk hover:text-umngotTeal'
              }`}
            >
              About
            </Link>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search Cloudpeak"
              className={`inline-flex items-center gap-1.5 text-sm font-semibold transition-colors py-2 ${
                overHero ? 'text-cloudPaper/90 hover:text-cloudPaper' : 'text-pineInk hover:text-umngotTeal'
              }`}
            >
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.5" />
                <path d="M11 11l3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              Search
            </button>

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

          {/* Mobile actions */}
          <div className="md:hidden flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search Cloudpeak"
              className={`inline-flex items-center justify-center w-10 h-10 rounded-full border transition-colors ${
                overHero ? 'border-cloudPaper/60 text-cloudPaper' : 'border-stoneBorder text-pineInk bg-mistSurface'
              }`}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.5" />
                <path d="M11 11l3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
            <button
              type="button"
              ref={menuButtonRef}
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-menu"
              className={`inline-flex items-center justify-center px-4 py-2 border rounded-full text-sm font-semibold transition-colors ${
                overHero
                  ? 'border-cloudPaper/60 text-cloudPaper'
                  : 'border-stoneBorder text-pineInk bg-mistSurface'
              }`}
            >
              Menu
            </button>
          </div>
        </nav>
      </header>

      {/* Click-away layer for desktop dropdowns */}
      {openMenu && (
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => setOpenMenu(null)}
          className="fixed inset-0 z-30 cursor-default bg-transparent"
        />
      )}

      {/* Mobile full-screen overlay menu */}
      {menuOpen && (
        <div
          id="mobile-nav-menu"
          className="fixed inset-0 z-50 bg-deepForest text-cloudPaper flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
        >
          <div className="flex items-center justify-between px-4 sm:px-6 h-[72px] shrink-0">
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
          <nav className="flex-1 overflow-y-auto px-6 py-4" aria-label="Mobile navigation">
            {menus.map((menu) => (
              <div key={menu.id} className="border-b border-cloudPaper/15">
                <button
                  type="button"
                  aria-expanded={mobileExpanded === menu.id}
                  onClick={() => setMobileExpanded(mobileExpanded === menu.id ? null : menu.id)}
                  className="w-full flex items-center justify-between font-display text-3xl font-semibold py-4 text-left"
                >
                  {menu.label}
                  <svg
                    width="14"
                    height="8"
                    viewBox="0 0 10 6"
                    fill="none"
                    aria-hidden="true"
                    className={`transition-transform duration-300 shrink-0 ${mobileExpanded === menu.id ? 'rotate-180' : ''}`}
                  >
                    <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </button>
                {mobileExpanded === menu.id && (
                  <div className="pb-4 pl-1 space-y-1">
                    {menu.links.map((link) => (
                      <Link
                        key={link.href + link.label}
                        href={link.href}
                        onClick={() => setMenuOpen(false)}
                        className="block text-base font-semibold text-cloudPaper/85 py-2.5 hover:text-cloudPaper"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Link
              href="/about"
              onClick={() => setMenuOpen(false)}
              className="block font-display text-3xl font-semibold py-4 border-b border-cloudPaper/15"
            >
              About
            </Link>
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="block font-display text-3xl font-semibold py-4 border-b border-cloudPaper/15"
            >
              Contact
            </Link>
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

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
