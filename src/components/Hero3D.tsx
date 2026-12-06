import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef } from 'react';
import { CHAPTER_INFO } from '../data/chapterData';
import { clamp, lerp } from '../lib/scroll';
import { SplitText } from './reactbits/SplitText';
import './Hero3D.css';

gsap.registerPlugin(ScrollTrigger);

const EQUILIBRIUM_VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260511_230229_7c9bc431-46cf-489a-948d-e8144d8eb5d4.mp4';

interface Hero3DProps {
  reducedMotion: boolean;
}

export function Hero3D({ reducedMotion }: Hero3DProps) {
  const trackRef = useRef<HTMLElement>(null);
  const eqStageRef = useRef<HTMLDivElement>(null);
  const eqVideoRef = useRef<HTMLVideoElement>(null);
  const eqCanvasRef = useRef<HTMLCanvasElement>(null);
  const particlesCanvasRef = useRef<HTMLCanvasElement>(null);
  const eqOverlayRef = useRef<HTMLDivElement>(null);
  const portalRippleRef = useRef<HTMLDivElement>(null);
  const teamCloseBgRef = useRef<HTMLDivElement>(null);
  const whiteStageRef = useRef<HTMLDivElement>(null);
  const chapterItemsRef = useRef<HTMLDivElement>(null);
  const cornerStatsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const video = eqVideoRef.current;
    const canvas = eqCanvasRef.current;
    if (!track || !video || !canvas) return;

    const ctx2d = canvas.getContext('2d');
    const frames: ImageBitmap[] = [];
    let cacheReady = false;
    let alive = true;

    const buildFrameCache = async () => {
      let readyDispatched = false;
      const markReady = () => {
        if (!readyDispatched) {
          readyDispatched = true;
          window.dispatchEvent(new CustomEvent('sbjc:hero-ready'));
        }
      };

      let blobUrl: string | null = null;
      try {
        // Fetch once into memory so all 48 seeks happen locally without network stalls
        const res = await fetch(EQUILIBRIUM_VIDEO_URL);
        if (!res.ok) throw new Error('Failed to fetch hero video');
        const blob = await res.blob();
        if (!alive) return;
        blobUrl = URL.createObjectURL(blob);

        const probe = document.createElement('video');
        probe.muted = true;
        probe.playsInline = true;
        probe.preload = 'auto';
        probe.src = blobUrl;

        await new Promise<void>((resolve, reject) => {
          probe.addEventListener('loadeddata', () => resolve(), { once: true });
          probe.addEventListener('error', () => reject(), { once: true });
        });

        if (!alive || !probe.duration) return;
        const dur = probe.duration;
        const total = 48;
        const startT = dur * 0.14;
        const endT = dur * 0.72;

        for (let i = 0; i < total; i++) {
          if (!alive) break;
          const t = startT + (i / (total - 1)) * (endT - startT);
          probe.currentTime = t;
          await new Promise<void>((res) => {
            probe.addEventListener('seeked', () => res(), { once: true });
          });
          const bmp = await createImageBitmap(probe);
          frames.push(bmp);

          // Draw first frame immediately and unblock preloader
          if (i === 0 && alive) {
            canvas.width = bmp.width;
            canvas.height = bmp.height;
            if (ctx2d) {
              ctx2d.drawImage(bmp, 0, 0, canvas.width, canvas.height);
            }
            canvas.style.opacity = '1';
            cacheReady = true;
            markReady();
          }
        }
      } catch {
        // Fallback to lerped video scrubbing
      } finally {
        if (blobUrl) URL.revokeObjectURL(blobUrl);
        markReady();
      }
    };

    const onLoadedMeta = () => {
      if (video.duration) {
        video.currentTime = video.duration * 0.14;
      }
    };
    video.addEventListener('loadedmetadata', onLoadedMeta);
    if (video.readyState >= 1 && video.duration) {
      video.currentTime = video.duration * 0.14;
    }

    buildFrameCache();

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
            scrub: 0.65,
          },
        });
      }
    }, track);

    let smoothedP = 0;
    let lastFrameIdx = -1;
    let rafId = 0;

    const pCanvas = particlesCanvasRef.current;
    const pCtx = pCanvas ? pCanvas.getContext('2d') : null;
    const motes = Array.from({ length: 48 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.8 + Math.random() * 1.9,
      vx: (Math.random() - 0.5) * 0.00028,
      vy: -0.00015 - Math.random() * 0.0003,
      a: 0.25 + Math.random() * 0.55,
      warm: Math.random() > 0.45,
    }));

    const sizeParticles = () => {
      if (!pCanvas) return;
      pCanvas.width = window.innerWidth;
      pCanvas.height = window.innerHeight;
    };
    sizeParticles();
    window.addEventListener('resize', sizeParticles);

    const renderLoop = (now: number) => {
      const targetP = reducedMotion ? 0 : scrollState.p;
      smoothedP += (targetP - smoothedP) * 0.16;

      // 0 -> 0.34: Hand approaches & reaches the glowing sphere
      const pEq = clamp(smoothedP / 0.34, 0, 1);
      // 0.30 -> 0.46: Sphere shines and turns the screen pure white
      const pShine = clamp((smoothedP - 0.3) / 0.16, 0, 1);
      // 0.44 -> 0.58: Chapter Intro text appears on the white/alabaster canvas
      const pChapter = clamp((smoothedP - 0.44) / 0.14, 0, 1);
      // 0.58 -> 0.82: Extremities close in with Team section's #0e1318 color, forming the center arch
      const pArch = clamp((smoothedP - 0.58) / 0.24, 0, 1);
      const archEase = 1 - Math.pow(1 - pArch, 3);
      // 0.74 -> 0.94: 4 corner stats + connector lines reveal around the arch
      const pStats = clamp((smoothedP - 0.74) / 0.2, 0, 1);
      const statsEase = 1 - Math.pow(1 - pStats, 3);

      if (pCanvas && pCtx && !reducedMotion && pShine < 0.98) {
        pCtx.clearRect(0, 0, pCanvas.width, pCanvas.height);
        for (const m of motes) {
          m.x = (m.x + m.vx + 1) % 1;
          m.y = (m.y + m.vy + 1) % 1;
          const twinkle = 0.65 + 0.35 * Math.sin(now * 0.002 + m.x * 18);
          pCtx.beginPath();
          pCtx.arc(
            m.x * pCanvas.width,
            m.y * pCanvas.height,
            m.r,
            0,
            Math.PI * 2
          );
          pCtx.fillStyle = m.warm
            ? `rgba(245, 178, 102, ${m.a * twinkle})`
            : `rgba(126, 198, 255, ${m.a * twinkle})`;
          pCtx.fill();
        }
      }

      if (eqStageRef.current) {
        const zoom = lerp(1, 1.14, pEq) + pShine * 0.32;
        eqStageRef.current.style.transform = `scale(${zoom})`;
      }

      if (cacheReady && ctx2d && frames.length > 0) {
        canvas.style.opacity = '1';
        const idx = Math.min(
          frames.length - 1,
          Math.max(0, Math.round(pEq * (frames.length - 1)))
        );
        if (idx !== lastFrameIdx) {
          ctx2d.drawImage(frames[idx], 0, 0, canvas.width, canvas.height);
          lastFrameIdx = idx;
        }
      } else if (video.duration) {
        const startT = video.duration * 0.14;
        const endT = video.duration * 0.72;
        const targetTime = lerp(startT, endT, pEq);
        if (Math.abs(video.currentTime - targetTime) > 0.025) {
          video.currentTime = targetTime;
        }
      }

      if (eqOverlayRef.current) {
        const eqOut = 1 - clamp((smoothedP - 0.22) / 0.12, 0, 1);
        eqOverlayRef.current.style.opacity = String(eqOut);
        eqOverlayRef.current.style.transform = `translate3d(0, ${-pEq * 24}px, 0)`;
      }

      if (portalRippleRef.current) {
        portalRippleRef.current.style.opacity = String(clamp(pShine * 1.15, 0, 1));
        const scale = 0.2 + pShine * 3.6;
        portalRippleRef.current.style.transform = `translate(-50%, -50%) scale(${scale})`;
      }

      // Team-section dark background sits behind the white arch once white stage is active
      if (teamCloseBgRef.current) {
        teamCloseBgRef.current.style.opacity = String(pArch > 0.01 ? 1 : 0);
      }

      // White/paper stage appears on shine, then closes from all 4 extremities into a center arch
      if (whiteStageRef.current) {
        const whiteOn = clamp((smoothedP - 0.38) / 0.08, 0, 1);
        whiteStageRef.current.style.opacity = String(whiteOn);
        whiteStageRef.current.style.pointerEvents = whiteOn > 0.5 ? 'auto' : 'none';

        const isMobile = window.innerWidth <= 820;
        const insetTop = lerp(0, isMobile ? 20 : 14, archEase);
        const insetSide = lerp(0, isMobile ? 12 : 37.5, archEase);
        const insetBottom = lerp(0, isMobile ? 22 : 14, archEase);
        const archR = lerp(0, 260, archEase);
        const botR = 0;

        whiteStageRef.current.style.clipPath =
          archEase > 0.005
            ? `inset(${insetTop}% ${insetSide}% ${insetBottom}% ${insetSide}% round ${archR}px ${archR}px ${botR}px ${botR}px)`
            : 'none';
      }

      if (chapterItemsRef.current) {
        const children = chapterItemsRef.current.children;
        for (let i = 0; i < children.length; i++) {
          const el = children[i] as HTMLElement;
          const itemStart = i * 0.18;
          const itemP = clamp((pChapter - itemStart) / 0.55, 0, 1);
          const ease = 1 - Math.pow(1 - itemP, 3);
          el.style.opacity = String(ease);
          el.style.transform = `scale(${lerp(0.96, 1, ease)})`;
          el.style.filter = `blur(${lerp(5, 0, ease)}px)`;
        }
        // Keep center arch copy compact as the arch closes in
        chapterItemsRef.current.style.transform = `scale(${lerp(1, 0.86, archEase)})`;
      }

      // 4 corner stats + SVG connector lines appear around the arch
      if (cornerStatsRef.current) {
        cornerStatsRef.current.style.opacity = String(statsEase);
        cornerStatsRef.current.style.transform = `scale(${lerp(0.96, 1, statsEase)})`;
      }

      rafId = requestAnimationFrame(renderLoop);
    };

    rafId = requestAnimationFrame(renderLoop);

    return () => {
      alive = false;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', sizeParticles);
      video.removeEventListener('loadedmetadata', onLoadedMeta);
      frames.forEach((b) => b.close());
      gsapCtx.revert();
    };
  }, [reducedMotion]);

  return (
    <section id="hero" ref={trackRef} className="hero3d-track">
      <div id="chapter-intro" className="hero3d-chapter-anchor" aria-hidden="true" />

      <div className="hero3d-stage">
        <div className="hero3d-corner-bar" aria-hidden="true" />

        {/* Phase 1: 2D Equilibrium Hand + Chapter Sphere */}
        <div ref={eqStageRef} className="eq-2d-stage">
          <video
            ref={eqVideoRef}
            className="eq-2d-video"
            crossOrigin="anonymous"
            muted
            playsInline
            preload="auto"
            src={EQUILIBRIUM_VIDEO_URL}
            aria-hidden="true"
          />
          <canvas ref={eqCanvasRef} className="eq-2d-canvas" aria-hidden="true" />
          <div className="eq-ambient-rays" aria-hidden="true" />
          <canvas
            ref={particlesCanvasRef}
            className="eq-ambient-particles"
            aria-hidden="true"
          />
          <div className="eq-2d-sphere-wrap">
            <div className="eq-sphere-plasma" aria-hidden="true" />
            <img
              src="/images/chapter-sphere.webp"
              alt="IEEE IES and PES ENET'Com SBJC glowing sphere"
              className="eq-2d-sphere-img"
            />
            <div className="eq-sphere-sheen" aria-hidden="true" />
          </div>
        </div>

        {/* Phase 1 UI */}
        <div ref={eqOverlayRef} className="hero3d-eq-overlay">
          <div className="eq-glass-badge liquid-glass-dark">
            <span>IEEE Tunisia Section · Region 8</span>
          </div>
          <h1 className="eq-title">
            <SplitText
              as="span"
              text="Where Vision Meets Execution"
              triggerOnScroll={false}
              stagger={0.06}
            />
          </h1>
          <p className="eq-caption">
            IEEE IES / PES ENET&apos;Com Student Branch Joint Chapter. Scroll as
            the hand reaches the sphere to enter our chapter world.
          </p>
          <div className="eq-scroll-cue">
            <span className="eq-cue-line" />
            <span>Scroll to dive</span>
          </div>
        </div>

        {/* Phase 2: Expanding Pure White Shine */}
        <div ref={portalRippleRef} className="hero3d-portal-ripple" aria-hidden="true" />

        {/* Team-section background layer revealed as extremities close around the arch */}
        <div ref={teamCloseBgRef} className="hero3d-team-close-bg" aria-hidden="true" />

        {/* Phase 3: Chapter Intro Stage -> Contracts into Centered Arch */}
        <div ref={whiteStageRef} className="hero3d-white-stage">
          <div ref={chapterItemsRef} className="chapter-arch-inner">
            <div className="chapter-reveal-item">
              <span className="section-label">Welcome to our chapter world</span>
            </div>
            <div className="chapter-reveal-item">
              <h2 className="chapter-intro-title">{CHAPTER_INFO.introTitle}</h2>
            </div>
            <div className="chapter-reveal-item">
              <p className="chapter-intro-body">{CHAPTER_INFO.introBody}</p>
            </div>
          </div>
        </div>

        {/* Phase 4: 4 Corner Callouts + Angled Callout Lines around the Arch */}
        <div ref={cornerStatsRef} className="arch-corner-stats">
          <div className="arch-stat arch-stat-tl">
            <div className="arch-stat-val">Technical activities</div>
            <div className="arch-stat-lbl">Hands-on engineering &amp; labs</div>
            <svg className="arch-line arch-line-tl" viewBox="0 0 180 60" aria-hidden="true">
              <polyline points="0,12 115,12 174,54" fill="none" stroke="currentColor" strokeWidth="1.2" />
              <circle cx="174" cy="54" r="3" fill="currentColor" />
            </svg>
          </div>

          <div className="arch-stat arch-stat-tr">
            <div className="arch-stat-val">Workshops</div>
            <div className="arch-stat-lbl">Skill-building sessions &amp; talks</div>
            <svg className="arch-line arch-line-tr" viewBox="0 0 180 60" aria-hidden="true">
              <polyline points="180,12 65,12 6,54" fill="none" stroke="currentColor" strokeWidth="1.2" />
              <circle cx="6" cy="54" r="3" fill="currentColor" />
            </svg>
          </div>

          <div className="arch-stat arch-stat-bl">
            <div className="arch-stat-val">Outreach initiatives</div>
            <div className="arch-stat-lbl">Campus &amp; industry impact</div>
            <svg className="arch-line arch-line-bl" viewBox="0 0 180 60" aria-hidden="true">
              <polyline points="0,48 115,48 174,6" fill="none" stroke="currentColor" strokeWidth="1.2" />
              <circle cx="174" cy="6" r="3" fill="currentColor" />
            </svg>
          </div>

          <div className="arch-stat arch-stat-br">
            <div className="arch-stat-val">Community events</div>
            <div className="arch-stat-lbl">R8 Tunisia Section &amp; branch</div>
            <svg className="arch-line arch-line-br" viewBox="0 0 180 60" aria-hidden="true">
              <polyline points="180,48 65,48 6,6" fill="none" stroke="currentColor" strokeWidth="1.2" />
              <circle cx="6" cy="6" r="3" fill="currentColor" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
