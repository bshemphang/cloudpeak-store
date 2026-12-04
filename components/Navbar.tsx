'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Dec Events', href: '/shillong-december-events-notes' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 bg-cloudPaper/95 backdrop-blur-sm border-b border-stoneBorder">
      <nav
        aria-label="Primary navigation"
        className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4"
      >
        <Link
          href="/"
          className="flex flex-col leading-tight group"
          onClick={() => setMenuOpen(false)}
        >
          <span className="font-display text-xl sm:text-2xl font-bold text-pineInk group-hover:text-umngotTeal transition-colors">
            Cloudpeak Shillong
          </span>
          <span className="text-xs font-medium text-pineMuted">
            DIY Local Notes by x3npai
          </span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-semibold transition-colors ${
                  isActive
                    ? 'text-umngotTeal underline underline-offset-4 decoration-2'
                    : 'text-pineInk hover:text-umngotTeal'
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          <Link
            href="/shillong-december-events-notes"
            className="bg-umngotTeal text-white text-sm font-semibold px-4 py-2 rounded-md hover:bg-umngotTealDark transition-colors"
          >
            Dec 12 &amp; 17 Guide
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-menu"
          className="md:hidden inline-flex items-center justify-center px-3 py-2 border border-stoneBorder rounded-md text-sm font-semibold text-pineInk bg-mistSurface hover:border-umngotTeal"
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </nav>

      {/* Mobile vertical menu */}
      {menuOpen && (
        <div
          id="mobile-nav-menu"
          className="md:hidden bg-cloudPaper border-t border-stoneBorder px-4 py-4 space-y-2"
        >
          {navLinks.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`block py-2.5 px-3 rounded-md text-base font-semibold ${
                  isActive
                    ? 'bg-umngotTint text-umngotTealDark'
                    : 'text-pineInk hover:bg-mistSurface'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/shillong-december-events-notes"
            onClick={() => setMenuOpen(false)}
            className="block w-full text-center mt-2 bg-umngotTeal text-white text-base font-semibold px-4 py-3 rounded-md hover:bg-umngotTealDark"
          >
            Read Dec 12 &amp; 17 Events Note
          </Link>
        </div>
      )}
    </header>
  );
}
