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
