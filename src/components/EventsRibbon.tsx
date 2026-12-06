import { Calendar, MapPin, Play, Users, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { MANDATE_EVENTS, type MandateEvent } from '../data/chapterData';
import './EventsRibbon.css';

interface EventsRibbonProps {
  reducedMotion: boolean;
}

// Duplicate the 5 mandate events into 10 slots so the cylinder carousel loops seamlessly
const CAROUSEL_EVENTS: MandateEvent[] = [...MANDATE_EVENTS, ...MANDATE_EVENTS];

function roundedQuadPath(w: number, hL: number, hR: number, r: number): string {
  const boxH = Math.max(hL, hR);
  const yTL = (boxH - hL) / 2;
  const yBL = (boxH + hL) / 2;
  const yTR = (boxH - hR) / 2;
  const yBR = (boxH + hR) / 2;
  const t = Math.min(0.45, r / Math.max(1, w));

  const topStartX = r;
  const topStartY = yTL + (yTR - yTL) * t;
  const topEndX = w - r;
  const topEndY = yTR - (yTR - yTL) * t;

  const botStartX = w - r;
  const botStartY = yBR - (yBR - yBL) * t;
  const botEndX = r;
  const botEndY = yBL + (yBR - yBL) * t;

  return `path("M ${topStartX.toFixed(1)} ${topStartY.toFixed(1)} L ${topEndX.toFixed(1)} ${topEndY.toFixed(1)} Q ${w.toFixed(1)} ${yTR.toFixed(1)} ${w.toFixed(1)} ${(yTR + r).toFixed(1)} L ${w.toFixed(1)} ${(yBR - r).toFixed(1)} Q ${w.toFixed(1)} ${yBR.toFixed(1)} ${botStartX.toFixed(1)} ${botStartY.toFixed(1)} L ${botEndX.toFixed(1)} ${botEndY.toFixed(1)} Q 0 ${yBL.toFixed(1)} 0 ${(yBL - r).toFixed(1)} L 0 ${(yTL + r).toFixed(1)} Q 0 ${yTL.toFixed(1)} ${topStartX.toFixed(1)} ${topStartY.toFixed(1)} Z")`;
}

export function EventsRibbon({ reducedMotion }: EventsRibbonProps) {
  const trackRef = useRef<HTMLElement>(null);
  const beltRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<MandateEvent | null>(null);
  const [activePhoto, setActivePhoto] = useState(0);

  useEffect(() => {
    const belt = beltRef.current;
    if (!belt) return;

    let off = 0;
    let vel = 0;
    let dragging = false;
    let lastX = 0;
    let lastTime = performance.now();
    let dragDist = 0;
    let lastScrollY = window.scrollY;

    const onPointerDown = (e: PointerEvent) => {
      if (selectedEvent) return;
      dragging = true;
      dragDist = 0;
      vel = 0;
      lastX = e.clientX;
      lastTime = performance.now();
      belt.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const now = performance.now();
      const dt = Math.max(8, now - lastTime);
      const dx = e.clientX - lastX;
      dragDist += Math.abs(dx);
      off += dx;
      vel = (dx / dt) * 1000 * 0.8 + vel * 0.2;
      lastX = e.clientX;
      lastTime = now;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      try {
        belt.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    };

    belt.addEventListener('pointerdown', onPointerDown);
    belt.addEventListener('pointermove', onPointerMove);
    belt.addEventListener('pointerup', onPointerUp);
    belt.addEventListener('pointercancel', onPointerUp);

    let rafId = 0;
    let prev = performance.now();
    const mod = (n: number, m: number) => ((n % m) + m) % m;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const u = vw <= 820 ? vw / 640 : vw / 1440;

      const autoSpeed = reducedMotion || selectedEvent ? 0 : -52 * u;

      // Vertical scroll while pinned also gently glides the cylinder carousel
      const curScrollY = window.scrollY;
      const dScroll = curScrollY - lastScrollY;
      lastScrollY = curScrollY;
      const trackEl = trackRef.current;
      if (trackEl && dScroll !== 0 && !dragging && !selectedEvent) {
        const rect = trackEl.getBoundingClientRect();
        if (rect.top <= 0 && rect.bottom >= vh) {
          off -= dScroll * 0.45;
        }
      }

      if (!dragging) {
        off += (autoSpeed + vel) * dt;
        vel *= Math.exp(-3.0 * dt);
        if (Math.abs(vel) < 1) vel = 0;
      }

      const pitch = 196 * u;
      const period = pitch * CAROUSEL_EVENTS.length;
      const cx = vw / 2;
      const halfSpan = 706 * u;
      const beltH = belt.clientHeight || 420;
      const cornerR = 15 * u;

      CAROUSEL_EVENTS.forEach((_, i) => {
        const card = cardRefs.current[i];
        if (!card) return;

        // Unpushed linear offset from center, wrapped seamlessly
        const t = mod(off + i * pitch + period / 2, period) - period / 2;
        const normT = t / halfSpan;
        // Cylinder push-out so gaps stay even near the screen edges
        const x = cx + t * (1 + 0.083 * normT * normT);

        const d = Math.min(1.28, Math.abs(x - cx) / halfSpan);
        const w = (170 + 48 * d * d) * u;

        const xL = x - w / 2;
        const xR = x + w / 2;
        const qL = Math.min(1.32, Math.abs(xL - cx) / halfSpan);
        const qR = Math.min(1.32, Math.abs(xR - cx) / halfSpan);

        const hL = (280 + 92 * Math.pow(qL, 2.6)) * u;
        const hR = (280 + 92 * Math.pow(qR, 2.6)) * u;
        const boxH = Math.max(hL, hR);

        const cy = beltH / 2 - 12 * d * d * u;
        const top = cy - boxH / 2;

        card.style.width = `${w}px`;
        card.style.height = `${boxH}px`;
        card.style.transform = `translate3d(${x - w / 2}px, ${top}px, 0)`;
        card.style.clipPath = roundedQuadPath(w, hL, hR, cornerR);
        card.dataset.dragMoved = dragDist > 8 ? '1' : '0';
      });

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      belt.removeEventListener('pointerdown', onPointerDown);
      belt.removeEventListener('pointermove', onPointerMove);
      belt.removeEventListener('pointerup', onPointerUp);
      belt.removeEventListener('pointercancel', onPointerUp);
    };
  }, [reducedMotion, selectedEvent]);

  const openEvent = (ev: MandateEvent, cardEl: HTMLButtonElement | null) => {
    if (cardEl?.dataset.dragMoved === '1') return;
    setActivePhoto(0);
    setSelectedEvent(ev);
  };

  return (
    <section id="events" ref={trackRef} className="events-track">
      <div className="events-section">
        <div className="events-header">
          <div className="events-badge">Mandate timeline · 2025–2026</div>
          <h2 className="events-title">Events organized all over the mandate</h2>
          <p className="events-desc">
            Drag or scroll to browse our workshops, hackathons, and summits. Click
            any card to inspect its photos and highlights.
          </p>
        </div>

        <div ref={beltRef} className="events-cylinder-belt">
          {CAROUSEL_EVENTS.map((ev, i) => (
            <button
              key={`${ev.id}-${i}`}
              type="button"
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              className="reel-event-card"
              onClick={() => openEvent(ev, cardRefs.current[i])}
              aria-label={`${ev.title} (${ev.date})`}
            >
              <img src={ev.coverImage} alt={ev.title} className="reel-card-media" />
              <div className="reel-card-scrim" />
              <div className="reel-card-top">
                <span className={`society-tag tag-${ev.society.toLowerCase()}`}>
                  {ev.society}
                </span>
                <span className="reel-card-date">{ev.date}</span>
              </div>
              <div className="reel-card-bottom">
                <span className="reel-play-btn" aria-hidden="true">
                  <Play size={12} fill="currentColor" />
                </span>
                <div className="reel-card-text">
                  <h3>{ev.title}</h3>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Event Detail & Photo Gallery Modal */}
      {selectedEvent && (
        <div
          className="event-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedEvent.title}
          onClick={() => setSelectedEvent(null)}
        >
          <div
            className="event-modal liquid-glass"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="event-modal-close"
              aria-label="Close event details"
              onClick={() => setSelectedEvent(null)}
            >
              <X size={20} />
            </button>

            <div className="event-modal-grid">
              <div className="event-modal-info">
                <span className={`society-tag tag-${selectedEvent.society.toLowerCase()}`}>
                  IEEE {selectedEvent.society}
                </span>
                <h3>{selectedEvent.title}</h3>
                <div className="event-meta-row">
                  <span>
                    <Calendar size={14} /> {selectedEvent.date}
                  </span>
                  <span>
                    <MapPin size={14} /> {selectedEvent.location}
                  </span>
                  <span>
                    <Users size={14} /> {selectedEvent.attendees}
                  </span>
                </div>
                <p className="event-modal-summary">{selectedEvent.summary}</p>
                <ul className="event-highlights">
                  {selectedEvent.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>

              <div className="event-modal-gallery">
                <div className="event-gallery-main">
                  <img
                    src={selectedEvent.gallery[activePhoto] ?? selectedEvent.coverImage}
                    alt={`${selectedEvent.title} photo ${activePhoto + 1}`}
                  />
                </div>
                <div className="event-gallery-thumbs">
                  {selectedEvent.gallery.map((img, idx) => (
                    <button
                      key={img + idx}
                      type="button"
                      className={`gallery-thumb ${idx === activePhoto ? 'is-active' : ''}`}
                      onClick={() => setActivePhoto(idx)}
                    >
                      <img src={img} alt={`Thumbnail ${idx + 1}`} />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
