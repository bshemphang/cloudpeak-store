import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export { gsap, ScrollTrigger };

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// One motion language for the whole publication. Slow, eased, editorial.
export const EASE = {
  expo: 'expo.out',
  power: 'power3.out',
  inOut: 'power3.inOut',
} as const;

export const DUR = {
  micro: 0.35,
  reveal: 0.9,
  panel: 0.75,
  image: 1.2,
} as const;

// Draw an SVG path with scroll. Uses the real measured length, because
// normalized pathLength dash values do not scrub reliably across browsers.
export function drawThread(
  path: SVGPathElement,
  trigger: Element,
  start: string,
  end: string,
) {
  const len = path.getTotalLength();
  path.style.strokeDasharray = String(len);
  path.style.strokeDashoffset = String(len);
  return gsap.to(path, {
    strokeDashoffset: 0,
    ease: 'none',
    scrollTrigger: { trigger, start, end, scrub: 0.4 },
  });
}
