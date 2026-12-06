import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

let lenisInstance: Lenis | null = null;

export function scrollToTarget(selector: string) {
  const el = document.querySelector(selector);
  if (!el) return;
  if (lenisInstance) {
    lenisInstance.scrollTo(el as HTMLElement, { duration: 1.35 });
  } else {
    el.scrollIntoView({ behavior: 'smooth' });
  }
}

export function startScrollEngine(reducedMotion: boolean): () => void {
  if (reducedMotion) {
    ScrollTrigger.refresh();
    return () => {};
  }

  const lenis = new Lenis({
    lerp: 0.08,
    wheelMultiplier: 0.95,
    smoothWheel: true,
  });
  lenisInstance = lenis;

  lenis.on('scroll', ScrollTrigger.update);

  const onTick = (time: number) => {
    lenis.raf(time * 1000);
  };

  gsap.ticker.add(onTick);
  gsap.ticker.lagSmoothing(0);

  return () => {
    gsap.ticker.remove(onTick);
    lenis.destroy();
    lenisInstance = null;
  };
}
