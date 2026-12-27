import { describe, expect, it, vi } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { canAnimateSequence } from '@/hero/ScrollSequence';
import { CAMERA, FRAME_COUNT, TIMELINE } from '@/hero/sequence-data';

describe('Hero 3D Exploded Pellet Sequence Integrity & Guardrails', () => {
  it('has matching FRAME_COUNT, CAMERA, monotonic TIMELINE, and all desktop/mobile WebP frames on disk', () => {
    expect(FRAME_COUNT).toBeGreaterThanOrEqual(40);
    expect(CAMERA).toHaveLength(FRAME_COUNT);
    expect(TIMELINE).toHaveLength(FRAME_COUNT);
    expect(TIMELINE[0]).toBe(0);
    expect(TIMELINE[FRAME_COUNT - 1]).toBe(1);

    for (let i = 1; i < TIMELINE.length; i++) {
      expect(TIMELINE[i]).toBeGreaterThanOrEqual(TIMELINE[i - 1]);
    }

    const root = process.cwd();
    expect(fs.existsSync(path.join(root, 'public/images/hero-pellet-poster.webp'))).toBe(true);
    expect(fs.existsSync(path.join(root, 'public/images/hero-pellet-exploded.webp'))).toBe(true);
    for (let i = 1; i <= FRAME_COUNT; i++) {
      const name = `${String(i).padStart(3, '0')}.webp`;
      expect(fs.existsSync(path.join(root, 'public/hero-pellet-seq/d', name))).toBe(true);
      expect(fs.existsSync(path.join(root, 'public/hero-pellet-seq/m', name))).toBe(true);
    }
  });

  it('disables scroll sequence when prefers-reduced-motion is reduce', () => {
    vi.spyOn(window, 'matchMedia').mockImplementation((query) => ({
      matches: query.includes('prefers-reduced-motion'),
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));
    expect(canAnimateSequence()).toBe(false);
  });

  it('disables scroll sequence when Save-Data is enabled', () => {
    vi.spyOn(window, 'matchMedia').mockImplementation((query) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));
    Object.defineProperty(navigator, 'connection', {
      configurable: true,
      value: { saveData: true },
    });
    expect(canAnimateSequence()).toBe(false);
    Object.defineProperty(navigator, 'connection', {
      configurable: true,
      value: { saveData: false },
    });
    expect(canAnimateSequence()).toBe(true);
  });
});
