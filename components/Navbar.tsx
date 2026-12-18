'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SITE } from '../lib/site';
import { gsap, prefersReducedMotion, EASE, DUR } from '../lib/motion';
import SearchOverlay from './SearchOverlay';

type NavLink = {
  label: string;
  href?: string;
  status?: string;
  img?: string;
  caption?: string;
};

type NavGroup = {
  id: 'explore' | 'plan' | 'stories';
  label: string;
  links: NavLink[];
};

const groups: NavGroup[] = [
  {
    id: 'explore',
    label: 'Explore',
    links: [
      { label: 'Shillong', href: '/destinations/shillong', img: '/media/documentary/police-bazar-road.webp', caption: 'Police Bazar Road, Shillong' },
      { label: 'Sohra', href: '/destinations/sohra', img: '/media/destinations/nohkalikai-falls.webp', caption: 'Nohkalikai Falls, near Sohra' },
      { label: 'Dawki', href: '/destinations/dawki', img: '/media/destinations/umngot-river.webp', caption: 'The Umngot River at Dawki' },
      { label: 'Nongriat', href: '/destinations/nongriat', img: '/media/trails/living-root-bridge.webp', caption: 'A living root bridge, single tier' },
      { label: 'Laitlum', href: '/destinations/laitlum', img: '/media/hero/laitlum-canyon-hero.webp', caption: 'Laitlum Canyon, dry season' },
      { label: 'Mawphlang', status: 'Notes in progress', img: '/media/destinations/mawphlang-forest.webp', caption: 'Mawphlang Sacred Forest entrance' },
      { label: 'Shnongpdeng', status: 'Notes in progress' },
    ],
  },
  {
    id: 'plan',
    label: 'Plan Your Trip',
    links: [
      { label: 'Transport and routes', href: '/shillong-december-events-notes', img: '/media/documentary/police-bazar-road.webp', caption: 'Police Bazar Road, Shillong' },
      { label: 'Routes and itineraries', href: '/#plan', img: '/media/destinations/laitlum-panoramic.webp', caption: 'Laitlum ridges, panoramic' },
      { label: 'Weather and seasons', href: '/destinations/sohra', img: '/media/destinations/nohkalikai-falls.webp', caption: 'Nohkalikai Falls, near Sohra' },
      { label: 'Cash and payments', href: '/shillong-december-events-notes#cash', img: '/media/documentary/shillong-night.webp', caption: 'Shillong at night' },
      { label: 'Trail preparation', href: '/destinations/nongriat', img: '/media/trails/living-root-bridge.webp', caption: 'A living root bridge, single tier' },
      { label: 'December in Shillong', href: '/shillong-december-events-notes', img: '/media/documentary/shillong-night.webp', caption: 'Shillong at night' },
    ],
  },
  {
    id: 'stories',
    label: 'Field Stories',
    links: [
      { label: 'December, without the guesswork', href: '/shillong-december-events-notes', img: '/media/documentary/shillong-night.webp', caption: 'Shillong at night' },
      { label: 'Dawki, where the river is the journey', href: '/destinations/dawki', img: '/media/destinations/umngot-river.webp', caption: 'The Umngot River at Dawki' },
      { label: 'Nongriat, the way back down', href: '/destinations/nongriat', img: '/media/trails/living-root-bridge.webp', caption: 'A living root bridge, single tier' },
      { label: 'Sohra, where the landscape changes', href: '/destinations/sohra', img: '/media/destinations/nohkalikai-falls.webp', caption: 'Nohkalikai Falls, near Sohra' },
      { label: 'Laitlum, the hills are the beginning', href: '/destinations/laitlum', img: '/media/hero/laitlum-canyon-hero.webp', caption: 'Laitlum Canyon, dry season' },
    ],
  },
];

const DEFAULT_PREVIEW = {
  img: '/media/hero/laitlum-canyon-hero.webp',
  caption: 'Laitlum Canyon, dry season',
};

