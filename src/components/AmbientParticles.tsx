import { useEffect, useRef } from 'react';
import { sectionBox, watchSections } from '../lib/perf';

interface AmbientParticlesProps {
  reducedMotion: boolean;
}

type RGB = [number, number, number];

interface ThemePalette {
  a: RGB;
  b: RGB;
  alphaScale: number;
}

const SECTION_PALETTES: Record<string, ThemePalette> = {
  hero: { a: [245, 185, 113], b: [220, 232, 224], alphaScale: 0.72 },
  team: { a: [232, 119, 34], b: [52, 211, 153], alphaScale: 0.78 },
  events: { a: [8, 72, 45], b: [200, 90, 23], alphaScale: 0.55 },
  upcoming: { a: [245, 185, 113], b: [232, 119, 34], alphaScale: 0.8 },
  achievements: { a: [16, 185, 129], b: [212, 175, 55], alphaScale: 0.78 },
  archive: { a: [94, 234, 212], b: [34, 197, 94], alphaScale: 0.75 },
  footer: { a: [0, 168, 84], b: [232, 119, 34], alphaScale: 0.82 },
};

const SECTION_ORDER = [
  'footer',
  'archive',
  'achievements',
  'upcoming',
  'events',
  'team',
  'hero',
] as const;

function lerpVal(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function AmbientParticles({ reducedMotion }: AmbientParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const count = 56;
    const motes = Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.9 + Math.random() * 1.9,
      vx: (Math.random() - 0.5) * 0.00024,
      vy: -0.00014 - Math.random() * 0.00026,
      alpha: 0.28 + Math.random() * 0.55,
      useB: Math.random() > 0.5,
      depth: 0.5 + Math.random() * 0.9,
    }));

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    let currentA: RGB = [...SECTION_PALETTES.hero.a];
    let currentB: RGB = [...SECTION_PALETTES.hero.b];
    let currentAlpha = SECTION_PALETTES.hero.alphaScale;
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;
    let rafId = 0;

    const unwatchSections = watchSections();

    const getActivePalette = (): ThemePalette => {
      const mid = window.scrollY + window.innerHeight * 0.48;
      for (const id of SECTION_ORDER) {
        const box = sectionBox(id);
        if (!box) continue;
        if (box.top <= mid) {
          return SECTION_PALETTES[id];
        }
      }
      return SECTION_PALETTES.hero;
    };

    const tick = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      const sy = window.scrollY;
      const deltaY = sy - lastScrollY;
      lastScrollY = sy;
      scrollVelocity += (deltaY - scrollVelocity) * 0.22;

      const target = getActivePalette();
      for (let c = 0; c < 3; c++) {
        currentA[c] = lerpVal(currentA[c], target.a[c], 0.06);
        currentB[c] = lerpVal(currentB[c], target.b[c], 0.06);
      }
      currentAlpha = lerpVal(currentAlpha, target.alphaScale, 0.06);

      ctx.clearRect(0, 0, vw, vh);

      const scrollNudge = reducedMotion ? 0 : (scrollVelocity / Math.max(400, vh)) * 0.35;

      for (const m of motes) {
        if (!reducedMotion) {
          m.x += m.vx;
          m.y += m.vy - scrollNudge * m.depth;
          if (m.x < -0.02) m.x = 1.02;
          if (m.x > 1.02) m.x = -0.02;
          if (m.y < -0.02) m.y = 1.02;
          if (m.y > 1.02) m.y = -0.02;
        }

        const rgb = m.useB ? currentB : currentA;
        const a = m.alpha * currentAlpha;
        ctx.beginPath();
        ctx.arc(m.x * vw, m.y * vh, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${Math.round(rgb[0])}, ${Math.round(rgb[1])}, ${Math.round(rgb[2])}, ${a.toFixed(3)})`;
        ctx.fill();
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      unwatchSections();
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 1,
      }}
    />
  );
}
