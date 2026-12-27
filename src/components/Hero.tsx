'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Leaf, Flame, ShieldCheck } from 'lucide-react';
import { useLocale, useTranslations } from '../i18n/LocaleProvider';
import type { FormulaLayerItem } from '../i18n/dictionaries';
import { canAnimateSequence, isSmallScreen, ScrollSequence } from '../hero/ScrollSequence';
import { CAMERA, FRAME_COUNT, TIMELINE } from '../hero/sequence-data';
import { trackEvent } from '@/lib/analytics';

const LAYER_ICONS = [Leaf, Flame, ShieldCheck] as const;
const LAYER_TARGET_PROGRESS = [0.22, 0.58, 1.0] as const;

const Hero: React.FC = () => {
  const t = useTranslations('hero');
  const { locale } = useLocale();
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const seqRef = useRef<ScrollSequence | null>(null);

  const [live, setLive] = useState(false);
  const [reducedStatic, setReducedStatic] = useState(false);
  const [activeLayer, setActiveLayer] = useState(0);

  const layers = (t('formulaLayers') as FormulaLayerItem[]) || [];
  const rawTitle = (t('title') as string) || '';
  const [pre, post] = rawTitle.split('{highlight}');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!canAnimateSequence()) {
      setReducedStatic(true);
      setActiveLayer(2);
      return;
    }

    let disposed = false;
    let cleanup = () => {};
    const scheduleIdle =
      typeof window.requestIdleCallback === 'function'
        ? (cb: () => void) => window.requestIdleCallback(cb, { timeout: 900 })
        : (cb: () => void) => window.setTimeout(cb, 180);

    const idleId = scheduleIdle(async () => {
      try {
        const [{ gsap }, { ScrollTrigger }] = await Promise.all([
          import('gsap'),
          import('gsap/ScrollTrigger'),
        ]);
        const section = sectionRef.current;
        const stage = stageRef.current;
        const host = hostRef.current;
        if (disposed || !section || !stage || !host) return;

        gsap.registerPlugin(ScrollTrigger);
        ScrollTrigger.config({ ignoreMobileResize: true });

        const seq = await ScrollSequence.create(host, {
          base: isSmallScreen() ? '/hero-pellet-seq/m/' : '/hero-pellet-seq/d/',
          count: FRAME_COUNT,
          camera: CAMERA,
          timeline: TIMELINE,
          easeTau: 0.09,
        });
        if (disposed) {
          seq.dispose();
          return;
        }
        seqRef.current = seq;
        setLive(true);

        const onUpdate = (self: { progress: number }) => {
          seq.setProgress(self.progress);
          const idx = self.progress < 0.34 ? 0 : self.progress < 0.68 ? 1 : 2;
          setActiveLayer((prev) => (prev === idx ? prev : idx));
        };

        const mm = gsap.matchMedia();
        mm.add('(min-width: 1024px)', () => {
          ScrollTrigger.create({
            trigger: section,
            start: () => (section.offsetHeight > window.innerHeight ? 'bottom bottom' : 'top top'),
            end: () => `+=${Math.round(window.innerHeight * 1.15)}`,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate,
          });
        });

        mm.add('(max-width: 1023px)', () => {
          ScrollTrigger.create({
            trigger: stage,
            start: () => {
              const centre = stage.getBoundingClientRect().top + window.scrollY + stage.offsetHeight / 2;
              return Math.max(0, Math.round(centre - window.innerHeight / 2));
            },
            end: () => `+=${Math.round(window.innerHeight * 1.1)}`,
            pin: stage,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate,
          });
        });

        ScrollTrigger.refresh();
        cleanup = () => {
          mm.revert();
          seq.dispose();
          seqRef.current = null;
        };
      } catch {
        setReducedStatic(true);
      }
    });

    return () => {
      disposed = true;
      if (typeof window.cancelIdleCallback === 'function') {
        try {
          window.cancelIdleCallback(idleId as number);
        } catch {
          // ignore
        }
      } else {
        window.clearTimeout(idleId as number);
      }
      cleanup();
    };
  }, []);

  const handleLayerSelect = (idx: number) => {
    setActiveLayer(idx);
    const targetP = LAYER_TARGET_PROGRESS[idx] ?? 1;
    seqRef.current?.setProgress(targetP);
    const layer = layers[idx];
    if (layer) {
      trackEvent('pellet_layer_explore', { locale, layer_id: layer.id });
    }
  };

  const activeData = layers[activeLayer] ?? layers[0];

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative flex min-h-[calc(100dvh-4rem)] flex-col justify-center overflow-hidden bg-[#F4F7F5] pb-12 pt-8 lg:pb-14 lg:pt-10"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left column: Max 4 concise text elements (Eyebrow, Headline, Subtext, Dual CTA) */}
        <div className="relative z-10 lg:col-span-5">
          <p className="inline-flex items-center rounded-full bg-hifeed-mint-soft px-3.5 py-1.5 text-xs font-semibold tracking-wide text-hifeed-pine">
            {t('badge') as string}
          </p>

          <h1
            id="hero-heading"
            className="mt-5 font-display text-4xl font-bold leading-[1.06] tracking-tight text-hifeed-ink sm:text-5xl lg:text-[3.35rem]"
            style={{ textWrap: 'balance' }}
          >
            {pre}
            <span className="text-hifeed-green">{t('highlight') as string}</span>
            {post}
          </h1>

          <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-hifeed-muted sm:text-lg">
            {t('description') as string}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#consultation"
              onClick={() => trackEvent('cta_click', { locale, location: 'hero', track: 'buy_sample' })}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-hifeed-cta px-6 py-3.5 text-sm font-semibold text-white shadow-mineral transition hover:bg-hifeed-cta-hover active:scale-[0.98]"
            >
              <span>{t('primaryCta') as string}</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </a>
            <Link
              href="/mrv"
              onClick={() => trackEvent('mrv_report_open', { locale, location: 'hero' })}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-hifeed-cta bg-white px-6 py-3.5 text-sm font-semibold text-hifeed-cta transition hover:bg-hifeed-mint-soft active:scale-[0.98]"
            >
              <span>{t('secondaryCta') as string}</span>
            </Link>
          </div>
        </div>

        {/* Right column: Seamless #F4F7F5 3D Exploded Pellet Canvas + Interactive Formula Layer Inspector */}
        <div className="relative lg:col-span-7">
          <div ref={stageRef} className="relative mx-auto w-full max-w-[680px]">
            <div className="relative aspect-[960/694] w-full bg-[#F4F7F5]">
              {/* LCP-safe static poster (or opened exploded image if reduced motion / Save-Data) */}
              <img
                src={reducedStatic ? '/images/hero-pellet-exploded.webp' : '/images/hero-pellet-poster.webp'}
                alt={
                  locale === 'id'
                    ? 'Anatomi 3D pelet pakan sapi lengkap HiFeed berbasis Indigofera yang menekan metana 50 persen'
                    : '3D cutaway anatomy of HiFeed Indigofera complete cattle feed pellet reducing methane by 50 percent'
                }
                width={960}
                height={694}
                fetchPriority="high"
                className={`h-full w-full object-contain ${live ? 'invisible' : ''}`}
              />
              <div
                ref={hostRef}
                className={`absolute inset-0 ${live ? '' : 'invisible'}`}
                aria-hidden="true"
              />
            </div>

            {/* Interactive Formula Breakdown Controls (synced with scroll & clickable) */}
            {layers.length > 0 && (
              <div className="mt-3 rounded-2xl border border-hifeed-border bg-white/95 p-3.5 shadow-mineral backdrop-blur-sm">
                <div
                  className="grid grid-cols-1 gap-2 sm:grid-cols-3"
                  role="tablist"
                  aria-label={locale === 'id' ? 'Lapisan formula pelet HiFeed' : 'HiFeed pellet formula layers'}
                >
                  {layers.map((layer, idx) => {
                    const Icon = LAYER_ICONS[idx % LAYER_ICONS.length];
                    const selected = activeLayer === idx;
                    return (
                      <button
                        key={layer.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => handleLayerSelect(idx)}
                        className={`flex items-start gap-2.5 rounded-xl border p-2.5 text-left transition ${
                          selected
                            ? 'border-hifeed-cta bg-hifeed-mint-soft/70 text-hifeed-ink'
                            : 'border-transparent bg-hifeed-canvas/70 text-hifeed-muted hover:border-hifeed-border hover:text-hifeed-ink'
                        }`}
                      >
                        <Icon
                          className={`mt-0.5 h-4 w-4 shrink-0 ${selected ? 'text-hifeed-cta' : 'text-hifeed-muted'}`}
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <div className="font-mono text-xs font-semibold tabular-nums text-hifeed-cta">
                            {layer.metric}
                          </div>
                          <div className="mt-0.5 truncate text-xs font-semibold text-hifeed-ink">
                            {layer.label}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
                {activeData && (
                  <p className="mt-2.5 border-t border-hifeed-border/70 pt-2.5 text-xs leading-relaxed text-hifeed-muted sm:text-sm">
                    <span className="font-semibold text-hifeed-ink">{activeData.label}: </span>
                    {activeData.detail}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
