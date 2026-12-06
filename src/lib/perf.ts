export function visibleLoop(
  el: Element,
  tick: (now: number) => void,
  rootMargin = '25% 0px'
): () => void {
  let rafId = 0;
  let running = false;

  const frame = (now: number) => {
    if (!running) return;
    tick(now);
    rafId = requestAnimationFrame(frame);
  };

  const start = () => {
    if (running) return;
    running = true;
    rafId = requestAnimationFrame(frame);
  };

  const stop = () => {
    running = false;
    cancelAnimationFrame(rafId);
  };

  const io = new IntersectionObserver(
    (entries) => {
      const entry = entries[entries.length - 1];
      if (entry.isIntersecting) start();
      else stop();
    },
    { rootMargin }
  );
  io.observe(el);

  return () => {
    io.disconnect();
    stop();
  };
}

export function whenNear(el: Element, cb: () => void, rootMargin = '150% 0px'): () => void {
  let done = false;
  const io = new IntersectionObserver(
    (entries) => {
      if (done) return;
      if (entries.some((e) => e.isIntersecting)) {
        done = true;
        io.disconnect();
        cb();
      }
    },
    { rootMargin }
  );
  io.observe(el);
  return () => {
    done = true;
    io.disconnect();
  };
}

const styleCache = new WeakMap<HTMLElement, Record<string, string>>();

export function setStyle(el: HTMLElement, prop: string, value: string): void {
  let cache = styleCache.get(el);
  if (!cache) {
    cache = {};
    styleCache.set(el, cache);
  }
  if (cache[prop] === value) return;
  cache[prop] = value;
  if (prop.startsWith('--')) el.style.setProperty(prop, value);
  else (el.style as unknown as Record<string, string>)[prop] = value;
}

export function frameBitmapSize(videoW: number, videoH: number, maxZoom = 1.15): [number, number] {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const coverScale = Math.max(
    window.screen.width / videoW,
    window.screen.height / videoH,
    window.innerWidth / videoW,
    window.innerHeight / videoH
  );
  const s = Math.min(1, coverScale * dpr * maxZoom);
  return [Math.max(1, Math.round(videoW * s)), Math.max(1, Math.round(videoH * s))];
}

export async function grabFrame(
  video: HTMLVideoElement,
  width: number,
  height: number
): Promise<ImageBitmap> {
  if (width >= video.videoWidth) return createImageBitmap(video);
  try {
    return await createImageBitmap(video, {
      resizeWidth: width,
      resizeHeight: height,
      resizeQuality: 'high',
    });
  } catch {
    return createImageBitmap(video);
  }
}

interface SectionBox {
  top: number;
  bottom: number;
}

let sectionCache: Record<string, SectionBox> | null = null;
let sectionWatchers = 0;
let sectionRo: ResizeObserver | null = null;
const invalidateSections = () => {
  sectionCache = null;
};

export function watchSections(): () => void {
  sectionWatchers++;
  if (sectionWatchers === 1) {
    window.addEventListener('resize', invalidateSections);
    window.addEventListener('load', invalidateSections);
    sectionRo = new ResizeObserver(invalidateSections);
    sectionRo.observe(document.body);
  }
  return () => {
    sectionWatchers--;
    if (sectionWatchers === 0) {
      window.removeEventListener('resize', invalidateSections);
      window.removeEventListener('load', invalidateSections);
      sectionRo?.disconnect();
      sectionRo = null;
    }
  };
}

export function sectionBox(id: string): SectionBox | null {
  if (!sectionCache) sectionCache = {};
  const hit = sectionCache[id];
  if (hit) return hit;
  const el = document.getElementById(id);
  if (!el) return null;
  const r = el.getBoundingClientRect();
  const box = { top: r.top + window.scrollY, bottom: r.bottom + window.scrollY };
  sectionCache[id] = box;
  return box;
}

export function idle(timeout = 120): Promise<void> {
  return new Promise((resolve) => {
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
    };
    if (w.requestIdleCallback) w.requestIdleCallback(() => resolve(), { timeout });
    else setTimeout(resolve, 16);
  });
}

export function visibleFrameCrop(fw: number, fh: number): [number, number, number, number] | null {
  const vw = window.innerWidth;
  const vh = Math.min(window.innerHeight, window.visualViewport?.height ?? window.innerHeight);
  if (vw / vh >= fw / fh) return null;
  const sw = Math.min(fw, Math.ceil((fh * vw * 1.06) / vh));
  if (sw >= fw * 0.92) return null;
  const sx = Math.floor((fw - sw) / 2);
  return [sx, 0, sw, fh];
}

export async function loadFrameSequence(
  folder: string,
  count: number,
  onFrame: (bmp: ImageBitmap, index: number) => void,
  isAlive: () => boolean,
  batch = 6
): Promise<void> {
  const url = (i: number) => `${folder}/${String(i).padStart(2, '0')}.webp`;
  let crop: [number, number, number, number] | null = null;
  const load = async (i: number) => {
    const res = await fetch(url(i));
    if (!res.ok) throw new Error(`frame ${i}`);
    const blob = await res.blob();
    if (crop) {
      try {
        return await createImageBitmap(blob, crop[0], crop[1], crop[2], crop[3]);
      } catch {
        return createImageBitmap(blob);
      }
    }
    return createImageBitmap(blob);
  };
  let first = await load(0);
  crop = visibleFrameCrop(first.width, first.height);
  if (crop) {
    try {
      const cut = await createImageBitmap(first, crop[0], crop[1], crop[2], crop[3]);
      first.close();
      first = cut;
    } catch {
      crop = null;
    }
  }
  onFrame(first, 0);
  for (let i = 1; i < count && isAlive(); i += batch) {
    const idx = Array.from({ length: Math.min(batch, count - i) }, (_, k) => i + k);
    const bmps = await Promise.all(idx.map(load));
    bmps.forEach((b, k) => {
      if (isAlive()) onFrame(b, idx[k]);
      else b.close();
    });
  }
}
