/**
 * Scroll-scrubbed image sequence on a canvas (scroll-motion-hero skill).
 *
 * Feed it the frames and the data module written by `make_frames.py build`:
 *   import { FRAME_COUNT, CAMERA, TIMELINE } from './sequence-data';
 *   const seq = await ScrollSequence.create(hostEl, { base: '/hero-seq/m/', count: FRAME_COUNT, camera: CAMERA, timeline: TIMELINE });
 *   // from a ScrollTrigger onUpdate (or any scroll handler): seq.setProgress(0..1)
 *
 * Why it is built this way (each item fixed a visible problem):
 *  - Draw the NEAREST frame, never a blend of two: blending two positions of a moving product shows a double image.
 *  - Use every source frame (24fps). 8-12fps looked choppy, and blending to hide that caused the double image.
 *  - Scroll is paced by visual motion (TIMELINE), not video time: AI video motion is very uneven
 *    (a lift can be 20x faster than the still start), so a time mapping crawls, then jumps.
 *  - Frame-rate independent exponential easing toward the scroll position: smooth on 60Hz and 120Hz, wheel or touch.
 *  - Frames near the current one are kept as decoded ImageBitmaps, so a draw never waits on a decode (iOS).
 *  - Virtual camera (CAMERA): zoom in on the still product, pull back while it moves; never clips it.
 *  - Canvas is opaque (alpha:false) and DPR is capped at 2.
 * Frames load after first paint, coarse to fine, so scrubbing works before everything has arrived.
 */

export interface SequenceConfig {
  /** Folder URL ending in '/', frames named 001.webp, 002.webp, ... */
  base: string;
  count: number;
  /** Per frame [centre x, centre y, zoom]; omit for no camera. */
  camera?: [number, number, number][];
  /** Per frame scroll progress 0..1 at which it is reached; omit for a time mapping. */
  timeline?: number[];
  /** Easing time constant in seconds (0.08-0.12 feels right). */
  easeTau?: number;
}

const WARM_RADIUS = 10; // decoded bitmaps kept ahead/behind (each ~1.5MB of memory at ~600px)
const KEEP_RADIUS = 18;

/** Phones get the lighter frame set. */
export function isSmallScreen(): boolean {
  return window.matchMedia('(max-width: 767px), (pointer: coarse)').matches;
}

/** Reduced-motion and data-saver users keep the static poster. */
export function canAnimateSequence(): boolean {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
  return !nav.connection?.saveData;
}

function loadOrder(count: number): number[] {
  const order: number[] = [0, count - 1];
  const seen = new Set(order);
  for (let step = 16; step >= 1; step = Math.floor(step / 2)) {
    for (let i = 0; i < count; i += step) {
      if (!seen.has(i)) {
        seen.add(i);
        order.push(i);
      }
    }
    if (step === 1) break;
  }
  return order;
}

export class ScrollSequence {
  private canvas = document.createElement('canvas');
  private ctx: CanvasRenderingContext2D;
  private frames: (HTMLImageElement | null)[];
  private bitmaps = new Map<number, ImageBitmap>();
  private pending = new Set<number>();
  private target = 0;
  private current = 0;
  private raf = 0;
  private last = 0;
  private drawn = -1;
  private disposed = false;
  private resizeObs: ResizeObserver;

  private constructor(
    private host: HTMLElement,
    private cfg: SequenceConfig,
  ) {
    this.ctx = this.canvas.getContext('2d', { alpha: false })!;
    this.frames = new Array(cfg.count).fill(null);
    this.canvas.style.cssText = 'width:100%;height:100%;display:block';
    this.canvas.setAttribute('aria-hidden', 'true');
    host.appendChild(this.canvas);
    this.resizeObs = new ResizeObserver(() => this.resize());
    this.resizeObs.observe(host);
    this.resize();
  }

  /** Resolves once frame 1 is decoded, so the canvas can replace the poster without a flash. */
  static async create(host: HTMLElement, cfg: SequenceConfig): Promise<ScrollSequence> {
    const seq = new ScrollSequence(host, cfg);
    await seq.load(0);
    seq.draw(true);
    void seq.loadRest();
    return seq;
  }

