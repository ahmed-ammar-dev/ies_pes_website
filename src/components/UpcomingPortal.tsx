import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef, useState } from 'react';
import { clamp, lerp } from '../lib/scroll';
import './UpcomingPortal.css';

gsap.registerPlugin(ScrollTrigger);

const PORTAL_VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260808_112712_da9d53df-6d27-4b12-bdf6-aa9dc2622bdf.mp4';

interface UpcomingPortalProps {
  reducedMotion: boolean;
}

export function UpcomingPortal({ reducedMotion }: UpcomingPortalProps) {
  const trackRef = useRef<HTMLElement>(null);
  const lightVeilRef = useRef<HTMLDivElement>(null);
  const introWalkerRef = useRef<HTMLDivElement>(null);
  const introDoorRef = useRef<HTMLDivElement>(null);
  const thresholdRef = useRef<HTMLDivElement>(null);
  const videoWrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rightRevealRef = useRef<HTMLDivElement>(null);
  const [cutoutSrc, setCutoutSrc] = useState<string>('/images/electrospark.webp');

  // Remove the white sky background & top header bar from electrospark.jpg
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
        // Keep original src if canvas fails
      }
    };

    return () => {
      alive = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!track || !video || !canvas) return;

    const ctx2d = canvas.getContext('2d');
    const frames: ImageBitmap[] = [];
    let cacheReady = false;
    let alive = true;

    const buildFrameCache = async () => {
      try {
        const probe = document.createElement('video');
        probe.crossOrigin = 'anonymous';
        probe.muted = true;
        probe.playsInline = true;
        probe.preload = 'auto';
        probe.src = PORTAL_VIDEO_URL;

        await new Promise<void>((resolve, reject) => {
          probe.addEventListener('loadeddata', () => resolve(), { once: true });
          probe.addEventListener('error', () => reject(), { once: true });
        });

        if (!alive || !probe.duration) return;
        const dur = probe.duration;
        const total = 48;

        for (let i = 0; i < total; i++) {
          if (!alive) break;
          const t = (i / (total - 1)) * (dur - 0.05);
          probe.currentTime = t;
          await new Promise<void>((res) => {
            probe.addEventListener('seeked', () => res(), { once: true });
          });
          const bmp = await createImageBitmap(probe);
          frames.push(bmp);
        }

        if (alive && frames.length > 16) {
          cacheReady = true;
          canvas.width = frames[0].width;
          canvas.height = frames[0].height;
        }
      } catch {
        // Fallback to lerped video scrubbing
      }
    };

    const onLoadedMeta = () => {
      if (video.duration) {
        video.currentTime = 0.05;
      }
    };
    video.addEventListener('loadedmetadata', onLoadedMeta);
    if (video.readyState >= 1 && video.duration) {
      video.currentTime = 0.05;
    }

    buildFrameCache();

    const scrollState = { p: reducedMotion ? 1 : 0 };
    const gsapCtx = gsap.context(() => {
      if (!reducedMotion) {
        gsap.to(scrollState, {
          p: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: track,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.65,
          },
        });
      }
    }, track);

    let smoothedP = reducedMotion ? 1 : 0;
    let lastFrameIdx = -1;
    let rafId = 0;

    const renderLoop = () => {
      smoothedP += (scrollState.p - smoothedP) * 0.16;

      // Beat 1 (0 -> 0.16): Walking silhouette rises from bottom onto the light canvas
      const pWalker = clamp(smoothedP / 0.16, 0, 1);
      // Beat 2 (0.12 -> 0.28): The glowing door rises behind the figure
      const pDoor = clamp((smoothedP - 0.12) / 0.16, 0, 1);
      // Beat 3 (0.24 -> 0.44): Light background degrades gradually to #050505 black
      const pDark = clamp((smoothedP - 0.24) / 0.2, 0, 1);
      // Beat 4 (0.40 -> 0.84): Scroll-scrubbed portal video moves ahead
      const pVid = clamp((smoothedP - 0.4) / 0.44, 0, 1);
      // Beat 5 (0.76 -> 0.96): Electrospark 2.0 + teaser reveal on the right
      const pReveal = clamp((smoothedP - 0.76) / 0.2, 0, 1);
      const easeReveal = 1 - Math.pow(1 - pReveal, 3);

      // Light-to-dark background degradation
      if (lightVeilRef.current) {
        lightVeilRef.current.style.opacity = String(1 - pDark);
      }

      // Intro silhouette walker (visible on light stage, hands off seamlessly to video figure)
      if (introWalkerRef.current) {
        const wEase = 1 - Math.pow(1 - pWalker, 3);
        const fadeOut = 1 - clamp((pDark - 0.3) / 0.7, 0, 1);
        introWalkerRef.current.style.opacity = String(wEase * fadeOut);
        introWalkerRef.current.style.transform = `translate3d(-50%, ${lerp(130, 0, wEase)}px, 0)`;
      }

      // Intro door silhouette rising behind the walker
      if (introDoorRef.current) {
        const dEase = 1 - Math.pow(1 - pDoor, 3);
        const fadeOut = 1 - clamp((pDark - 0.3) / 0.7, 0, 1);
        introDoorRef.current.style.opacity = String(dEase * fadeOut);
        introDoorRef.current.style.clipPath = `inset(${lerp(100, 0, dEase)}% 0 0 0)`;
      }

      // What's Next left copy fades in as background turns dark
      if (thresholdRef.current) {
        thresholdRef.current.style.opacity = String(clamp((smoothedP - 0.28) / 0.16, 0, 1));
      }

      if (videoWrapRef.current) {
        videoWrapRef.current.style.opacity = String(pDark);
        const shiftX = lerp(0, -4, pVid);
        videoWrapRef.current.style.transform = `translate3d(${shiftX}%, 0, 0)`;
      }

      if (cacheReady && ctx2d && frames.length > 0) {
        canvas.style.opacity = '1';
        const idx = Math.min(
          frames.length - 1,
          Math.max(0, Math.round(pVid * (frames.length - 1)))
        );
        if (idx !== lastFrameIdx) {
          ctx2d.drawImage(frames[idx], 0, 0, canvas.width, canvas.height);
          lastFrameIdx = idx;
        }
      } else if (video.duration) {
        const targetTime = lerp(0.05, video.duration - 0.05, pVid);
        if (Math.abs(video.currentTime - targetTime) > 0.025) {
          video.currentTime = targetTime;
        }
      }

      if (rightRevealRef.current) {
        rightRevealRef.current.style.opacity = String(easeReveal);
        rightRevealRef.current.style.transform = `translate3d(0, ${lerp(32, 0, easeReveal)}px, 0) scale(${lerp(0.97, 1, easeReveal)})`;
      }

      rafId = requestAnimationFrame(renderLoop);
    };

    rafId = requestAnimationFrame(renderLoop);

    return () => {
      alive = false;
      cancelAnimationFrame(rafId);
      video.removeEventListener('loadedmetadata', onLoadedMeta);
      frames.forEach((b) => b.close());
      gsapCtx.revert();
    };
  }, [reducedMotion]);

  return (
    <section id="upcoming" ref={trackRef} className="upcoming-track">
      <div className="upcoming-stage">
        {/* Layer A: Light backdrop matching Events section, degrading to #050505 */}
        <div ref={lightVeilRef} className="upcoming-light-veil" aria-hidden="true" />

        {/* Layer B: Intro Door & Walking Man Silhouette (beats 1-2 before dark video) */}
        <div ref={introDoorRef} className="upcoming-intro-door" aria-hidden="true" />
        <div ref={introWalkerRef} className="upcoming-intro-walker" aria-hidden="true">
          <svg viewBox="0 0 64 140" className="walker-svg">
            <circle cx="32" cy="18" r="10" fill="currentColor" />
            <path
              d="M20 34 C20 30, 44 30, 44 34 L48 76 L40 78 L38 56 L36 86 L45 134 L36 136 L29 94 L22 136 L14 134 L24 84 L23 56 L16 76 Z"
              fill="currentColor"
            />
          </svg>
        </div>

        {/* Layer C: Scroll-scrubbed portal video */}
        <div ref={videoWrapRef} className="upcoming-video-wrap">
          <video
            ref={videoRef}
            className="upcoming-video"
            crossOrigin="anonymous"
            muted
            playsInline
            preload="auto"
            src={PORTAL_VIDEO_URL}
            aria-hidden="true"
          />
          <canvas ref={canvasRef} className="upcoming-canvas" aria-hidden="true" />
          <div className="upcoming-video-fade" aria-hidden="true" />
        </div>

        {/* Left Copy */}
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

        {/* Right Reveal at Final Zoom */}
        <div ref={rightRevealRef} className="upcoming-right-reveal">
          <div className="electrospark-copy">
            <span className="electrospark-kicker">Electrospark 2.0 · Coming soon</span>
            <p className="electrospark-caption">
              Something exciting is being prepared just for you. Stay tuned and get
              ready to be part of an unforgettable experience
            </p>
          </div>
          <div className="electrospark-frame">
            <img
              src={cutoutSrc}
              alt="Electrospark 2.0 Coming Soon"
              className="electrospark-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
