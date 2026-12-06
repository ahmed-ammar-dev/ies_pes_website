import { useEffect, useRef, useState } from 'react';
import { sectionBox, setStyle, watchSections } from '../lib/perf';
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

    const unwatchSections = watchSections();

    const update = () => {
      const sy = window.scrollY;
      const vh = window.innerHeight;

      const hero = sectionBox('hero');
      if (hero) {
        setPastHero(hero.bottom - sy <= vh * 0.25);
      } else {
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
        setPastHero(sy / maxScroll > 0.2);
      }

      const mid = sy + vh * 0.48;
      const events = sectionBox('events');
      const upcoming = sectionBox('upcoming');
      let light = false;
      if (events) {
        const upTop = upcoming ? upcoming.top : Infinity;
        if (events.top <= mid && events.bottom >= mid && upTop > mid) {
          light = true;
        }
      }
      setIsLightSection(light);

      if (layerRef.current && !reducedMotion) {
        setStyle(
          layerRef.current,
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
      unwatchSections();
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
