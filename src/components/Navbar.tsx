import { Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { scrollToTarget } from '../lib/scroll';
import { Magnet } from './reactbits/Magnet';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'Chapter', href: '#chapter-intro' },
  { label: 'Team', href: '#team' },
  { label: 'Events', href: '#events' },
  { label: "What's Next", href: '#upcoming' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Archive', href: '#archive' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [isLightBg, setIsLightBg] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateProgress = () => {
      if (!progressRef.current) return;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      progressRef.current.style.transform = `scaleX(${ratio})`;

      const eventsEl = document.getElementById('events');
      if (eventsEl) {
        const rect = eventsEl.getBoundingClientRect();
        // Events section is light in its first ~55% before the dark portal transition
        const inLightZone = rect.top <= 48 && rect.top + rect.height * 0.55 >= 48;
        setIsLightBg(inLightZone);
      }
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  const handleNav = (href: string) => {
    setOpen(false);
    scrollToTarget(href);
  };

  const handleJoin = () => {
    handleNav('#footer-contact');
    window.dispatchEvent(new CustomEvent('sbjc:join-intent'));
  };

  return (
    <header className="sbjc-nav-wrap">
      <div className="sbjc-scroll-track" aria-hidden="true">
        <div ref={progressRef} className="sbjc-scroll-fill" />
      </div>
      <div className="sbjc-nav-inner">
        <a
          href="#hero"
          className="sbjc-brand"
          onClick={(e) => {
            e.preventDefault();
            handleNav('#hero');
          }}
        >
          <img
            src={isLightBg ? '/images/sbjc-logo-color.webp' : '/images/sbjc-logo.webp'}
            alt="IEEE IES & PES ENET'Com Student Branch Joint Chapter"
            style={{ height: '34px', width: 'auto', display: 'block' }}
          />
        </a>

        <nav className="sbjc-pill-nav liquid-glass" aria-label="Main navigation">
          {NAV_LINKS.map((item) => (
            <button
              key={item.href}
              type="button"
              className="sbjc-pill-link"
              onClick={() => handleNav(item.href)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="sbjc-nav-actions">
          <Magnet strength={0.22}>
            <button
              type="button"
              className="sbjc-cta-btn"
              onClick={handleJoin}
            >
              Join chapter
            </button>
          </Magnet>

          <button
            type="button"
            className="sbjc-burger liquid-glass"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="sbjc-mobile-menu liquid-glass">
          {NAV_LINKS.map((item) => (
            <button
              key={item.href}
              type="button"
              className="sbjc-mobile-link"
              onClick={() => handleNav(item.href)}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            className="sbjc-cta-btn sbjc-mobile-cta"
            onClick={handleJoin}
          >
            Join chapter
          </button>
        </div>
      )}
    </header>
  );
}
