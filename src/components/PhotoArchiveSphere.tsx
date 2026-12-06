import { X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { ARCHIVE_PHOTOS, type ArchivePhoto } from '../data/chapterData';
import { setStyle, visibleLoop } from '../lib/perf';
import { sized, srcSet } from '../lib/img';
import { clamp } from '../lib/scroll';
import './PhotoArchiveSphere.css';

interface PhotoArchiveSphereProps {
  reducedMotion: boolean;
}

interface SphereVec {
  x: number;
  y: number;
  z: number;
  lat: number;
  lon: number;
}

const GA = Math.PI * (3 - Math.sqrt(5));
const VECTORS: SphereVec[] = ARCHIVE_PHOTOS.map((_, i) => {
  const y = 1 - (i / (ARCHIVE_PHOTOS.length - 1)) * 2;
  const rad = Math.sqrt(Math.max(0, 1 - y * y));
  const theta = i * GA;
  const x = Math.cos(theta) * rad;
  const z = Math.sin(theta) * rad;
  const lat = (Math.asin(y) * 180) / Math.PI;
  const lon = (Math.atan2(x, z) * 180) / Math.PI;
  return { x, y, z, lat, lon };
});

export function PhotoArchiveSphere({ reducedMotion }: PhotoArchiveSphereProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [focusedPhoto, setFocusedPhoto] = useState<ArchivePhoto | null>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const world = worldRef.current;
    const headline = headlineRef.current;
    if (!stage || !world || !headline) return;

    let R = 360;
    let persp = 1150;

    const layout = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const hr = w <= 380 ? 0.38 : w <= 640 ? 0.42 : 0.46;
      const wr = w <= 380 ? 0.48 : w <= 640 ? 0.52 : 0.58;
      const floor = w <= 380 ? 108 : w <= 640 ? 120 : 155;
      R = Math.max(floor, Math.min(460, h * hr, w * wr));

      const scale = w <= 380 ? 0.44 : w <= 640 ? 0.46 : 0.47;
      const cw = Math.round(Math.max(72, R * scale));
      persp = w <= 380 ? 620 : w <= 640 ? 760 : w <= 900 ? 920 : 1150;

      stage.style.setProperty('--persp', `${persp}px`);
      stage.style.setProperty('--cw', `${cw}px`);

      cardRefs.current.forEach((el, i) => {
        if (!el) return;
        const v = VECTORS[i];
        el.style.transform = `translate3d(${v.x * R}px, ${-v.y * R}px, ${v.z * R}px) rotateY(${v.lon}deg) rotateX(${v.lat}deg)`;
      });
    };

    layout();
    window.addEventListener('resize', layout);

    let dragX = 0;
    let dragY = 0;
    let velX = 0;
    let velY = 0;
    const tilt = -4;
    let dragging = false;
    let pointerDownX = 0;
    let pointerDownY = 0;
    let lastX = 0;
    let lastY = 0;
    let downIndex = -1;

    const onPointerDown = (e: PointerEvent) => {
      if (focusedPhoto) return;
      const target = (e.target as HTMLElement).closest('.orb-card') as HTMLButtonElement | null;
      downIndex = target ? Number(target.dataset.idx ?? -1) : -1;
      dragging = true;
      pointerDownX = e.clientX;
      pointerDownY = e.clientY;
      lastX = e.clientX;
      lastY = e.clientY;
      velX = 0;
      velY = 0;
      if (e.pointerType !== 'touch') {
        stage.setPointerCapture(e.pointerId);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;

      velX = dx * 0.14;
      velY = -dy * 0.14;
      dragX += velX;
      dragY = clamp(dragY + velY, -32 - tilt, 32 - tilt);
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      const dist = Math.hypot(e.clientX - pointerDownX, e.clientY - pointerDownY);
      const slop = e.pointerType === 'touch' ? 14 : 6;
      if (dist <= slop && downIndex >= 0) {
        setFocusedPhoto(ARCHIVE_PHOTOS[downIndex]);
      }
      try {
        stage.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    };

    stage.addEventListener('pointerdown', onPointerDown);
    stage.addEventListener('pointermove', onPointerMove);
    stage.addEventListener('pointerup', onPointerUp);
    stage.addEventListener('pointercancel', onPointerUp);

    const tick = () => {
      if (!dragging && !focusedPhoto) {
        if (!reducedMotion && Math.abs(velX) < 0.02 && Math.abs(velY) < 0.02) {
          dragX += 0.055;
        }
        dragX += velX;
        dragY = clamp(dragY + velY, -32 - tilt, 32 - tilt);
        velX *= 0.94;
        velY *= 0.94;
        if (Math.abs(velX) < 0.002) velX = 0;
        if (Math.abs(velY) < 0.002) velY = 0;
      }

      const sx = tilt + dragY;
      const sy = dragX;

      setStyle(world, 'transform', `translateZ(0px) rotateY(${sy}deg) rotateX(${sx}deg)`);
      setStyle(headline, 'transform', `rotateX(${-sx}deg) rotateY(${-sy}deg) translateZ(${R * 0.62}px)`);

      // Per-card depth wash
      const ry = (sy * Math.PI) / 180;
      const rx = (sx * Math.PI) / 180;
      const cy = Math.cos(ry);
      const sny = Math.sin(ry);
      const cx = Math.cos(rx);
      const snx = Math.sin(rx);

      cardRefs.current.forEach((el, i) => {
        if (!el) return;
        const v = VECTORS[i];
        // Rotate unit vector by X then Y
        const y1 = v.y * cx - v.z * snx;
        const z1 = v.y * snx + v.z * cx;
        const zf = -v.x * sny + z1 * cy;
        const base = 0.14 + 0.86 * Math.pow((zf + 1) / 2, 0.85);
        const dim = clamp(1 - base, 0, 0.82);
        setStyle(el, '--d', dim.toFixed(3));
        void y1;
      });
    };

    const stopLoop = visibleLoop(stage, tick);

    return () => {
      stopLoop();
      window.removeEventListener('resize', layout);
      stage.removeEventListener('pointerdown', onPointerDown);
      stage.removeEventListener('pointermove', onPointerMove);
      stage.removeEventListener('pointerup', onPointerUp);
      stage.removeEventListener('pointercancel', onPointerUp);
    };
  }, [focusedPhoto, reducedMotion]);

  return (
    <section id="archive" className="archive-section">
      <div className="archive-top-hint">
        <span className="section-label section-label-light">Chapter memory · 3D sphere</span>
        <span className="archive-drag-hint">Drag to orbit · Click any photo</span>
      </div>

      <div ref={stageRef} className="archive-stage">
        <div ref={worldRef} className="archive-world">
          <div className="archive-orb">
            {ARCHIVE_PHOTOS.map((photo, i) => (
              <button
                key={photo.id}
                type="button"
                data-idx={i}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className={`orb-card ${photo.tall ? 'tall' : ''}`}
                aria-label={`Open ${photo.title}`}
              >
                <figure>
                  <img src={sized(photo.image, 480)} srcSet={srcSet(photo.image)} sizes="220px" alt={photo.title} loading="lazy" decoding="async" />
                </figure>
              </button>
            ))}
          </div>

          <h2 ref={headlineRef} className="archive-headline">
            <span className="inner">Photo Archive</span>
          </h2>
        </div>
      </div>

      {focusedPhoto && (
        <div
          className="archive-lightbox"
          role="dialog"
          aria-modal="true"
          onClick={() => setFocusedPhoto(null)}
        >
          <div className="lightbox-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close"
              aria-label="Close photo"
              onClick={() => setFocusedPhoto(null)}
            >
              <X size={20} />
            </button>
            <img src={focusedPhoto.image} srcSet={srcSet(focusedPhoto.image)} sizes="90vw" alt={focusedPhoto.title} />
            <div className="lightbox-caption">
              <span>{focusedPhoto.category}</span>
              <strong>{focusedPhoto.title}</strong>
              <small>{focusedPhoto.date}</small>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
