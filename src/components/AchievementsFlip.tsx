import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { ACHIEVEMENTS, ACHIEVEMENTS_COVER_IMAGE } from '../data/chapterData';
import { SplitText } from './reactbits/SplitText';
import { SpotlightCard } from './reactbits/SpotlightCard';
import { sized } from '../lib/img';
import './AchievementsFlip.css';

gsap.registerPlugin(ScrollTrigger);

interface AchievementsFlipProps {
  reducedMotion: boolean;
}

// 4 horizontal slices of one unified panoramic banner (400% width, 100% height)
const SLICE_POSITIONS = ['0% 50%', '33.3333% 50%', '66.6667% 50%', '100% 50%'];
const SPLIT_X = [-30, -10, 10, 30];

export function AchievementsFlip({ reducedMotion }: AchievementsFlipProps) {
  const trackRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const unifiedRef = useRef<HTMLDivElement>(null);
  const quadRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    if (reducedMotion) {
      if (headerRef.current) {
        headerRef.current.style.opacity = '1';
      }
      quadRefs.current.forEach((card, i) => {
        if (card) {
          card.style.transform = `translateX(${SPLIT_X[i]}px) rotateY(180deg)`;
        }
      });
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: track,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
        },
      });

      if (headerRef.current) {
        tl.fromTo(
          headerRef.current,
          { opacity: 0, y: -12 },
          {
            opacity: 1,
            y: 0,
            ease: 'power2.out',
            duration: 0.28,
          },
          0.46
        );
      }

      if (gridRef.current) {
        const startY = window.innerWidth > 820 ? -74 : 0;
        tl.fromTo(
          gridRef.current,
          { y: startY },
          {
            y: 0,
            ease: 'power2.inOut',
            duration: 0.3,
          },
          0.46
        );
      }

      if (unifiedRef.current) {
        tl.to(
          unifiedRef.current,
          {
            opacity: 0,
            duration: 0.04,
            ease: 'none',
          },
          0.14
        );
      }

      quadRefs.current.forEach((card, i) => {
        if (!card) return;
        const frontFace = card.querySelector('.ach-front') as HTMLElement | null;

        // 1) Hold unified banner from 0 -> 0.16, then split horizontally
        tl.to(
          card,
          {
            x: SPLIT_X[i],
            ease: 'power2.out',
            duration: 0.34,
          },
          0.16
        );

        if (frontFace) {
          tl.to(
            frontFace,
            {
              borderRadius: '14px',
              ease: 'power2.out',
              duration: 0.3,
            },
            0.18
          );
        }

        // 2) Staggered 3D flip completing cleanly at 0.99
        tl.to(
          card,
          {
            rotationY: 180,
            ease: 'power3.inOut',
            duration: 0.32,
          },
          0.46 + i * 0.07
        );
      });
    }, track);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section id="achievements" ref={trackRef} className="ach-track">
      <div className="ach-stage">
        <div className="ach-inner">
          <div ref={headerRef} className="ach-header">
            <span className="section-label section-label-light">
              Milestones and recognition
            </span>
            <SplitText as="h2" text="Our Last Achievements" className="ach-title" />
            <p className="ach-sub">
              Our four latest honors across IEEE IES &amp; PES.
            </p>
          </div>

          <div ref={gridRef} className="ach-row-grid">
            {!reducedMotion && (
              <div
                ref={unifiedRef}
                className="ach-unified-banner"
                style={{ backgroundImage: `url("${ACHIEVEMENTS_COVER_IMAGE}")` }}
                aria-hidden="true"
              />
            )}
            {ACHIEVEMENTS.map((item, i) => (
              <div
                key={item.id}
                ref={(el) => {
                  quadRefs.current[i] = el;
                }}
                className="ach-flip-card"
              >
                <div
                  className={`ach-face ach-front ${
                    i === 0 ? 'is-first' : i === 3 ? 'is-last' : ''
                  }`}
                  style={{
                    backgroundImage: `url("${ACHIEVEMENTS_COVER_IMAGE}")`,
                    backgroundSize: '400% 100%',
                    backgroundPosition: SLICE_POSITIONS[i],
                  }}
                />

                <SpotlightCard
                  className="ach-face ach-back"
                  spotlightColor={`${item.accent}38`}
                  style={{ '--ach-accent': item.accent } as React.CSSProperties}
                >
                  {item.image && (
                    <div
                      className="ach-back-bg"
                      style={{ backgroundImage: `url("${encodeURI(sized(item.image, 960))}")` }}
                      aria-hidden="true"
                    />
                  )}
                  <div className="ach-back-top">
                    <span className="ach-year">{item.year}</span>
                    <Award size={20} color={item.accent} strokeWidth={1.6} />
                  </div>
                  <div className="ach-back-content">
                    <div className="ach-award">{item.award}</div>
                    <h3 className="ach-card-title">{item.title}</h3>
                    <p className="ach-card-desc">{item.description}</p>
                  </div>
                </SpotlightCard>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
