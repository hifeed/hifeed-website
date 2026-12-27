'use client';

import React, { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { useLocale, useTranslations } from '../i18n/LocaleProvider';
import { canAnimateSequence, isSmallScreen, ScrollSequence } from '../hero/ScrollSequence';
import { CAMERA, FRAME_COUNT, TIMELINE } from '../hero/sequence-data';
import { trackEvent } from '../lib/analytics';

const POSTER_SRC = '/images/hero-product-poster.webp';

const Hero: React.FC = () => {
  const t = useTranslations('hero');
  const { locale } = useLocale();

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const posterRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const host = canvasHostRef.current;
    const poster = posterRef.current;
    if (!section || !stage || !host || !poster) return;
    if (!canAnimateSequence()) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    const mountSequence = async () => {
      try {
        const [{ gsap }, { ScrollTrigger }] = await Promise.all([
          import('gsap'),
          import('gsap/ScrollTrigger'),
        ]);
        if (cancelled) return;

        gsap.registerPlugin(ScrollTrigger);
        ScrollTrigger.config({ ignoreMobileResize: true });

        const base = isSmallScreen() ? '/hero-product-seq/m/' : '/hero-product-seq/d/';
        const seq = await ScrollSequence.create(host, {
          base,
          count: FRAME_COUNT,
          timeline: TIMELINE,
          camera: CAMERA,
        });
        if (cancelled) {
          seq.dispose();
          return;
        }
        poster.style.opacity = '0';

        const mm = gsap.matchMedia();

        // Desktop: pin the full hero so copy stays anchored beside the orbiting sack
        mm.add('(min-width: 1024px)', () => {
          ScrollTrigger.create({
            trigger: section,
            start: 'top top',
            end: () => `+=${Math.round(window.innerHeight * 1.15)}`,
            pin: true,
            scrub: true,
            invalidateOnRefresh: true,
            onUpdate: (self) => seq.setProgress(self.progress),
          });
        });

        // Mobile: text scrolls naturally first, then stage pins dead-center for smooth thumb scrub
        mm.add('(max-width: 1023px)', () => {
          ScrollTrigger.create({
            trigger: stage,
            start: 'center center',
            end: () => `+=${Math.round(window.innerHeight * 1.1)}`,
            pin: true,
            scrub: true,
            invalidateOnRefresh: true,
            onUpdate: (self) => seq.setProgress(self.progress),
          });
        });

        cleanup = () => {
          mm.revert();
          seq.dispose();
        };
      } catch {
        // Static poster stays visible seamlessly
      }
    };

    const ric = window.requestIdleCallback;
    let idleId: number | undefined;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    if (typeof ric === 'function') {
      idleId = ric(() => void mountSequence(), { timeout: 900 });
    } else {
      timeoutId = setTimeout(() => void mountSequence(), 120);
    }

    return () => {
      cancelled = true;
      if (idleId !== undefined && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId !== undefined) clearTimeout(timeoutId);
      cleanup?.();
    };
  }, []);

  const titleTemplate = (t('title') as string) || 'Complete Feed. {highlight}';
  const highlight = (t('highlight') as string) || 'Better Margin.';
  const [beforeHighlight, afterHighlight] = titleTemplate.split('{highlight}');

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[calc(100dvh-1rem)] items-center overflow-x-clip bg-hifeed-canvas pb-6 pt-20 md:pt-24"
    >
      <div id="hero-top-sentinel" aria-hidden="true" className="pointer-events-none absolute top-0 h-1 w-full" />

      <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-4">
          {/* Copy column: max 3 crisp elements (headline, 1-line subtitle, CTAs) */}
          <div className="relative z-10 lg:col-span-5">
            <h1
              id="hero-heading"
              className="font-display text-[40px] font-bold leading-[1.03] tracking-[-0.03em] text-hifeed-ink sm:text-[52px] lg:text-[56px] xl:text-[64px]"
            >
              <span className="block">{beforeHighlight.trim()}</span>
              <span className="block text-hifeed-cta">
                {highlight}
                {afterHighlight}
              </span>
            </h1>

            <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-hifeed-muted sm:text-lg lg:mt-5">
              {t('subtitle') as string}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-8">
              <a
                href="#consultation"
                onClick={() => trackEvent('cta_click', { locale, location: 'hero_primary' })}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-hifeed-cta px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-hifeed-forest active:scale-[0.98] sm:text-base"
              >
                <span>{t('primaryCta') as string}</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </a>

              <a
                href="#products"
                onClick={() => trackEvent('cta_click', { locale, location: 'hero_secondary' })}
                className="inline-flex items-center whitespace-nowrap rounded-full border border-hifeed-forest/25 bg-white/75 px-6 py-3.5 text-sm font-semibold text-hifeed-forest transition-colors hover:border-hifeed-forest hover:bg-white active:scale-[0.98] sm:text-base"
              >
                {t('secondaryCta') as string}
              </a>
            </div>
          </div>

          {/* Dominant 3D product stage (seamless #F4F7F5, zero box frame) */}
          <div className="relative lg:col-span-7">
            <div
              ref={stageRef}
              className="relative mx-auto aspect-[960/679] w-full max-w-[780px] select-none bg-hifeed-canvas"
            >
              <img
                ref={posterRef}
                src={POSTER_SRC}
                alt={t('imageAlt') as string}
                width={960}
                height={679}
                fetchPriority="high"
                decoding="async"
                className="absolute inset-0 h-full w-full object-contain transition-opacity duration-200"
              />
              <div ref={canvasHostRef} className="absolute inset-0 h-full w-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