  setProgress(p: number) {
    this.target = Math.min(1, Math.max(0, p));
    if (!this.raf) {
      this.last = performance.now();
      this.raf = requestAnimationFrame(this.tick);
    }
  }

  dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.raf);
    this.resizeObs.disconnect();
    this.bitmaps.forEach((b) => b.close());
    this.bitmaps.clear();
    this.canvas.remove();
  }

  private url(i: number) {
    return `${this.cfg.base}${String(i + 1).padStart(3, '0')}.webp`;
  }

  private async load(i: number) {
    if (this.frames[i]) return;
    const img = new Image();
    img.decoding = 'async';
    img.src = this.url(i);
    try {
      await img.decode();
      this.frames[i] = img;
    } catch {
      /* missing frame: neighbours cover for it */
    }
  }

  private async loadRest() {
    const queue = loadOrder(this.cfg.count).slice(1);
    const worker = async () => {
      while (queue.length && !this.disposed) {
        await this.load(queue.shift()!);
        this.draw(true); // a closer frame may have arrived
      }
    };
    await Promise.all(Array.from({ length: 6 }, worker));
  }

  private tick = (now: number) => {
    this.raf = 0;
    if (this.disposed) return;
    const dt = Math.min(0.1, Math.max(0, (now - this.last) / 1000));
    this.last = now;
    this.current += (this.target - this.current) * (1 - Math.exp(-dt / (this.cfg.easeTau ?? 0.1)));
    if (Math.abs(this.target - this.current) < 0.0003) this.current = this.target;
    this.draw(false);
    if (this.current !== this.target) this.raf = requestAnimationFrame(this.tick);
  };

  private resize() {
    const { clientWidth: w, clientHeight: h } = this.host;
    if (!w || !h) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.round(w * dpr);
    this.canvas.height = Math.round(h * dpr);
    this.draw(true);
  }

  /** Fractional frame index for a scroll progress (binary search over the motion-paced timeline). */
  private position(p: number): number {
    const t = this.cfg.timeline?.length === this.cfg.count ? this.cfg.timeline : null;
    if (!t) return p * (this.cfg.count - 1);
    let lo = 0;
    let hi = t.length - 1;
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      if (t[mid] <= p) lo = mid;
      else hi = mid;
    }
    const span = t[hi] - t[lo];
    return lo + (span > 0 ? (p - t[lo]) / span : 0);
  }

  private nearest(i: number): number {
    for (let d = 0; d < this.cfg.count; d++) {
      if (this.frames[i - d]) return i - d;
      if (this.frames[i + d]) return i + d;
    }
    return -1;
  }

  private warm(i: number) {
    if (typeof createImageBitmap !== 'function') return;
    for (const [k, b] of this.bitmaps) {
      if (Math.abs(k - i) > KEEP_RADIUS) {
        b.close();
        this.bitmaps.delete(k);
      }
    }
    for (let d = 0; d <= WARM_RADIUS; d++) {
      for (const k of d ? [i + d, i - d] : [i]) {
        const img = this.frames[k];
        if (!img || this.bitmaps.has(k) || this.pending.has(k)) continue;
        this.pending.add(k);
        createImageBitmap(img)
          .then((b) => {
            this.pending.delete(k);
            if (this.disposed || Math.abs(k - this.drawn) > KEEP_RADIUS) b.close();
            else this.bitmaps.set(k, b);
          })
          .catch(() => this.pending.delete(k));
      }
    }
  }

  private draw(force: boolean) {
    const i = Math.round(this.position(this.current));
    if (!force && i === this.drawn) return;
    const j = this.nearest(i);
    if (j < 0) return;
    this.drawn = i;
    this.warm(i);
    const img = this.frames[j]!;
    const src: CanvasImageSource = this.bitmaps.get(j) ?? img;
    const [cx, cy, z] = this.cfg.camera?.[j] ?? [0.5, 0.5, 1];
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    const sw = iw / z;
    const sh = ih / z;
    const { width: W, height: H } = this.canvas;
    this.ctx.imageSmoothingQuality = 'high';
    this.ctx.drawImage(src, cx * iw - sw / 2, cy * ih - sh / 2, sw, sh, 0, 0, W, H);
  }
}
