'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import { gsap, ScrollTrigger, prefersReducedMotion, drawThread } from '../lib/motion';

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

// Smooth scroll synced to GSAP. Touch stays native, reduced motion gets
// plain browser scrolling, and hash links keep working either way.
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    window.__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const onAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest('a');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href) return;
      const hash = href.startsWith('#')
        ? href
        : href.startsWith('/#') && window.location.pathname === '/'
          ? href.slice(1)
          : null;
      if (!hash || hash === '#') return;
      const target = document.querySelector(hash);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target as HTMLElement, { offset: -84 });
      history.pushState(null, '', hash);
    };
    document.addEventListener('click', onAnchorClick);

    return () => {
      document.removeEventListener('click', onAnchorClick);
      gsap.ticker.remove(raf);
      lenis.destroy();
      window.__lenis = undefined;
    };
  }, []);

  useEffect(() => {
    // New page starts at the top, hash links land on their section.
    // Without this Lenis keeps the old scroll position and About
    // opens near the footer.
    const hash = window.location.hash;
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        const jump = () => {
          const el = document.querySelector(hash);
          if (!el) return;
          if (window.__lenis) window.__lenis.scrollTo(el as HTMLElement, { offset: -84, immediate: true });
          else (el as HTMLElement).scrollIntoView();
        };
        requestAnimationFrame(jump);
        // Images and pinned sections settle after first paint and
        // shift the target, so land again once layout is stable.
        setTimeout(jump, 700);
        setTimeout(jump, 1600);
      }
    } else if (window.__lenis) {
      window.__lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
    ScrollTrigger.refresh();

    // Shared reveal language. Elements stay visible without JS or under
    // reduced motion; initial states are set here, never in CSS.
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-reveal="rise"]').forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 1.05,
          ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 92%', once: true },
        });
      });
      gsap.utils.toArray<HTMLElement>('[data-reveal="mask"]').forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(0% 0% 100% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top 100%', end: 'top 30%', scrub: 0.4 },
          },
        );
        const img = el.querySelector('img');
        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.1 },
            {
              scale: 1,
              ease: 'none',
              scrollTrigger: { trigger: el, start: 'top 100%', end: 'top 30%', scrub: 0.4 },
            },
          );
        }
      });
      gsap.utils.toArray<SVGPathElement>('[data-thread]').forEach((el) => {
        drawThread(el, el.closest('section') || el, 'top 85%', 'top 25%');
      });
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
        const amount = Number(el.dataset.parallax || 8);
        gsap.fromTo(
          el,
          { yPercent: -amount / 2 },
          {
            yPercent: amount / 2,
            ease: 'none',
            scrollTrigger: {
              trigger: el.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        );
      });
    });
    return () => ctx.revert();
  }, [pathname]);

  return <>{children}</>;
}
