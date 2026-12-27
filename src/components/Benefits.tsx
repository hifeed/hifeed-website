'use client';

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Clock, Sparkles, TrendingDown, Truck, Activity, ShieldCheck } from 'lucide-react';
import { useTranslations } from '../i18n/LocaleProvider';
import type { BenefitItem } from '../i18n/dictionaries';

const ICON_MAP = {
  clock: Clock,
  sparkles: Sparkles,
  'trending-down': TrendingDown,
  truck: Truck,
  activity: Activity,
  'shield-check': ShieldCheck,
} as const;

const FALLBACK_ICONS = [Clock, Sparkles, TrendingDown, Truck, Activity, ShieldCheck];

const Benefits: React.FC = () => {
  const t = useTranslations('benefits');
  const reduce = useReducedMotion();
  const items = (t('items') as BenefitItem[]) || [];

  return (
    <section id="benefits" aria-labelledby="benefits-heading" className="bg-hifeed-canvas py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2
            id="benefits-heading"
            className="font-display text-3xl font-bold tracking-tight text-hifeed-ink sm:text-4xl lg:text-5xl"
          >
            {t('titleA') as string}{' '}
            <span className="text-hifeed-cta">{t('titleB') as string}</span>
          </h2>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-hifeed-muted sm:text-lg">
            {t('subtitle') as string}
          </p>
        </div>

        {/* Asymmetric 6-cell Bento Grid with visual diversity (2 photo tiles, 2 pine-tinted tiles, 2 crisp mineral tiles) */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-6">
          {items.map((item, idx) => {
            const Icon =
              ICON_MAP[item.emoji as keyof typeof ICON_MAP] ??
              FALLBACK_ICONS[idx % FALLBACK_ICONS.length];

            // Tile 1 (idx 1) = macro pellets photo tile; Tile 3 (idx 3) = pallet logistics photo tile
            const isPelletPhoto = idx === 1;
            const isLogisticsPhoto = idx === 3;
            const isPineTile = idx === 2 || idx === 5;
            const colSpan =
              idx === 0
                ? 'md:col-span-2'
                : idx === 1
                  ? 'md:col-span-4'
                  : idx === 2
                    ? 'md:col-span-3'
                    : idx === 3
                      ? 'md:col-span-3'
                      : idx === 4
                        ? 'md:col-span-2'
                        : 'md:col-span-4';

            return (
              <motion.article
                key={item.title}
                initial={reduce ? false : { opacity: 0.85, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.4, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className={`overflow-hidden rounded-2xl border shadow-mineral ${colSpan} ${
                  isPineTile
                    ? 'border-hifeed-pine-soft bg-hifeed-pine text-white'
                    : 'border-hifeed-border bg-white text-hifeed-ink'
                }`}
              >
                {isPelletPhoto || isLogisticsPhoto ? (
                  <div className="grid h-full grid-cols-1 sm:grid-cols-12">
                    <div className="flex flex-col justify-between p-6 sm:col-span-6 sm:p-7">
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-hifeed-mint-soft text-hifeed-pine">
                        <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                      </div>
                      <div className="mt-6">
                        <h3 className="font-display text-xl font-bold text-hifeed-ink">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-hifeed-muted">
                          {item.description}
                        </p>
                      </div>
                    </div>
                    <div className="sm:col-span-6">
                      <img
                        src={isPelletPhoto ? '/images/bento-pellet-macro.webp' : '/images/bento-logistics-sacks.webp'}
                        alt={item.title}
                        width={800}
                        height={600}
                        loading="lazy"
                        className="h-52 w-full object-cover sm:h-full"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="flex h-full flex-col justify-between p-6 sm:p-7">
                    <div
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${
                        isPineTile
                          ? 'bg-white/10 text-hifeed-mint'
                          : 'bg-hifeed-mint-soft text-hifeed-pine'
                      }`}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                    </div>
                    <div className="mt-8">
                      <h3
                        className={`font-display text-xl font-bold ${
                          isPineTile ? 'text-white' : 'text-hifeed-ink'
                        }`}
                      >
                        {item.title}
                      </h3>
                      <p
                        className={`mt-2 max-w-[48ch] text-sm leading-relaxed ${
                          isPineTile ? 'text-emerald-100/90' : 'text-hifeed-muted'
                        }`}
                      >
                        {item.description}
                      </p>
                    </div>
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
