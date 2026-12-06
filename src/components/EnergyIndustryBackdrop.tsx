import { useEffect, useRef, useState } from 'react';
import './EnergyIndustryBackdrop.css';

interface EnergyIndustryBackdropProps {
  reducedMotion: boolean;
}

export function EnergyIndustryBackdrop({
  reducedMotion,
}: EnergyIndustryBackdropProps) {
  const layerRef = useRef<HTMLDivElement>(null);
  const [isLightSection, setIsLightSection] = useState(false);
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      const sy = window.scrollY;
      const vh = window.innerHeight;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
      const scrollRatio = sy / maxScroll;

      // Hide during the entire first scene (#hero)
      const heroEl = document.getElementById('hero');
      if (heroEl) {
        const heroRect = heroEl.getBoundingClientRect();
        setPastHero(heroRect.bottom <= vh * 0.25);
      } else {
        setPastHero(scrollRatio > 0.2);
      }

      // Detect light #events phase vs dark phases
      const mid = vh * 0.48;
      const eventsEl = document.getElementById('events');
      const upcomingEl = document.getElementById('upcoming');
      let light = false;
      if (eventsEl) {
        const evRect = eventsEl.getBoundingClientRect();
        const upTop = upcomingEl ? upcomingEl.getBoundingClientRect().top : Infinity;
        if (evRect.top <= mid && evRect.bottom >= mid && upTop > mid) {
          light = true;
        }
      }
      setIsLightSection(light);

      if (layerRef.current && !reducedMotion) {
        layerRef.current.style.setProperty(
          '--pattern-shift',
          `${(-(sy * 0.08) % 420).toFixed(1)}px`
        );
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [reducedMotion]);

  return (
    <div
      ref={layerRef}
      className={`ei-backdrop ${pastHero ? 'is-visible' : ''} ${
        isLightSection ? 'is-light' : ''
      }`}
      aria-hidden="true"
    >
      {/* Light section canvas behind pattern */}
      <div className="ei-light-canvas" />

      {/* Isometric pattern from user's attached image */}
      <div className="ei-iso-pattern" />
    </div>
  );
}
