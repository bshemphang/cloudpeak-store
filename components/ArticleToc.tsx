'use client';

import { useEffect, useState } from 'react';

const ITEMS = [
  { id: 'fast-plan', label: 'Fast plan' },
  { id: 'venues', label: 'Quick venue summary' },
  { id: 'ward-lake', label: '1. Winter Tales at Ward’s Lake' },
  { id: 'dec-12', label: '2. Dec 12: Polo and LARITI' },
  { id: 'bhoirymbong', label: '3. Madan Kurkalang, Bhoirymbong' },
  { id: 'checklist', label: '4. Practical checklist' },
  { id: 'sources', label: 'Sources' },
  { id: 'corrections', label: 'Corrections and field log' },
];

export default function ArticleToc() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('fast-plan');

  useEffect(() => {
    setOpen(window.matchMedia('(min-width: 1024px)').matches);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: '-15% 0px -70% 0px' }
    );
    ITEMS.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <nav aria-label="On this page" className="bg-mistSurface border border-stoneBorder rounded-lg p-5">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="w-full flex items-center justify-between text-left"
      >
        <span className="eyebrow text-umngotTeal">On this page</span>
        <svg
          width="10"
          height="6"
          viewBox="0 0 10 6"
          fill="none"
          aria-hidden="true"
          className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
        >
          <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>
      {open && (
        <ul className="mt-4 space-y-2.5">
          {ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`block text-sm font-semibold leading-snug transition-colors ${
                  active === item.id ? 'text-umngotTeal' : 'text-pineMuted hover:text-umngotTealDark'
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
