'use client';

import { useRef, useState } from 'react';

// Mono credit line for a sourced photograph or video. Every credit names
// the creator, links the Commons source page, names the licence, and says
// what was changed, as the CC licences require.
export function Credit({
  kind,
  creator,
  licence,
  href,
  note,
}: {
  kind: string;
  creator: string;
  licence: string;
  href: string;
  note?: string;
}) {
  return (
    <p className="font-mono text-[11px] leading-relaxed text-pineMuted">
      {kind}: {creator} via{' '}
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="underline underline-offset-2 hover:text-umngotTeal"
      >
        Wikimedia Commons
      </a>{' '}
      ({licence}).{note ? ` ${note}` : ''}
    </p>
  );
}

// Click-to-play video chapter. No autoplay, no sound, muted loop, preload
// metadata only so the file stays out of the critical loading path.
export function ChapterVideo({
  mp4,
  webm,
  label,
  credit,
  className,
  portrait = false,
  fill = false,
  showCaption = true,
}: {
  mp4: string;
  webm: string;
  label: string;
  credit: React.ReactNode;
  className?: string;
  portrait?: boolean;
  fill?: boolean;
  showCaption?: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(false);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().then(() => setPlaying(true)).catch(() => undefined);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <figure className={className}>
      <div
        className={`relative overflow-hidden bg-deepForest ${
          fill ? 'h-full' : portrait ? 'aspect-[9/16]' : 'aspect-video'
        }`}
      >
        <video
          ref={videoRef}
          className={fill ? 'absolute inset-0 h-full w-full object-cover' : 'block h-full w-full object-cover'}
          muted
          loop
          playsInline
          preload="metadata"
          onEnded={() => setPlaying(false)}
        >
          <source src={mp4} type="video/mp4" />
          <source src={webm} type="video/webm" />
        </video>
        {!playing ? (
          <button
            type="button"
            onClick={toggle}
            aria-label={`Play ${label}`}
            className="absolute inset-0 flex items-center justify-center bg-deepForest/25 transition-colors hover:bg-deepForest/35"
          >
            <span className="inline-flex items-center gap-2.5 bg-cloudPaper text-pineInk text-sm font-bold px-5 py-3 rounded-full">
              <svg width="12" height="14" viewBox="0 0 12 14" fill="none" aria-hidden="true">
                <path d="M1 1.5v11l10-5.5-10-5.5Z" fill="currentColor" />
              </svg>
              Play the film
            </span>
          </button>
        ) : (
          <button
            type="button"
            onClick={toggle}
            aria-label={`Pause ${label}`}
            className="absolute bottom-3 right-3 bg-cloudPaper/90 text-pineInk text-xs font-bold px-4 py-2 rounded-full"
          >
            Pause
          </button>
        )}
      </div>
      {showCaption && (
        <figcaption className="font-mono text-[11px] leading-relaxed text-pineMuted mt-2">
          Video: {credit}
        </figcaption>
      )}
    </figure>
  );
}

// Fixed chapter progress rail, visible only while scrolling the chapters.
// Dots are anchor links; the active chapter is filled in.
export function ChapterRail({
  chapters,
  active,
}: {
  chapters: { id: string; num: string; label: string }[];
  active: string;
}) {
  return (
    <div className="pointer-events-none absolute inset-y-0 right-4 hidden xl:block" aria-hidden="true">
      <div className="sticky top-1/2 -translate-y-1/2 pointer-events-auto flex flex-col items-center">
        <span className="absolute top-2 bottom-2 w-px bg-pineInk/15" aria-hidden="true" />
        {chapters.map((c) => (
          <a
            key={c.id}
            href={`#${c.id}`}
            tabIndex={-1}
            className="relative flex items-center gap-2 py-2 group"
            title={c.label}
          >
            <span
              className={`block h-2.5 w-2.5 rounded-full border transition-colors ${
                active === c.id
                  ? 'border-umngotTeal bg-umngotTeal'
                  : 'border-pineInk/40 bg-cloudPaper group-hover:border-umngotTeal'
              }`}
            />
            <span
              className={`font-mono text-[10px] tracking-wide uppercase transition-opacity ${
                active === c.id ? 'text-umngotTeal opacity-100' : 'text-pineMuted opacity-0 group-hover:opacity-100'
              }`}
            >
              {c.num}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
