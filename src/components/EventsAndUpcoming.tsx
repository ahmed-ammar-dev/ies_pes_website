import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, MapPin, Users, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { MANDATE_EVENTS, type MandateEvent } from '../data/chapterData';
import { idle, loadFrameSequence, setStyle, visibleLoop, whenNear } from '../lib/perf';
import { sized, srcSet } from '../lib/img';
import { clamp, lerp } from '../lib/scroll';
import './EventsAndUpcoming.css';

gsap.registerPlugin(ScrollTrigger);

const PORTAL_VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260808_112712_da9d53df-6d27-4b12-bdf6-aa9dc2622bdf.mp4';

const REVERSED_EVENTS: MandateEvent[] = [...MANDATE_EVENTS].reverse();
const CAROUSEL_EVENTS: MandateEvent[] = REVERSED_EVENTS;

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

interface EventsAndUpcomingProps {
  reducedMotion: boolean;
}

export function EventsAndUpcoming({ reducedMotion }: EventsAndUpcomingProps) {
  const trackRef = useRef<HTMLElement>(null);
  const eventsLayerRef = useRef<HTMLDivElement>(null);
  const beltRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const darkBgRef = useRef<HTMLDivElement>(null);
  const manRef = useRef<HTMLImageElement>(null);
  const doorRef = useRef<HTMLImageElement>(null);
  const videoWrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const thresholdRef = useRef<HTMLDivElement>(null);
  const rightRevealRef = useRef<HTMLDivElement>(null);

  const [selectedEvent, setSelectedEvent] = useState<MandateEvent | null>(null);
  const selectedEventRef = useRef<MandateEvent | null>(null);
  selectedEventRef.current = selectedEvent;
  const [activePhoto, setActivePhoto] = useState(0);
  const [cutoutSrc, setCutoutSrc] = useState<string>('/images/electrospark.webp');

  // Remove white sky & watermark from electrospark.jpg
  useEffect(() => {
    let alive = true;
    let objectUrl = '';
    const img = new Image();
    img.src = '/images/electrospark.webp';

    img.onload = () => {
      if (!alive) return;
      try {
        const cropTop = Math.round(img.naturalHeight * 0.11);
        const cropBottom = Math.round(img.naturalHeight * 0.045);
        const w = img.naturalWidth;
        const h = img.naturalHeight - cropTop - cropBottom;

        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        ctx.drawImage(img, 0, cropTop, w, h, 0, 0, w, h);
        const imgData = ctx.getImageData(0, 0, w, h);
        const d = imgData.data;

        for (let i = 0; i < d.length; i += 4) {
          const r = d[i];
          const g = d[i + 1];
          const b = d[i + 2];
          const minC = Math.min(r, g, b);
          const maxC = Math.max(r, g, b);
          if (minC > 218 && maxC - minC < 26) {
            const t = Math.min(1, Math.max(0, (minC - 218) / 26));
            d[i + 3] = Math.round(d[i + 3] * (1 - t));
          }
        }

        ctx.putImageData(imgData, 0, 0);
        canvas.toBlob((blob) => {
          if (!blob || !alive) return;
          objectUrl = URL.createObjectURL(blob);
          setCutoutSrc(objectUrl);
        }, 'image/png');
      } catch {
        // Keep original src
      }
    };

    return () => {
      alive = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, []);

  // Unified fixed-stage loop: cylinder carousel + portal frame cache + fixed transition
  useEffect(() => {
    const track = trackRef.current;
    const belt = beltRef.current;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!track || !belt || !video || !canvas) return;

    const ctx2d = canvas.getContext('2d');
    const frames: ImageBitmap[] = [];
    let cacheReady = false;
    let alive = true;

    const buildFrameCache = async () => {
      try {
        await loadFrameSequence(
          '/frames/portal',
          48,
          (bmp, i) => {
            frames.push(bmp);
            if (i === 0) {
              canvas.width = bmp.width;
              canvas.height = bmp.height;
              ctx2d?.drawImage(bmp, 0, 0, canvas.width, canvas.height);
              cacheReady = true;
            }
          },
          () => alive
        );
      } catch {
        // keep the frames that loaded
      }
    };

    const onLoadedMeta = () => {
      if (video.duration) video.currentTime = 0.05;
    };
    video.addEventListener('loadedmetadata', onLoadedMeta);
    if (video.readyState >= 1 && video.duration) video.currentTime = 0.05;
    let cacheStarted = false;
    const startCache = () => {
      if (cacheStarted) return;
      cacheStarted = true;
      buildFrameCache();
    };
    const onHeroDone = () => {
      idle(1500).then(startCache);
    };
    if ((window as Window & { __sbjcHeroFramesDone?: boolean }).__sbjcHeroFramesDone) onHeroDone();
    else window.addEventListener('sbjc:hero-frames-done', onHeroDone, { once: true });
    const cancelNearRaw = whenNear(track, startCache);
    const cancelNear = () => {
      cancelNearRaw();
      window.removeEventListener('sbjc:hero-frames-done', onHeroDone);
    };

    // GSAP ScrollTrigger drives unified progress 0 -> 1 across the 500vh pinned track
    const scrollState = { p: 0 };
    const gsapCtx = gsap.context(() => {
      if (!reducedMotion) {
        gsap.to(scrollState, {
          p: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: track,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.6,
          },
        });
      }
    }, track);

    // Cylinder carousel drag state
    let off = 0;
    let vel = 0;
    let dragging = false;
    let lastX = 0;
    let lastTime = performance.now();
    let dragDist = 0;

    const onPointerDown = (e: PointerEvent) => {
      if (selectedEventRef.current) return;
      dragging = true;
      dragDist = 0;
      vel = 0;
      lastX = e.clientX;
      lastTime = performance.now();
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

    let smoothedP = 0;
    let lastFrameIdx = -1;
    let prev = performance.now();
    const mod = (n: number, m: number) => ((n % m) + m) % m;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;

      smoothedP += (scrollState.p - smoothedP) * 0.16;
      const p = smoothedP;

      // 1) Events phase: fade out completely before the portal motion starts
      const eventsOut = 1 - clamp((p - 0.46) / 0.14, 0, 1);
      if (eventsLayerRef.current) {
        setStyle(eventsLayerRef.current, 'opacity', String(eventsOut));
        setStyle(eventsLayerRef.current, 'pointerEvents', p < 0.34 ? 'auto' : 'none');
      }

      if (eventsOut > 0.01) {
        const vw = window.innerWidth;
        const u = vw <= 820 ? vw / 640 : vw / 1440;
        const autoSpeed = reducedMotion || selectedEventRef.current ? 0 : -150 * u;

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
          const t = mod(off + i * pitch + period / 2, period) - period / 2;
          const normT = t / halfSpan;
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
      }

      // 2) Fixed-screen transition using your exact PNGs (man -> door -> black degradation):
      const pMan = clamp((p - 0.34) / 0.12, 0, 1);
      const pDoor = clamp((p - 0.44) / 0.12, 0, 1);
      const pDark = clamp((p - 0.52) / 0.12, 0, 1);

      // 3) What's Next scroll-scrubbed video progression starts AFTER static elements disappear (0.66 -> 0.90)
      const pVid = clamp((p - 0.66) / 0.24, 0, 1);
      // 4) Electrospark 2.0 right-side reveal at final state (0.84 -> 0.98)
      const pReveal = clamp((p - 0.84) / 0.14, 0, 1);
      const easeReveal = 1 - Math.pow(1 - pReveal, 3);

      const manEase = 1 - Math.pow(1 - pMan, 3);
      const doorEase = 1 - Math.pow(1 - pDoor, 3);
      const cutoutFade = 1 - clamp((pDark - 0.35) / 0.45, 0, 1);

      if (manRef.current) {
        setStyle(manRef.current, 'opacity', String(manEase * cutoutFade));
        setStyle(manRef.current, 'transform', `translate3d(-50%, ${lerp(90, 0, manEase)}px, 0)`);
      }

      if (doorRef.current) {
        setStyle(doorRef.current, 'opacity', String(doorEase * cutoutFade));
        setStyle(doorRef.current, 'transform', `translate3d(-50%, 0, 0) scale(${lerp(0.95, 1, doorEase)})`);
      }

      if (darkBgRef.current) {
        setStyle(darkBgRef.current, 'opacity', String(pDark));
      }

      if (videoWrapRef.current) {
        setStyle(videoWrapRef.current, 'opacity', String(pDark));
        const shiftX = lerp(0, -4, pVid);
        const zoom = lerp(1, 1.14, pVid);
        setStyle(videoWrapRef.current, 'transform', `translate3d(${shiftX}%, 0, 0) scale(${zoom})`);
      }

      if (thresholdRef.current) {
        const thresholdIn = clamp((p - 0.52) / 0.12, 0, 1);
        const thresholdOut = 1 - easeReveal;
        setStyle(thresholdRef.current, 'opacity', String(thresholdIn * thresholdOut));
      }

      if (cacheReady && ctx2d && frames.length > 0) {
        setStyle(canvas, 'opacity', '1');
        const idx = Math.min(
          frames.length - 1,
          Math.max(0, Math.round(pVid * 47))
        );
        if (idx !== lastFrameIdx) {
          ctx2d.drawImage(frames[idx], 0, 0, canvas.width, canvas.height);
          lastFrameIdx = idx;
        }
      } else if (video.duration && !video.seeking) {
        const targetTime = lerp(0.05, video.duration - 0.05, pVid);
        if (Math.abs(video.currentTime - targetTime) > 0.025) {
          video.currentTime = targetTime;
        }
      }

      if (rightRevealRef.current) {
        setStyle(rightRevealRef.current, 'opacity', String(easeReveal));
        setStyle(
          rightRevealRef.current,
          'transform',
          `translate3d(0, ${lerp(32, 0, easeReveal)}px, 0) scale(${lerp(0.97, 1, easeReveal)})`
        );
      }
    };

    const stopLoop = visibleLoop(track, (now) => {
      tick(now);
    });

    return () => {
      alive = false;
      stopLoop();
      cancelNear();
      video.removeEventListener('loadedmetadata', onLoadedMeta);
      frames.forEach((b) => b.close());
      gsapCtx.revert();
      belt.removeEventListener('pointerdown', onPointerDown);
      belt.removeEventListener('pointermove', onPointerMove);
      belt.removeEventListener('pointerup', onPointerUp);
      belt.removeEventListener('pointercancel', onPointerUp);
    };
  }, [reducedMotion]);

  const openEvent = (ev: MandateEvent, cardEl: HTMLButtonElement | null) => {
    if (cardEl?.dataset.dragMoved === '1') return;
    setActivePhoto(0);
    setSelectedEvent(ev);
  };

  return (
    <section id="events" ref={trackRef} className="eu-track">
      {/* Anchor for navbar "What's Next" link */}
      <div id="upcoming" className="eu-upcoming-anchor" aria-hidden="true" />

      <div className="eu-stage">
        {/* Dark backdrop that degrades in smoothly */}
        <div ref={darkBgRef} className="eu-dark-bg" aria-hidden="true" />

        {/* Phase 1: Events Organized All Over the Mandate */}
        <div ref={eventsLayerRef} className="eu-events-layer">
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
                <img loading="lazy" decoding="async" src={sized(ev.coverImage, 480)} srcSet={srcSet(ev.coverImage)} sizes="(max-width: 820px) 45vw, 260px" alt={ev.title} className="reel-card-media" />
                <div className="reel-card-scrim" />
                <div className="reel-card-top">
                  <span className="reel-card-date">{ev.date}</span>
                </div>
                <div className="reel-card-bottom">
                  <div className="reel-card-text">
                    <h3>{ev.title}</h3>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Phase 2: Cutout Man & Door on light canvas -> Black degradation -> Portal Video */}
        <img loading="lazy" decoding="async"
          ref={doorRef}
          src="/images/portal-door.webp"
          alt=""
          aria-hidden="true"
          className="eu-portal-door"
        />
        <img loading="lazy" decoding="async"
          ref={manRef}
          src="/images/portal-man.webp"
          alt=""
          aria-hidden="true"
          className="eu-portal-man"
        />

        <div ref={videoWrapRef} className="upcoming-video-wrap">
          <video
            ref={videoRef}
            className="upcoming-video"
            muted
            playsInline
            preload="none"
            src={PORTAL_VIDEO_URL}
            aria-hidden="true"
          />
          <canvas ref={canvasRef} className="upcoming-canvas" aria-hidden="true" />
          <div className="upcoming-video-fade" aria-hidden="true" />
        </div>

        <div ref={thresholdRef} className="upcoming-threshold">
          <span className="upcoming-threshold-label">Upcoming activities</span>
          <h2 className="upcoming-threshold-title">
            What&apos;s Next
            <span>at ENET&apos;Com SBJC</span>
          </h2>
          <p className="upcoming-threshold-sub">
            Keep scrolling to zoom toward the portal and unveil our next
            flagship chapter event.
          </p>
        </div>

        <div ref={rightRevealRef} className="upcoming-right-reveal">
          <div className="electrospark-copy">
            <span className="electrospark-kicker">Electrospark 2.0 · Coming soon</span>
            <p className="electrospark-caption">
              Something exciting is being prepared just for you. Stay tuned and get
              ready to be part of an unforgettable experience
            </p>
          </div>
          <div className="electrospark-frame">
            <img loading="lazy" decoding="async"
              src={cutoutSrc}
              alt="Electrospark 2.0 Coming Soon"
              className="electrospark-img"
            />
          </div>
        </div>
      </div>

      {/* Event Detail Modal */}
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
                  {selectedEvent.attendees}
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
                  <img loading="lazy" decoding="async"
                    src={selectedEvent.gallery[activePhoto] ?? selectedEvent.coverImage}
                    srcSet={srcSet(selectedEvent.gallery[activePhoto] ?? selectedEvent.coverImage)}
                    sizes="(max-width: 780px) 92vw, 55vw"
                    alt={`${selectedEvent.title} photo ${activePhoto + 1}`}
                  />
                </div>
                {selectedEvent.gallery.length > 1 && (
                  <div className="event-gallery-thumbs">
                    {selectedEvent.gallery.map((img, idx) => (
                      <button
                        key={img + idx}
                        type="button"
                        className={`gallery-thumb ${idx === activePhoto ? 'is-active' : ''}`}
                        onClick={() => setActivePhoto(idx)}
                      >
                        <img loading="lazy" decoding="async" src={sized(img, 480)} alt={`Thumbnail ${idx + 1}`} />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
