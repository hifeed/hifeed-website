'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useTranslations } from '../i18n/LocaleProvider';
import type { SolutionStageItem } from '../i18n/dictionaries';

const STAGE_IMAGES = [
  {
    src: '/images/stage1-indigofera-field.webp',
    alt: 'Regenerative Indigofera zollingeriana and Hybrid Napier carbon bank plantation in West Java',
  },
  {
    src: '/images/stage2-indigofera-specimen.webp',
    alt: 'Botanical specimen of Indigofera leguminous roots and dark Indonesian volcanic soil',
  },
  {
    src: '/images/stage3-sustainable-farm.webp',
    alt: 'Healthy tropical beef cattle eating dark-green HiFeed complete feed pellets in sunlit barn',
  },
] as const;

const Solution: React.FC = () => {
  const t = useTranslations('solution');
  const reduce = useReducedMotion();
  const stages = (t('stages') as SolutionStageItem[]) || [];
  const [activeStage, setActiveStage] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const nodes = stepRefs.current.filter((n): n is HTMLDivElement => n !== null);
    if (!nodes.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-stage-index'));
            if (!Number.isNaN(idx)) setActiveStage(idx);
          }
        });
      },
      { rootMargin: '-32% 0px -48% 0px', threshold: 0.15 },
    );

    nodes.forEach((n) => obs.observe(n));
    return () => obs.disconnect();
  }, [stages.length]);

  const currentImg = STAGE_IMAGES[activeStage] ?? STAGE_IMAGES[0];
  const currentStage = stages[activeStage] ?? stages[0];

  return (
    <section id="solution" aria-labelledby="solution-heading" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Eyebrow #2 of max 3 */}
        <div className="max-w-2xl">
          <p className="inline-flex items-center rounded-full bg-hifeed-mint-soft px-3.5 py-1.5 text-xs font-semibold text-hifeed-pine">
            {t('badge') as string}
          </p>
          <h2
            id="solution-heading"
            className="mt-4 font-display text-3xl font-bold tracking-tight text-hifeed-ink sm:text-4xl lg:text-5xl"
          >
            {t('titleA') as string}{' '}
            <span className="text-hifeed-cta">{t('titleB') as string}</span>
          </h2>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-hifeed-muted sm:text-lg">
            {t('subtitle') as string}
          </p>
        </div>

        {/* Sticky 2-column Scrollytelling on Desktop, clean stacked cards on Mobile */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="space-y-6 lg:col-span-5">
            {stages.map((stage, idx) => {
              const isActive = activeStage === idx;
              const img = STAGE_IMAGES[idx] ?? STAGE_IMAGES[0];
              return (
                <div
                  key={stage.step}
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  data-stage-index={idx}
                  onClick={() => setActiveStage(idx)}
                  className={`cursor-pointer rounded-2xl border p-6 transition-all ${
                    isActive
                      ? 'border-hifeed-cta bg-hifeed-canvas shadow-mineral'
                      : 'border-hifeed-border bg-white hover:border-hifeed-cta/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-hifeed-cta">
                      {stage.step} · {stage.tag}
                    </span>
                    <span className="font-mono text-sm font-semibold tabular-nums text-hifeed-pine">
                      {stage.metricValue}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold text-hifeed-ink sm:text-2xl">
                    {stage.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-hifeed-muted sm:text-base">
                    {stage.description}
                  </p>
                  <p className="mt-3 border-t border-hifeed-border/70 pt-3 text-xs font-medium text-hifeed-pine">
                    {stage.metricLabel}
                  </p>

                  {/* Explicit mobile inline photo per stage */}
                  <div className="mt-4 overflow-hidden rounded-xl border border-hifeed-border lg:hidden">
                    <img
                      src={img.src}
                      alt={img.alt}
                      width={800}
                      height={600}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Desktop sticky visual stage + Live Enteric Methane Comparison Card */}
          <div className="hidden lg:sticky lg:top-24 lg:col-span-7 lg:block">
            <div className="overflow-hidden rounded-2xl border border-hifeed-border bg-hifeed-canvas shadow-mineral-lg">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-hifeed-canvas">
                <motion.img
                  key={currentImg.src}
                  src={currentImg.src}
                  alt={currentImg.alt}
                  width={1200}
                  height={900}
                  initial={reduce ? false : { opacity: 0.35, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full w-full object-cover"
                />
              </div>
              {currentStage && (
                <div className="flex items-center justify-between gap-4 border-t border-hifeed-border bg-white px-6 py-4">
                  <div>
                    <div className="text-xs font-semibold text-hifeed-muted">{currentStage.tag}</div>
                    <div className="text-sm font-semibold text-hifeed-ink">{currentStage.metricLabel}</div>
                  </div>
                  <div className="font-mono text-2xl font-bold tabular-nums text-hifeed-cta">
                    {currentStage.metricValue}
                  </div>
                </div>
              )}
            </div>

            {/* Enteric Methane Factor Scientific Comparison (FAO GLEAM vs HiFeed) */}
            <div className="mt-6 rounded-2xl border border-hifeed-border bg-hifeed-canvas p-6">
              <h3 className="text-sm font-bold text-hifeed-ink">
                {t('entericCompareTitle') as string}
              </h3>
              <div className="mt-4 space-y-3.5">
                <div>
                  <div className="flex items-baseline justify-between text-xs font-medium text-hifeed-muted">
                    <span>{t('entericBaselineLabel') as string}</span>
                    <span className="font-mono font-semibold tabular-nums text-hifeed-ink">
                      1.01 {t('entericUnit') as string}
                    </span>
                  </div>
                  <div className="mt-1.5 h-3 w-full rounded-full bg-hifeed-border/70">
                    <div className="h-full w-full rounded-full bg-hifeed-muted/55" />
                  </div>
                </div>
                <div>
                  <div className="flex items-baseline justify-between text-xs font-semibold text-hifeed-pine">
                    <span>{t('entericProjectLabel') as string}</span>
                    <span className="font-mono font-bold tabular-nums text-hifeed-cta">
                      0.597 {t('entericUnit') as string}
                    </span>
                  </div>
                  <div className="mt-1.5 h-3 w-full rounded-full bg-hifeed-border/70">
                    <div className="h-full w-[59%] rounded-full bg-hifeed-cta" />
                  </div>
                </div>
              </div>
              <p className="mt-3 text-xs text-hifeed-muted">{t('entericNote') as string}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Solution;
