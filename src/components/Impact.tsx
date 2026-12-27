'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, FileSpreadsheet, Leaf, Factory, Sprout } from 'lucide-react';
import { useLocale, useTranslations } from '../i18n/LocaleProvider';
import type { ImpactStat } from '../i18n/dictionaries';
import { DEFAULT_CARBON } from '@/lib/mrv/carbon';
import { trackEvent } from '@/lib/analytics';

const Impact: React.FC = () => {
  const t = useTranslations('impact');
  const { locale } = useLocale();
  const stats = (t('stats') as ImpactStat[] | undefined) ?? [];
  const totals = DEFAULT_CARBON.totals();

  const breakdown = [
    {
      Icon: Factory,
      label: locale === 'id' ? 'Reduksi Metana Enterik (CH4)' : 'Enteric Methane Reduction (CH4)',
      value: `${totals.enteric.toFixed(1)} tCO2e`,
      sub:
        locale === 'id'
          ? 'Dari distribusi pelet & konsentrat hijau HiFeed'
          : 'From distributed HiFeed pellets and green concentrate',
    },
    {
      Icon: Sprout,
      label: locale === 'id' ? 'Offtake Bahan Baku Indigofera' : 'Indigofera Raw Material Offtake',
      value: `${totals.rawMaterial.toFixed(1)} tCO2e`,
      sub:
        locale === 'id'
          ? `${(DEFAULT_CARBON.offtakeKg / 1000).toFixed(1)} ton pengadaan leguminosa`
          : `${(DEFAULT_CARBON.offtakeKg / 1000).toFixed(1)} tonnes procured leguminous harvest`,
    },
    {
      Icon: Leaf,
      label: locale === 'id' ? 'Sekuestrasi Carbon Banks' : 'Carbon Bank Sequestration',
      value: `${totals.carbonBank.toFixed(1)} tCO2e`,
      sub:
        locale === 'id'
          ? `Tersebar di ${DEFAULT_CARBON.carbonBankTotalAreaHa.toFixed(2)} ha stasiun budidaya`
          : `Measured across ${DEFAULT_CARBON.carbonBankTotalAreaHa.toFixed(2)} ha plantation stations`,
    },
  ];

  return (
    <section id="impact" aria-labelledby="impact-heading" className="bg-hifeed-pine py-20 text-white lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Eyebrow #3 of max 3 */}
        <div className="max-w-2xl">
          <p className="inline-flex items-center rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-hifeed-mint">
            {t('badge') as string}
          </p>
          <h2
            id="impact-heading"
            className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            {t('titleA') as string}{' '}
            <span className="text-hifeed-mint">{t('titleB') as string}</span>
          </h2>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-emerald-100/85 sm:text-lg">
            {t('subtitle') as string}
          </p>
        </div>

        {/* Key headline stat strip */}
        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/10 bg-white/5 p-6"
            >
              <div className="font-mono text-3xl font-bold tabular-nums text-hifeed-mint sm:text-4xl">
                {stat.value}
              </div>
              <div className="mt-2 text-sm text-emerald-100/90">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Live MRV Carbon Breakdown + Direct Links */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="rounded-2xl border border-white/15 bg-hifeed-pine-soft/80 p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-4">
              <h3 className="font-display text-xl font-bold text-white">
                {t('mrvTitle') as string}
              </h3>
              <span className="font-mono text-lg font-bold tabular-nums text-hifeed-mint">
                {totals.total.toFixed(1)} tCO2e
              </span>
            </div>

            <div className="mt-5 space-y-4">
              {breakdown.map(({ Icon, label, value, sub }) => (
                <div
                  key={label}
                  className="flex items-start justify-between gap-4 rounded-xl bg-hifeed-pine/60 p-4"
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 rounded-lg bg-white/10 p-2 text-hifeed-mint">
                      <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white">{label}</div>
                      <div className="mt-0.5 text-xs text-emerald-100/75">{sub}</div>
                    </div>
                  </div>
                  <div className="shrink-0 font-mono text-sm font-bold tabular-nums text-hifeed-mint">
                    {value}
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-4 text-xs leading-relaxed text-emerald-100/70">
              {t('mrvDisclaimer') as string}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/mrv"
                onClick={() => trackEvent('mrv_report_open', { locale, location: 'impact_dashboard' })}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-white px-5 py-3 text-sm font-semibold text-hifeed-pine transition hover:bg-hifeed-mint-soft active:scale-[0.98]"
              >
                <span>{t('mrvCta') as string}</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </Link>
              <Link
                href="/mrv/report"
                onClick={() => trackEvent('mrv_report_open', { locale, location: 'impact_report' })}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/30 px-5 py-3 text-sm font-semibold text-white transition hover:border-hifeed-mint hover:text-hifeed-mint active:scale-[0.98]"
              >
                <FileSpreadsheet className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                <span>{t('mrvReportCta') as string}</span>
              </Link>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-7">
              <h3 className="font-display text-lg font-bold text-hifeed-mint">
                {t('missionTitle') as string}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-emerald-100/90 sm:text-base">
                {t('missionDesc') as string}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-7">
              <h3 className="font-display text-lg font-bold text-hifeed-mint">
                {t('visionTitle') as string}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-emerald-100/90 sm:text-base">
                {t('visionDesc') as string}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Impact;
