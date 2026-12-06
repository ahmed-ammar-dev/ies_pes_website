import { useEffect, useState } from 'react';
import { AchievementsFlip } from './components/AchievementsFlip';
import { AmbientParticles } from './components/AmbientParticles';
import { EnergyIndustryBackdrop } from './components/EnergyIndustryBackdrop';
import { EventsAndUpcoming } from './components/EventsAndUpcoming';
import { FooterShipcraft } from './components/FooterShipcraft';
import { Hero3D } from './components/Hero3D';
import { Navbar } from './components/Navbar';
import { PhotoArchiveSphere } from './components/PhotoArchiveSphere';
import { Preloader } from './components/Preloader';
import { TeamFallingCards } from './components/TeamFallingCards';
import { startScrollEngine } from './lib/scroll';

function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

export default function App() {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    return startScrollEngine(reducedMotion);
  }, [reducedMotion]);

  return (
    <>
      <Preloader />
      <EnergyIndustryBackdrop reducedMotion={reducedMotion} />
      <AmbientParticles reducedMotion={reducedMotion} />
      <Navbar />
      <main>
        <Hero3D reducedMotion={reducedMotion} />
        <TeamFallingCards reducedMotion={reducedMotion} />
        <EventsAndUpcoming reducedMotion={reducedMotion} />
        <AchievementsFlip reducedMotion={reducedMotion} />
        <PhotoArchiveSphere reducedMotion={reducedMotion} />
      </main>
      <FooterShipcraft />
    </>
  );
}
