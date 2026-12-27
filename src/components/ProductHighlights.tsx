'use client';

import React from 'react';
import { ChevronRight } from 'lucide-react';
import { useLocale, useTranslations } from '../i18n/LocaleProvider';
import type { CalloutItem } from '../i18n/dictionaries';
import { trackEvent } from '../lib/analytics';

/** Delicate curved dashed callout arrows inspired by GutJoy's iconic product anatomy section. */
const CurvedArrowTopLeft: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 120 72" fill="none" aria-hidden="true" className={className}>
    <path
      d="M8 14 C48 8, 86 24, 108 60"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeDasharray="4 4"
    />
    <path
      d="M100 56 L109 62 L111 51"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const CurvedArrowTopRight: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 110 74" fill="none" aria-hidden="true" className={className}>
    <path
      d="M102 12 C62 12, 30 30, 14 64"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeDasharray="4 4"
    />
    <path
      d="M12 53 L13 65 L23 59"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const CurvedArrowMidRight: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 118 46" fill="none" aria-hidden="true" className={className}>
    <path
      d="M110 24 C74 10, 42 14, 12 28"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeDasharray="4 4"
    />
    <path
      d="M20 20 L10 29 L23 31"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const CurvedArrowBottomLeft: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 118 68" fill="none" aria-hidden="true" className={className}>
    <path
      d="M12 56 C48 56, 80 40, 104 14"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeDasharray="4 4"
    />
    <path
      d="M93 15 L105 13 L103 24"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ProductHighlights: React.FC = () => {
  const t = useTranslations('highlights');
  const { locale } = useLocale();
  const callouts = (t('callouts') as CalloutItem[]) || [];
  const [cReady, cCost, cMethane, cTaste] = callouts;

  return (
    <section
      id="highlights"
      aria-labelledby="highlights-heading"
      className="overflow-hidden bg-hifeed-canvas py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-6">
          {/* Left 60% visual anatomy stage with curved dashed callout arrows */}
          <div className="relative mx-auto aspect-[4/3] w-full max-w-[740px] lg:col-span-7">
            <img
              src="/images/product-scoop-callout.webp"
              alt={t('imageAlt') as string}
              width={1280}
              height={956}
              loading="lazy"
              decoding="async"
              className="h-full w-full scale-[0.82] select-none object-contain sm:scale-100"
            />

            {/* 1. Top-left callout */}
            {cReady && (
              <>
                <div className="absolute left-[2%] top-[4%] sm:left-[6%] sm:top-[8%]">
                  <span className="block font-display text-[11px] font-bold leading-tight text-hifeed-forest sm:text-sm md:text-base">
                    {cReady.line1}
                    <br />
                    <span className="font-medium text-hifeed-cta">{cReady.line2}</span>
                  </span>
                </div>
                <CurvedArrowTopLeft className="pointer-events-none absolute left-[25%] top-[14%] w-[15%] text-hifeed-cta/85 sm:left-[24%] sm:w-[16%]" />
              </>
            )}

            {/* 2. Top-right callout */}
            {cCost && (
              <>
                <div className="absolute right-[2%] top-[5%] text-right sm:right-[6%] sm:top-[11%]">
                  <span className="block font-display text-[11px] font-bold leading-tight text-hifeed-forest sm:text-sm md:text-base">
                    {cCost.line1}
                    <br />
                    <span className="font-medium text-hifeed-cta">{cCost.line2}</span>
                  </span>
                </div>
                <CurvedArrowTopRight className="pointer-events-none absolute right-[23%] top-[18%] w-[15%] text-hifeed-cta/85 sm:right-[25%] sm:w-[16%]" />
              </>
            )}

            {/* 3. Mid-right callout */}
            {cMethane && (
              <>
                <div className="absolute right-[1%] top-[42%] text-right sm:right-[4%] sm:top-[45%]">
                  <span className="block font-display text-[11px] font-bold leading-tight text-hifeed-forest sm:text-sm md:text-base">
                    {cMethane.line1}
                    <br />
                    <span className="font-medium text-hifeed-cta">{cMethane.line2}</span>
                  </span>
                </div>
                <CurvedArrowMidRight className="pointer-events-none absolute right-[23%] top-[46%] w-[14%] text-hifeed-cta/85 sm:right-[22%] sm:top-[47%] sm:w-[16%]" />
              </>
            )}

            {/* 4. Bottom-left callout */}
            {cTaste && (
              <>
                <div className="absolute bottom-[6%] left-[2%] sm:bottom-[12%] sm:left-[6%]">
                  <span className="block font-display text-[11px] font-bold leading-tight text-hifeed-forest sm:text-sm md:text-base">
                    {cTaste.line1}
                    <br />
                    <span className="font-medium text-hifeed-cta">{cTaste.line2}</span>
                  </span>
                </div>
                <CurvedArrowBottomLeft className="pointer-events-none absolute bottom-[14%] left-[25%] w-[15%] text-hifeed-cta/85 sm:bottom-[16%] sm:w-[16%]" />
              </>
            )}
          </div>

          {/* Right 40% crisp headline + 1-sentence caption + CTA */}
          <div className="text-center lg:col-span-5 lg:pl-4 lg:text-left">
            <h2
              id="highlights-heading"
              className="font-display text-3xl font-bold leading-[1.05] tracking-[-0.025em] text-hifeed-ink sm:text-4xl lg:text-5xl"
            >
              <span className="block">{t('headingLine1') as string}</span>
              <span className="block text-hifeed-cta">{t('headingLine2') as string}</span>
            </h2>

            <p className="mx-auto mt-4 max-w-[40ch] text-base leading-relaxed text-hifeed-muted sm:text-lg lg:mx-0">
              {t('body') as string}
            </p>

            <div className="mt-7">
              <a
                href="#consultation"
                onClick={() => trackEvent('cta_click', { locale, location: 'highlights' })}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-hifeed-cta px-7 py-3 text-sm font-semibold text-white transition-all hover:bg-hifeed-forest active:scale-[0.98] sm:text-base"
              >
                <span>{t('cta') as string}</span>
                <ChevronRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductHighlights;
