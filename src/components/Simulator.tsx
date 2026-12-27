'use client';

import React, { useMemo, useState } from 'react';
import { ChevronRight, Clock, Package, Wallet } from 'lucide-react';
import { useLocale, useTranslations } from '../i18n/LocaleProvider';
import { calculateFarmImpact, formatIdr, SIMULATOR_LIMITS } from '../lib/calculator';
import { trackEvent } from '../lib/analytics';

const Simulator: React.FC = () => {
  const t = useTranslations('simulator');
  const { locale } = useLocale();

  const [herdSize, setHerdSize] = useState(30);
  const [dailyFeedCostIdr, setDailyFeedCostIdr] = useState(35_000);
  const [dailyPrepHours, setDailyPrepHours] = useState(4);

  const result = useMemo(
    () => calculateFarmImpact({ herdSize, dailyFeedCostIdr, dailyPrepHours }),
    [herdSize, dailyFeedCostIdr, dailyPrepHours],
  );

  const handleApplyToForm = () => {
    trackEvent('calculator_used', { locale, herd_bucket: result.herdBucket });
    const summary =
      locale === 'id'
        ? `${result.herdSize} ekor · hemat ~${formatIdr(result.monthlySavingsIdr, 'id')}/bln · ~${result.monthlySacks50kg} karung 50 kg/bln`
        : `${result.herdSize} cattle · save ~${formatIdr(result.monthlySavingsIdr, 'en')}/mo · ~${result.monthlySacks50kg} sacks (50 kg)/mo`;

    window.dispatchEvent(
      new CustomEvent('hifeed:apply-simulation', {
        detail: {
          herdSize: String(result.herdSize),
          summary,
        },
      }),
    );

    const target = document.getElementById('consultation');
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="simulator"
      aria-labelledby="simulator-heading"
      className="bg-hifeed-canvas py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="simulator-heading"
            className="font-display text-3xl font-bold tracking-[-0.025em] text-hifeed-ink sm:text-4xl lg:text-5xl"
          >
            {t('title') as string}
          </h2>
          <p className="mt-2.5 text-base text-hifeed-muted sm:text-lg">
            {t('subtitle') as string}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Sliders */}
          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-hifeed-border bg-white p-5 shadow-mineral sm:gap-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex items-baseline justify-between gap-3">
                <label htmlFor="sim-herd" className="text-sm font-semibold text-hifeed-ink">
                  {t('herdLabel') as string}
                </label>
                <span className="shrink-0 whitespace-nowrap font-mono text-lg font-semibold text-hifeed-cta">
                  {result.herdSize.toLocaleString(locale === 'id' ? 'id-ID' : 'en-US')}{' '}
                  <span className="font-sans text-xs font-medium text-hifeed-muted">
                    {t('herdUnit') as string}
                  </span>
                </span>
              </div>
              <input
                id="sim-herd"
                type="range"
                min={SIMULATOR_LIMITS.herdMin}
                max={500}
                step={1}
                value={Math.min(500, herdSize)}
                onChange={(e) => setHerdSize(Number(e.target.value))}
                className="hifeed-range mt-1 w-full cursor-pointer"
              />
            </div>

            <div>
              <div className="flex items-baseline justify-between gap-3">
                <label htmlFor="sim-cost" className="text-sm font-semibold text-hifeed-ink">
                  {t('costLabel') as string}
                </label>
                <span className="shrink-0 whitespace-nowrap font-mono text-lg font-semibold text-hifeed-cta">
                  {formatIdr(result.dailyFeedCostIdr, locale)}
                </span>
              </div>
              <input
                id="sim-cost"
                type="range"
                min={SIMULATOR_LIMITS.costMin}
                max={100_000}
                step={2500}
                value={Math.min(100_000, dailyFeedCostIdr)}
                onChange={(e) => setDailyFeedCostIdr(Number(e.target.value))}
                className="hifeed-range mt-1 w-full cursor-pointer"
              />
            </div>

            <div>
              <div className="flex items-baseline justify-between gap-3">
                <label htmlFor="sim-hours" className="text-sm font-semibold text-hifeed-ink">
                  {t('hoursLabel') as string}
                </label>
                <span className="shrink-0 whitespace-nowrap font-mono text-lg font-semibold text-hifeed-cta">
                  {result.dailyPrepHours}{' '}
                  <span className="font-sans text-xs font-medium text-hifeed-muted">
                    {t('hoursUnit') as string}
                  </span>
                </span>
              </div>
              <input
                id="sim-hours"
                type="range"
                min={1}
                max={10}
                step={0.5}
                value={Math.min(10, dailyPrepHours)}
                onChange={(e) => setDailyPrepHours(Number(e.target.value))}
                className="hifeed-range mt-1 w-full cursor-pointer"
              />
            </div>

            <p className="text-xs text-hifeed-muted">{t('disclaimer') as string}</p>
          </div>

          {/* Crisp deep-forest result panel */}
          <div className="flex flex-col justify-between rounded-2xl bg-hifeed-forest p-6 text-white sm:p-8 lg:col-span-5">
            <div className="space-y-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-emerald-200/90">
                  <Wallet className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                  <span>{t('monthlySavingsLabel') as string}</span>
                </div>
                <p className="mt-2 font-mono text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  {formatIdr(result.monthlySavingsIdr, locale)}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-white/15 pt-5">
                <div className="flex flex-col justify-between">
                  <div className="flex items-start gap-1.5 text-xs leading-snug text-emerald-100/85">
                    <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={1.8} aria-hidden="true" />
                    <span>{t('hoursSavedLabel') as string}</span>
                  </div>
                  <p className="mt-2 whitespace-nowrap font-mono text-2xl font-semibold text-white">
                    {result.monthlyHoursSaved}{' '}
                    <span className="font-sans text-xs font-normal text-emerald-100/80">
                      {t('hoursUnitShort') as string}
                    </span>
                  </p>
                </div>

                <div className="flex flex-col justify-between">
                  <div className="flex items-start gap-1.5 text-xs leading-snug text-emerald-100/85">
                    <Package className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={1.8} aria-hidden="true" />
                    <span>{t('sacksLabel') as string}</span>
                  </div>
                  <p className="mt-2 whitespace-nowrap font-mono text-2xl font-semibold text-white">
                    {result.monthlySacks50kg.toLocaleString(locale === 'id' ? 'id-ID' : 'en-US')}{' '}
                    <span className="font-sans text-xs font-normal text-emerald-100/80">
                      {t('sacksUnit') as string}
                    </span>
                  </p>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleApplyToForm}
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-hifeed-forest transition-all hover:bg-emerald-50 active:scale-[0.98]"
            >
              <span>{t('cta') as string}</span>
              <ChevronRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Simulator;
