import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useState } from 'react';
import './Preloader.css';

gsap.registerPlugin(ScrollTrigger);

export function Preloader() {
  const [showBar, setShowBar] = useState(false);
  const [fading, setFading] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';

    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      ScrollTrigger.refresh();
      setFading(true);
      document.documentElement.style.overflow = prevOverflow;
      window.setTimeout(() => setDone(true), 450);
    };

    const barTimer = window.setTimeout(() => setShowBar(true), 4000);
    const minDelay = new Promise<void>((resolve) => window.setTimeout(resolve, 4600));
    const pageLoad = new Promise<void>((resolve) => {
      if (document.readyState === 'complete') {
        resolve();
      } else {
        window.addEventListener('load', () => resolve(), { once: true });
      }
    });
    const heroReady = new Promise<void>((resolve) => {
      window.addEventListener('sbjc:hero-ready', () => resolve(), { once: true });
    });

    const maxWait = window.setTimeout(finish, 12000);
    Promise.all([minDelay, pageLoad, heroReady]).then(() => {
      window.clearTimeout(maxWait);
      requestAnimationFrame(finish);
    });

    return () => {
      window.clearTimeout(barTimer);
      window.clearTimeout(maxWait);
      document.documentElement.style.overflow = prevOverflow;
    };
  }, []);

  if (done) return null;

  return (
    <div
      className={`sbjc-preloader ${fading ? 'is-fading' : ''}`}
      role="status"
      aria-label="Loading IEEE IES PES ENET'Com SBJC"
    >
      <div className="sbjc-preloader-inner">
        <div className="sbjc-preloader-logo-wrap">
          <img
            src="/images/sbjc-logo.webp"
            alt="IEEE IES & PES ENET'Com Student Branch Joint Chapter"
            className="sbjc-preloader-logo"
          />
        </div>
        {showBar && (
          <div className="sbjc-preloader-bar" aria-hidden="true">
            <span className="sbjc-preloader-fill" />
          </div>
        )}
      </div>
    </div>
  );
}
