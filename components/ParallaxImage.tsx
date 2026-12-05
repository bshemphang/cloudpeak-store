'use client';

import { useEffect, useRef } from 'react';

// Subtle scroll parallax for full-bleed chapter photographs. Transform only,
// so there is no layout shift. Disabled on small screens and under
// prefers-reduced-motion, where the image renders static.
export default function ParallaxImage({
  src,
  alt,
  className,
  imgClassName,
  speed = 0.07,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  speed?: number;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(max-width: 767px)').matches) return;
    let raf = 0;
    const update = () => {
      const el = wrapRef.current;
      const img = imgRef.current;
      if (!el || !img) return;
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      const progress = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
      img.style.transform = `translateY(${(progress * speed * 100).toFixed(2)}%) scale(1.08)`;
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [speed]);

  return (
    <div ref={wrapRef} className={className}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading="lazy"
        className={imgClassName}
      />
    </div>
  );
}
