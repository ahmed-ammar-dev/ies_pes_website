import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { TEAM_MEMBERS } from '../data/chapterData';
import './TeamFallingCards.css';

gsap.registerPlugin(ScrollTrigger);

interface TeamFallingCardsProps {
  reducedMotion: boolean;
}

// 5 well-spaced orbital slots around the center card (all z >= 0 so browser 3D hit-testing never clips clicks)
const SATELLITE_SLOTS = [
  { x: -185, y: -160, z: 12, scale: 0.38, rx: 10, ry: 16 },
  { x: 175, y: -150, z: 8, scale: 0.36, rx: 12, ry: -18 },
  { x: 225, y: 15, z: 22, scale: 0.42, rx: -4, ry: -20 },
  { x: 155, y: 170, z: 14, scale: 0.38, rx: -10, ry: -14 },
  { x: -195, y: 145, z: 18, scale: 0.4, rx: -8, ry: 18 },
];

export function TeamFallingCards({ reducedMotion }: TeamFallingCardsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const arenaRef = useRef<HTMLDivElement>(null);
  const leftCopyRef = useRef<HTMLDivElement>(null);

  // slotOrder[0] = member index in center; slotOrder[1..5] = member indices in satellite slots 0..4
  const [slotOrder, setSlotOrder] = useState<number[]>(() =>
    TEAM_MEMBERS.map((_, i) => i)
  );
  const [showOfficerInfo, setShowOfficerInfo] = useState(false);

  const centerIdx = slotOrder[0];

  useEffect(() => {
    const section = sectionRef.current;
    const arena = arenaRef.current;
    if (!section || !arena || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        arena,
        { y: -70, opacity: 0, scale: 0.92 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.95,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 74%',
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  useEffect(() => {
    if (!leftCopyRef.current || reducedMotion) return;
    gsap.fromTo(
      leftCopyRef.current,
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: 0.38, ease: 'power3.out' }
    );
  }, [centerIdx, showOfficerInfo, reducedMotion]);

  const handleCardClick = (memberIdx: number) => {
    const clickedSlot = slotOrder.indexOf(memberIdx);
    if (clickedSlot > 0) {
      // Smooth 1-to-1 swap between clicked satellite and center card
      setSlotOrder((prev) => {
        const next = [...prev];
        const temp = next[0];
        next[0] = next[clickedSlot];
        next[clickedSlot] = temp;
        return next;
      });
    }
    setShowOfficerInfo(true);
  };

  const activeOfficer = TEAM_MEMBERS[centerIdx];

  return (
    <section id="team" ref={sectionRef} className="team-orbit-track">
      <div className="team-orbit-section">
        <div className="team-orbit-grid">
        {/* Left Column: Intro by default, Officer Name & Description on card click */}
        <div className="team-left-col">
          <div ref={leftCopyRef} className="team-left-content">
            {!showOfficerInfo ? (
              <>
                <span className="team-kicker">Executive board · 2025–2026</span>
                <h2 className="team-heading">
                  Meet the Chapter Team driving ENET&apos;Com SBJC.
                </h2>
                <p className="team-copy">
                  Six student officers leading technical workshops, industry
                  partnerships, and IEEE IES &amp; PES initiatives across our
                  campus. Click the center card or any orbiting officer to
                  inspect their role.
                </p>
                <button
                  type="button"
                  className="team-action-btn"
                  onClick={() => setShowOfficerInfo(true)}
                >
                  Inspect lead officer
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  className="team-back-link"
                  onClick={() => setShowOfficerInfo(false)}
                >
                  <ArrowLeft size={14} strokeWidth={1.6} />
                  <span>Back to chapter team</span>
                </button>
                <span className="team-kicker" style={{ color: activeOfficer.accent }}>
                  IEEE {activeOfficer.society} · {activeOfficer.role}
                </span>
                <h2 className="team-heading">{activeOfficer.name}</h2>
                <p className="team-copy">{activeOfficer.bio}</p>
                <div className="team-hint-row">
                  <span>Click any orbiting card to swap it into focus</span>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Right Column: 6-Card 3D Floating Orbital Stage */}
        <div className="team-right-stage">
          <div ref={arenaRef} className="team-orbit-arena">
            <span className="orb-mote mote-1" aria-hidden="true" />
            <span className="orb-mote mote-2" aria-hidden="true" />
            <span className="orb-mote mote-3" aria-hidden="true" />

            {TEAM_MEMBERS.map((member, memberIdx) => {
              const slotPos = slotOrder.indexOf(memberIdx);
              const isCenter = slotPos === 0;
              const slot = isCenter ? null : SATELLITE_SLOTS[slotPos - 1];

              const transform = isCenter
                ? 'translate3d(-50%, -50%, 60px) rotateY(-10deg) rotateX(6deg) scale(1)'
                : `translate3d(calc(-50% + ${slot!.x}px), calc(-50% + ${slot!.y}px), ${slot!.z}px) rotateY(${slot!.ry}deg) rotateX(${slot!.rx}deg) scale(${slot!.scale})`;

              return (
                <button
                  key={member.id}
                  type="button"
                  onClick={() => handleCardClick(memberIdx)}
                  className={`orb-team-card ${isCenter ? 'is-center' : 'is-satellite'}`}
                  style={
                    {
                      transform,
                      '--card-accent': member.accent,
                      '--float-delay': `${memberIdx * -0.9}s`,
                    } as React.CSSProperties
                  }
                  aria-label={`${member.name} — ${member.role}`}
                >
                  <div className="orb-card-float">
                    <span className="orb-card-backplate" aria-hidden="true" />
                    <div className="orb-card-face">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="orb-card-img"
                      />
                      <div className="orb-card-sheen" aria-hidden="true" />
                      <div className="orb-card-meta">
                        <span className="orb-card-society">{member.society}</span>
                        {isCenter && (
                          <div className="orb-card-caption">
                            <strong>{member.name}</strong>
                            <span>{member.role}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