function useShillongTime() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-IN', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
      timeZone: 'Asia/Kolkata',
    });
    const update = () => setTime(fmt.format(new Date()));
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export default function Navbar() {
  const pathname = usePathname();
  const time = useShillongTime();
  const [open, setOpen] = useState(false);
  const [activeGroup, setActiveGroup] = useState<NavGroup['id']>('explore');
  const [preview, setPreview] = useState(DEFAULT_PREVIEW);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const closingRef = useRef(false);

  const overHero = !scrolled && pathname === '/';
  const lightText = overHero;
  const toneText = open
    ? 'text-cloudPaper lg:text-pineInk'
    : lightText
      ? 'text-cloudPaper'
      : 'text-pineInk';
  const toneMuted = open
    ? 'text-cloudPaper/70 lg:text-pineMuted'
    : lightText
      ? 'text-cloudPaper/70'
      : 'text-pineMuted';
  const toneButton = open
    ? 'border-cloudPaper/50 text-cloudPaper hover:bg-cloudPaper/10 lg:border-stoneBorder lg:text-pineInk lg:hover:border-umngotTeal lg:hover:text-umngotTeal lg:hover:bg-transparent'
    : lightText
      ? 'border-cloudPaper/50 text-cloudPaper hover:bg-cloudPaper/10'
      : 'border-stoneBorder text-pineInk hover:border-umngotTeal hover:text-umngotTeal';

  useEffect(() => {
    setOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > lastY && y > 320);
      lastY = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openMenu = useCallback((group: NavGroup['id'], trigger: HTMLElement) => {
    triggerRef.current = trigger;
    setActiveGroup(group);
    setPreview(DEFAULT_PREVIEW);
    closingRef.current = false;
    setOpen(true);
  }, []);

  const closeMenu = useCallback(() => {
    if (closingRef.current) return;
    const overlay = overlayRef.current;
    const panel = panelRef.current;
    if (!overlay || !panel || prefersReducedMotion()) {
      setOpen(false);
      return;
    }
    closingRef.current = true;
    gsap.to(panel, { y: 24, opacity: 0, duration: 0.35, ease: 'power2.in' });
    gsap.to(overlay, {
      opacity: 0,
      duration: 0.4,
      ease: 'power2.in',
      onComplete: () => setOpen(false),
    });
  }, []);

  // Entrance choreography: mist field, panel wipe, links rise, photo settles.
  useEffect(() => {
    if (!open) return;
    const overlay = overlayRef.current;
    const panel = panelRef.current;
    if (!overlay || !panel) return;

    window.__lenis?.stop();
    document.body.style.overflow = 'hidden';
    menuButtonRef.current?.focus();

    if (!prefersReducedMotion()) {
      const links = panel.querySelectorAll('[data-nav-rise]');
      const photo = panel.querySelector('[data-nav-photo]');
      gsap.fromTo(overlay, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'power2.out' });
      gsap.fromTo(
        panel,
        { clipPath: 'inset(5% 4% 5% 4%)', y: 28 },
        { clipPath: 'inset(0% 0% 0% 0%)', y: 0, duration: DUR.panel, ease: EASE.expo },
      );
      gsap.fromTo(
        links,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: EASE.expo, stagger: 0.05, delay: 0.15 },
      );
      if (photo) {
        gsap.fromTo(photo, { scale: 1.07 }, { scale: 1, duration: DUR.image, ease: EASE.expo });
      }
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMenu();
      if (e.key === 'Tab') {
        const focusables = overlay.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])',
        );
        const headerFocusables = document.querySelectorAll<HTMLElement>(
          'header a[href], header button:not([disabled])',
        );
        const all = [...Array.from(headerFocusables), ...Array.from(focusables)];
        if (all.length === 0) return;
        const first = all[0];
        const last = all[all.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.__lenis?.start();
      document.body.style.overflow = '';
      triggerRef.current?.focus();
    };
  }, [open, closeMenu]);

  // Crossfade the preview photograph when the hovered link changes.
  useEffect(() => {
    if (!open || prefersReducedMotion()) return;
    const photo = panelRef.current?.querySelector('[data-nav-photo]');
    if (photo) {
      gsap.fromTo(photo, { opacity: 0.35, scale: 1.03 }, { opacity: 1, scale: 1, duration: 0.55, ease: EASE.power });
    }
  }, [preview, open]);

  const itemClass = `nav-item whitespace-nowrap text-[12px] font-semibold tracking-[0.18em] uppercase py-2 transition-colors ${toneText} hover:text-umngotTeal`;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ease-expoOut ${
          hidden && !open ? '-translate-y-full' : 'translate-y-0'
        } ${
          open
            ? 'bg-deepForest lg:bg-transparent text-cloudPaper lg:text-pineInk'
            : overHero
              ? 'bg-transparent text-cloudPaper'
              : 'bg-cloudPaper/95 backdrop-blur-sm border-b border-stoneBorder text-pineInk'
        }`}
      >
        {overHero && !open && (
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[180px] bg-gradient-to-b from-deepForest/70 via-deepForest/35 to-transparent pointer-events-none"
          />
        )}
        <nav
          aria-label="Primary navigation"
          className="relative max-w-[1600px] mx-auto px-5 sm:px-8 h-[76px] flex items-center justify-between gap-4"
        >
          {/* Live detail, the masthead's small print */}
          <div className="hidden 2xl:flex items-center gap-2.5 w-[240px] shrink-0" aria-hidden="true">
            <span className={`w-1.5 h-1.5 rounded-full ${open ? 'bg-umngotTeal' : lightText ? 'bg-cloudPaper' : 'bg-umngotTeal'}`} />
            <span className={`font-mono text-[11px] tracking-[0.14em] uppercase ${toneMuted}`}>
              Now in Shillong{time ? ` · ${time}` : ''}
            </span>
          </div>

          {/* Left section items */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-8 flex-1 justify-end pr-6 xl:pr-10">
            {groups.slice(0, 2).map((group) => (
              <button
                key={group.id}
                type="button"
                aria-expanded={open && activeGroup === group.id}
                aria-haspopup="dialog"
                onClick={(e) => (open ? closeMenu() : openMenu(group.id, e.currentTarget))}
                className={itemClass}
              >
                {group.label}
              </button>
            ))}
          </div>

          {/* Wordmark */}
          <Link
            href="/"
            onClick={() => open && closeMenu()}
            className="shrink-0 flex items-center gap-3 leading-none"
            aria-label="Cloudpeak home"
          >
            <span className="relative block h-8 w-[52px] shrink-0" aria-hidden="true">
              <img
                src="/images/logo-mark-white.png"
                alt=""
                className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-500 ${
                  open ? 'opacity-100 lg:opacity-0' : lightText ? 'opacity-100' : 'opacity-0'
                }`}
              />
              <img
                src="/images/logo-mark-navy.png"
                alt=""
                className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-500 ${
                  open ? 'opacity-0 lg:opacity-100' : lightText ? 'opacity-0' : 'opacity-100'
                }`}
              />
            </span>
            <span className="text-left">
            <span className="font-display text-[24px] sm:text-[28px] font-semibold tracking-[0.08em] uppercase">
              Cloudpeak
            </span>
            <span
              className={`block font-mono text-[9px] tracking-[0.34em] uppercase mt-1 ${toneMuted}`}
            >
              Meghalaya field notes
            </span>
            </span>
          </Link>

          {/* Right section items */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-8 flex-1 pl-6 xl:pl-10">
            <button
              type="button"
              aria-expanded={open && activeGroup === 'stories'}
              aria-haspopup="dialog"
              onClick={(e) => (open ? closeMenu() : openMenu('stories', e.currentTarget))}
              className={itemClass}
            >
              Field Stories
            </button>
            <Link href="/#field-log" className={itemClass}>
              Field Log
            </Link>
            <Link href="/about" className={itemClass} aria-current={pathname === '/about' ? 'page' : undefined}>
              About
            </Link>
          </div>

          {/* Search and menu */}
          <div className="flex items-center gap-3 shrink-0 2xl:w-[240px] justify-end">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search Cloudpeak"
              className={`inline-flex items-center justify-center w-10 h-10 rounded-full border transition-colors ${toneButton}`}
            >
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.5" />
                <path d="M11 11l3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
            <button
              type="button"
              ref={menuButtonRef}
              aria-expanded={open}
              aria-haspopup="dialog"
              aria-controls="site-menu"
              onClick={(e) => (open ? closeMenu() : openMenu('explore', e.currentTarget))}
              className={`inline-flex items-center gap-2.5 px-4 h-10 rounded-full border text-[12px] font-semibold tracking-[0.18em] uppercase transition-colors ${toneButton}`}
            >
              <span className="flex flex-col gap-[5px]" aria-hidden="true">
                <span className={`block h-px w-5 bg-current transition-transform duration-300 ${open ? 'translate-y-[3px] rotate-45' : ''}`} />
                <span className={`block h-px w-3.5 bg-current transition-all duration-300 ${open ? 'w-5 -translate-y-[3px] -rotate-45' : ''}`} />
              </span>
              {open ? 'Close' : 'Menu'}
            </button>
          </div>
        </nav>
      </header>

      {/* Full-screen menu: mist field, inset forest panel, photograph preview */}
      {open && (
        <div
          id="site-menu"
          ref={overlayRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-0 z-40 bg-riverMist"
        >
          <div
            ref={panelRef}
            className="absolute inset-0 lg:inset-x-[3.5vw] lg:top-[92px] lg:bottom-[3.5vh] bg-deepForest text-cloudPaper overflow-hidden flex"
          >
            {/* Links column */}
            <div data-lenis-prevent className="menu-scroll flex-1 min-w-0 overflow-y-auto overscroll-contain px-6 sm:px-10 lg:px-14 pt-24 lg:pt-10 pb-10 flex flex-col">
              <p data-nav-rise className="eyebrow text-cloudPaper/50 mb-5">
                Meghalaya, without the guesswork
              </p>

              {groups.map((group) => {
                const expanded = activeGroup === group.id;
                return (
                  <div key={group.id} className="border-t border-cloudPaper/15">
                    <button
                      type="button"
                      data-nav-rise
                      aria-expanded={expanded}
                      onClick={() => setActiveGroup(group.id)}
                      className={`w-full flex items-baseline justify-between gap-4 py-4 text-left font-display text-[24px] lg:text-[26px] font-semibold transition-colors ${
                        expanded ? 'text-cloudPaper' : 'text-cloudPaper/80 hover:text-cloudPaper'
                      }`}
                    >
                      {group.label}
                      <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-cloudPaper/45">
                        {expanded ? 'Open' : `${group.links.length} notes`}
                      </span>
                    </button>
                    <div
                      className="grid transition-[grid-template-rows] duration-500 ease-expoOut"
                      style={{ gridTemplateRows: expanded ? '1fr' : '0fr' }}
                    >
                      <ul className="overflow-hidden">
                        {group.links.map((link) => (
                          <li key={link.label} data-nav-rise>
                            {link.href ? (
                              <Link
                                href={link.href}
                                onClick={closeMenu}
                                onMouseEnter={() => link.img && setPreview({ img: link.img, caption: link.caption ?? link.label })}
                                onFocus={() => link.img && setPreview({ img: link.img, caption: link.caption ?? link.label })}
                                className="group flex items-baseline gap-4 py-1.5 font-display text-[26px] lg:text-[32px] leading-[1.3] font-medium text-cloudPaper/90 hover:text-cloudPaper transition-colors"
                              >
                                <span className="transition-transform duration-300 ease-expoOut group-hover:translate-x-2">
                                  {link.label}
                                </span>
                                <span
                                  aria-hidden="true"
                                  className="hidden sm:block h-px flex-1 bg-cloudPaper/0 group-hover:bg-cloudPaper/25 transition-colors duration-300 self-center"
                                />
                              </Link>
                            ) : (
                              <span className="flex items-baseline gap-4 py-1.5 font-display text-[26px] lg:text-[32px] leading-[1.3] font-medium text-cloudPaper/45">
                                {link.label}
                                <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-sohraAmber bg-sohraTint/10 border border-sohraAmber/40 rounded-full px-2.5 py-1 self-center">
                                  {link.status}
                                </span>
                              </span>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}

              <div data-nav-rise className="border-t border-cloudPaper/15 pt-6 mt-2 flex flex-wrap gap-x-8 gap-y-3">
                <Link href="/#field-log" onClick={closeMenu} className="text-sm font-semibold text-cloudPaper/85 hover:text-cloudPaper">
                  Field Log
                </Link>
                <Link href="/about" onClick={closeMenu} className="text-sm font-semibold text-cloudPaper/85 hover:text-cloudPaper">
                  About x3npai
                </Link>
                <Link href="/editorial-policy" onClick={closeMenu} className="text-sm font-semibold text-cloudPaper/85 hover:text-cloudPaper">
                  Editorial policy
                </Link>
                <Link href="/image-credits" onClick={closeMenu} className="text-sm font-semibold text-cloudPaper/85 hover:text-cloudPaper">
                  Image credits
                </Link>
                <a
                  href={`mailto:${SITE.email}?subject=Correction%20on%20Cloudpeak`}
                  className="text-sm font-semibold text-cloudPaper/85 hover:text-cloudPaper"
                >
                  Report an error
                </a>
              </div>

              <p data-nav-rise className="font-mono text-[11px] tracking-[0.18em] uppercase text-cloudPaper/45 mt-auto pt-10">
                By x3npai · Shillong resident · {SITE.email}
              </p>
            </div>

            {/* Photograph preview */}
            <div className="hidden lg:block relative w-[42%] shrink-0 overflow-hidden" aria-hidden="true">
              <img
                key={preview.img}
                data-nav-photo
                src={preview.img}
                alt=""
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deepForest/70 via-transparent to-deepForest/10" />
              <p className="absolute bottom-6 left-8 font-mono text-[11px] tracking-[0.2em] uppercase text-cloudPaper/90">
                {preview.caption}
              </p>
            </div>
          </div>
        </div>
      )}

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
