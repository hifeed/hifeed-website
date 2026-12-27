'use client';

import React, { useMemo, useState } from 'react';
import { ArrowRight, Calculator, Clock, Wind, Wallet } from 'lucide-react';
import { useLocale, useTranslations } from '../i18n/LocaleProvider';
import { calculateFarmImpact, formatIdr } from '@/lib/calculator';
import { trackEvent } from '@/lib/analytics';

export interface SimulatorTransferDetail {
  herdSize: number;
  summary: string;
}

const Simulator: React.FC = () => {
  const t = useTranslations('simulator');
  const { locale } = useLocale();

  const [herdSize, setHerdSize] = useState(25);
  const [dailyCost, setDailyCost] = useState(35_000);
  const [dailyHours, setDailyHours] = useState(4);
  const [trackedInteraction, setTrackedInteraction] = useState(false);

  const result = useMemo(
    () =>
      calculateFarmImpact({
        herdSize,
        dailyFeedCostIdr: dailyCost,
        dailyPrepHours: dailyHours,
      }),
    [herdSize, dailyCost, dailyHours],
  );

  const markInteracted = (nextHerd = herdSize) => {
    if (!trackedInteraction) {
      setTrackedInteraction(true);
      const calc = calculateFarmImpact({
        herdSize: nextHerd,
        dailyFeedCostIdr: dailyCost,
        dailyPrepHours: dailyHours,
      });
      trackEvent('calculator_used', { locale, herd_bucket: calc.herdBucket });
    }
  };

  const handleSendToSales = () => {
    const summary =
      locale === 'id'
        ? `${result.herdSize} ekor | Est. hemat ${formatIdr(result.monthlySavingsIdr, 'id')}/bln | ${result.monthlyHoursSaved} jam/bln | ${result.annualMethaneAvoidedTco2e} tCO2e/thn`
        : `${result.herdSize} cattle | Est. ${formatIdr(result.monthlySavingsIdr, 'en')}/mo saved | ${result.monthlyHoursSaved} hrs/mo | ${result.annualMethaneAvoidedTco2e} tCO2e/yr`;

    trackEvent('cta_click', {
      locale,
      location: 'simulator',
      track: 'buy_sample',
      herd_bucket: result.herdBucket,
    });

    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent<SimulatorTransferDetail>('hifeed:simulator-transfer', {
          detail: { herdSize: result.herdSize, summary },
        }),
      );
      const target = document.getElementById('consultation');
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="simulator" aria-labelledby="simulator-heading" className="bg-hifeed-canvas py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2
            id="simulator-heading"
            className="font-display text-3xl font-bold tracking-tight text-hifeed-ink sm:text-4xl lg:text-5xl"
          >
            {t('titleA') as string}{' '}
            <span className="text-hifeed-cta">{t('titleB') as string}</span>
          </h2>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-hifeed-muted sm:text-lg">
            {t('subtitle') as string}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 rounded-2xl border border-hifeed-border bg-white p-6 shadow-mineral-lg sm:p-8 lg:grid-cols-12 lg:gap-10">
          {/* Inputs Panel */}
          <div className="space-y-7 lg:col-span-6">
            <div>
              <div className="flex items-baseline justify-between gap-2">
                <label htmlFor="sim-herd" className="text-sm font-semibold text-hifeed-ink">
                  {t('herdLabel') as string}
                </label>
                <span className="font-mono text-lg font-bold tabular-nums text-hifeed-cta">
                  {result.herdSize} {t('herdUnit') as string}
                </span>
              </div>
              <input
                id="sim-herd"
                type="range"
                min={5}
                max={500}
                step={5}
                value={herdSize}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setHerdSize(val);
                  markInteracted(val);
                }}
                className="hifeed-slider mt-3 w-full"
              />
              <div className="mt-1.5 flex justify-between font-mono text-xs text-hifeed-muted">
                <span>5</span>
                <span>100</span>
                <span>250</span>
                <span>500</span>
              </div>
            </div>

            <div>
              <div className="flex items-baseline justify-between gap-2">
                <label htmlFor="sim-cost" className="text-sm font-semibold text-hifeed-ink">
                  {t('costLabel') as string}
                </label>
                <span className="font-mono text-lg font-bold tabular-nums text-hifeed-cta">
                  {formatIdr(result.dailyFeedCostIdr, locale)} {t('costUnit') as string}
                </span>
              </div>
              <input
                id="sim-cost"
                type="range"
                min={15_000}
                max={80_000}
                step={2_500}
                value={dailyCost}
                onChange={(e) => {
                  setDailyCost(Number(e.target.value));
                  markInteracted();
                }}
                className="hifeed-slider mt-3 w-full"
              />
              <div className="mt-1.5 flex justify-between font-mono text-xs text-hifeed-muted">
                <span>Rp 15k</span>
                <span>Rp 35k</span>
                <span>Rp 60k</span>
                <span>Rp 80k</span>
              </div>
            </div>

            <div>
              <div className="flex items-baseline justify-between gap-2">
                <label htmlFor="sim-hours" className="text-sm font-semibold text-hifeed-ink">
                  {t('hoursLabel') as string}
                </label>
                <span className="font-mono text-lg font-bold tabular-nums text-hifeed-cta">
                  {result.dailyPrepHours} {t('hoursUnit') as string}
                </span>
              </div>
              <input
                id="sim-hours"
                type="range"
                min={1}
                max={8}
                step={0.5}
                value={dailyHours}
                onChange={(e) => {
                  setDailyHours(Number(e.target.value));
                  markInteracted();
                }}
                className="hifeed-slider mt-3 w-full"
              />
              <div className="mt-1.5 flex justify-between font-mono text-xs text-hifeed-muted">
                <span>1 h</span>
                <span>4 h</span>
                <span>6 h</span>
                <span>8 h</span>
              </div>
            </div>

            <p className="rounded-xl bg-hifeed-canvas p-3.5 text-xs leading-relaxed text-hifeed-muted">
              {t('disclaimer') as string}
            </p>
          </div>

          {/* Live Readout Panel */}
          <div className="flex flex-col justify-between rounded-2xl bg-hifeed-pine p-6 text-white sm:p-8 lg:col-span-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-hifeed-mint">
                <Calculator className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                <span>{locale === 'id' ? 'Ringkasan Estimasi Kandang' : 'Farm Estimate Readout'}</span>
              </div>

              <div className="mt-5 border-b border-white/15 pb-5">
                <div className="text-xs text-emerald-100/80">{t('monthlySavingsLabel') as string}</div>
                <div
                  data-testid="sim-monthly-savings"
                  className="mt-1 font-mono text-3xl font-bold tabular-nums text-hifeed-mint sm:text-4xl"
                >
                  {formatIdr(result.monthlySavingsIdr, locale)}
                </div>
                <div className="mt-1 font-mono text-xs text-emerald-100/80 tabular-nums">
                  {t('annualSavingsLabel') as string}: {formatIdr(result.annualSavingsIdr, locale)}
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl bg-white/10 p-4">
                  <div className="flex items-center gap-2 text-xs text-emerald-100/85">
                    <Clock className="h-4 w-4 text-hifeed-mint" strokeWidth={1.75} aria-hidden="true" />
                    <span>{t('hoursSavedLabel') as string}</span>
                  </div>
                  <div
                    data-testid="sim-hours-saved"
                    className="mt-2 font-mono text-2xl font-bold tabular-nums text-white"
                  >
                    {result.monthlyHoursSaved}{' '}
                    <span className="text-xs font-medium text-emerald-100/80">
                      {t('hoursSavedUnit') as string}
                    </span>
                  </div>
                </div>

                <div className="rounded-xl bg-white/10 p-4">
                  <div className="flex items-center gap-2 text-xs text-emerald-100/85">
                    <Wind className="h-4 w-4 text-hifeed-mint" strokeWidth={1.75} aria-hidden="true" />
                    <span>{t('methaneAvoidedLabel') as string}</span>
                  </div>
                  <div
                    data-testid="sim-methane-avoided"
                    className="mt-2 font-mono text-2xl font-bold tabular-nums text-white"
                  >
                    {result.annualMethaneAvoidedTco2e}{' '}
                    <span className="text-xs font-medium text-emerald-100/80">
                      {t('methaneAvoidedUnit') as string}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSendToSales}
              className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-hifeed-pine transition hover:bg-hifeed-mint-soft active:scale-[0.98]"
            >
              <Wallet className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              <span>{t('sendToSalesCta') as string}</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Simulator;
