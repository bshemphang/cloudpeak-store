'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const INDEX: { title: string; kind: string; href: string; blurb: string }[] = [
  { title: 'December Events Notes', kind: 'Field note', href: '/shillong-december-events-notes', blurb: 'Winter Tales Dec 17 to 19, Dec 12 Polo and LARITI, night returns.' },
  { title: 'Shillong', kind: 'Destination', href: '/destinations/shillong', blurb: 'The base for the hub: markets, shared cabs, Sunday closures.' },
  { title: 'Sohra', kind: 'Destination', href: '/destinations/sohra', blurb: 'Waterfalls and root-bridge country, thin falls in winter, dry trails.' },
  { title: 'Dawki', kind: 'Destination', href: '/destinations/dawki', blurb: 'Umngot river, clearest Nov to Feb, best light 10:30 AM to 1:30 PM.' },
  { title: 'Nongriat', kind: 'Destination', href: '/destinations/nongriat', blurb: 'Double Decker Living Root Bridge, valley walk and steep return climb.' },
  { title: 'Laitlum', kind: 'Destination', href: '/destinations/laitlum', blurb: 'Canyon ridge, pending a first field check.' },
  { title: 'Field Log', kind: 'Section', href: '/#field-log', blurb: 'What has changed on the ground: checks, updates, corrections.' },
  { title: 'The journey in six chapters', kind: 'Section', href: '/#chapters', blurb: 'Land, water, forest, trail, city, waterfalls, with their photographs and films.' },
  { title: 'Image credits', kind: 'Page', href: '/image-credits', blurb: 'Every photograph and video on Cloudpeak, with creator and licence.' },
  { title: 'Plan your trip', kind: 'Section', href: '/#plan', blurb: 'One road down the hills, four elevations, and the sunset widget.' },
  { title: 'All notes', kind: 'Section', href: '/#the-notes', blurb: 'Live notes and the coming roadmap.' },
  { title: 'About x3npai', kind: 'Page', href: '/about', blurb: 'Private identity, public evidence, and how a place gets checked.' },
  { title: 'Editorial policy', kind: 'Page', href: '/editorial-policy', blurb: 'Field-check statuses, sources, corrections, affiliate disclosure.' },
];

export default function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (open) {
      setQuery('');
      inputRef.current?.focus();
      const onKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', onKey);
      return () => window.removeEventListener('keydown', onKey);
    }
  }, [open, onClose]);

  if (!open) return null;

  const q = query.trim().toLowerCase();
  const results = q
    ? INDEX.filter((item) => `${item.title} ${item.kind} ${item.blurb}`.toLowerCase().includes(q))
    : INDEX;

  const goFirst = () => {
    if (results[0]) {
      onClose();
      router.push(results[0].href);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-cloudPaper text-pineInk flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label="Search Cloudpeak"
    >
      <div className="flex items-center justify-between px-4 sm:px-6 h-[72px] border-b border-stoneBorder shrink-0">
        <span className="font-display text-xl font-semibold">Search</span>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center justify-center px-4 py-2 border border-stoneBorder rounded-full text-sm font-semibold bg-mistSurface"
        >
          Close
        </button>
      </div>
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
          <label htmlFor="cloudpeak-search" className="eyebrow text-umngotTeal block mb-3">
            Search notes, destinations, and pages
          </label>
          <input
            id="cloudpeak-search"
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') goFirst();
            }}
            placeholder="Try Dawki, Sunday, cash, or Winter Tales"
            className="w-full bg-mistSurface border border-stoneBorder rounded-lg px-5 py-4 text-lg text-pineInk placeholder:text-pineMuted/70 focus:outline-none focus:border-umngotTeal"
          />
          {results.length === 0 ? (
            <p className="text-base text-pineMuted leading-relaxed mt-8">
              Nothing on Cloudpeak matches that yet. Try a destination name, or browse the notes on the homepage.
            </p>
          ) : (
            <ul className="mt-6 divide-y divide-stoneBorder">
              {results.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className="block py-4 group"
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="font-display text-xl font-semibold text-pineInk group-hover:text-umngotTeal transition-colors">
                        {item.title}
                      </span>
                      <span className="font-mono text-[11px] font-semibold tracking-wide uppercase text-sohraAmber">
                        {item.kind}
                      </span>
                    </span>
                    <span className="block text-base text-pineMuted leading-relaxed mt-1">{item.blurb}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
