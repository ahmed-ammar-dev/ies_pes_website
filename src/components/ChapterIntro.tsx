import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef } from 'react';
import { CHAPTER_INFO } from '../data/chapterData';
import { CountUp } from './reactbits/CountUp';
import { SplitText } from './reactbits/SplitText';
import { SpotlightCard } from './reactbits/SpotlightCard';
import './ChapterIntro.css';

gsap.registerPlugin(ScrollTrigger);

export function ChapterIntro() {
  const sectionRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const inner = innerRef.current;
    if (!section || !inner) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        inner.children,
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 76%',
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section id="chapter-intro" ref={sectionRef} className="chapter-intro">
      <div ref={innerRef} className="chapter-intro-inner">
        <span className="section-label">Welcome to our chapter world</span>
        <SplitText
          as="h2"
          text={CHAPTER_INFO.introTitle}
          className="chapter-intro-title"
        />
        <p className="chapter-intro-body">{CHAPTER_INFO.introBody}</p>

        <div className="chapter-stats-grid">
          <SpotlightCard
            className="chapter-stat-card"
            spotlightColor="rgba(200, 90, 23, 0.14)"
          >
            <div className="stat-val tabular">
              <CountUp to={120} suffix="+" />
            </div>
            <div className="stat-lbl">Active student members</div>
          </SpotlightCard>

          <SpotlightCard
            className="chapter-stat-card"
            spotlightColor="rgba(0, 90, 43, 0.14)"
          >
            <div className="stat-val tabular">
              <CountUp to={18} />
            </div>
            <div className="stat-lbl">Workshops and tech talks</div>
          </SpotlightCard>

          <SpotlightCard
            className="chapter-stat-card"
            spotlightColor="rgba(0, 78, 124, 0.14)"
          >
            <div className="stat-val tabular">
              <CountUp to={2} />
            </div>
            <div className="stat-lbl">IEEE technical societies</div>
          </SpotlightCard>

          <SpotlightCard
            className="chapter-stat-card"
            spotlightColor="rgba(184, 146, 37, 0.14)"
          >
            <div className="stat-val tabular">
              <CountUp to={8} prefix="R" />
            </div>
            <div className="stat-lbl">Tunisia Section impact</div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
