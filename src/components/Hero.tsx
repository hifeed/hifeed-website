'use client';

import React, { useEffect, useRef } from 'react';
import { ChevronRight } from 'lucide-react';
import { useLocale, useTranslations } from '../i18n/LocaleProvider';
import { canAnimateSequence, isSmallScreen, ScrollSequence } from '../hero/ScrollSequence';
import { CAMERA, FRAME_COUNT, TIMELINE } from '../hero/sequence-data';
import { trackEvent } from '../lib/analytics';
import { HERO_PRIMARY_CTA_ID } from '../lib/heroCta';

const POSTER_SRC = '/images/hero-product-poster.webp';

const Hero: React.FC = () => {
  const t = useTranslations('hero');
  const { locale } = useLocale();

  const sectionRef = useRef<HTMLElement>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const posterRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const mobileTrack = mobileTrackRef.current;
    const host = canvasHostRef.current;
    const poster = posterRef.current;
    if (!section || !mobileTrack || !host || !poster) return;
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
          easeTau: 0.06,
        });
        if (cancelled) {
          seq.dispose();
          return;
        }
        poster.style.opacity = '0';

        const mm = gsap.matchMedia();

        // Pure native CSS position: sticky drives pinning on both desktop & mobile —
        // ScrollTrigger only maps scroll progress 0..1 with ZERO position:fixed jump or layout shift.
        mm.add('(min-width: 1024px)', () => {
          ScrollTrigger.create({
            trigger: section,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
            invalidateOnRefresh: true,
            onUpdate: (self) => seq.setProgress(self.progress),
          });
        });

        mm.add('(max-width: 1023px)', () => {
          ScrollTrigger.create({
            trigger: mobileTrack,
            start: 'top 35%',
            end: 'bottom 80%',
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

    // Start hydrating frames right after first paint so frames are cached before thumb scroll
    let rafId = 0;
    const timeoutId = setTimeout(() => {
      rafId = requestAnimationFrame(() => void mountSequence());
    }, 60);

    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
      if (rafId) cancelAnimationFrame(rafId);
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
      className="relative bg-hifeed-canvas lg:h-[185dvh]"
    >
      <div
        id="hero-top-sentinel"
        aria-hidden="true"
        className="pointer-events-none absolute top-0 h-1 w-full"
      />

      {/* Desktop: native CSS sticky 100dvh stage. Mobile: natural top-aligned copy + sticky product track below */}
      <div className="pt-20 lg:sticky lg:top-0 lg:flex lg:h-[100dvh] lg:items-center lg:pt-16">
        <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-4">
            {/* Copy column: max 3 crisp elements */}
            <div className="relative z-10 lg:col-span-5">
              <h1
                id="hero-heading"
                className="font-display text-[38px] font-bold leading-[1.03] tracking-[-0.03em] text-hifeed-ink sm:text-[50px] lg:text-[56px] xl:text-[64px]"
              >
                <span className="block">{beforeHighlight.trim()}{' '}</span>
                <span className="block text-hifeed-cta">
                  {highlight}
                  {afterHighlight}
                </span>
              </h1>

              <p className="mt-3.5 max-w-[44ch] text-base leading-relaxed text-hifeed-muted sm:text-lg lg:mt-5">
                {t('subtitle') as string}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8">
                <a
                  id={HERO_PRIMARY_CTA_ID}
                  href="#consultation"
                  onClick={() => trackEvent('cta_click', { locale, location: 'hero_primary' })}
                  className="inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap rounded-full bg-hifeed-cta px-7 py-3 text-sm font-semibold text-white transition-all hover:bg-hifeed-forest active:scale-[0.98] sm:text-base"
                >
                  <span>{t('primaryCta') as string}</span>
                  <ChevronRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                </a>

                <a
                  href="#products"
                  onClick={() => trackEvent('cta_click', { locale, location: 'hero_secondary' })}
                  className="inline-flex min-h-[46px] items-center whitespace-nowrap rounded-full border border-hifeed-forest/25 bg-white/80 px-6 py-3 text-sm font-semibold text-hifeed-forest transition-colors hover:border-hifeed-forest hover:bg-white active:scale-[0.98] sm:text-base"
                >
                  {t('secondaryCta') as string}
                </a>
              </div>
            </div>

            {/* Dominant 3D product stage: native CSS sticky track on mobile (0 pin-snap!), static inside desktop sticky */}
            <div
              ref={mobileTrackRef}
              className="relative h-[95dvh] sm:h-[105dvh] lg:col-span-7 lg:h-auto"
            >
              <div className="sticky top-[calc(50dvh-33vw)] mx-auto aspect-[900/637] w-full max-w-[760px] select-none bg-hifeed-canvas sm:top-[22dvh] lg:static">
                <img
                  ref={posterRef}
                  src={POSTER_SRC}
                  alt={t('imageAlt') as string}
                  width={900}
                  height={637}
                  fetchPriority="high"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-contain transition-opacity duration-150"
                />
                <div ref={canvasHostRef} className="absolute inset-0 h-full w-full" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
