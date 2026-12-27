'use client';

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Wallet, Clock, CloudOff, Wind } from 'lucide-react';
import { useTranslations } from '../i18n/LocaleProvider';

const CHALLENGE_META = [
  { key: '1', metric: '60-70%', Icon: Wallet },
  { key: '2', metric: '4-6 h', Icon: Clock },
  { key: '3', metric: '20-30%', Icon: CloudOff },
  { key: '4', metric: '1.01 t', Icon: Wind },
] as const;

const Challenges: React.FC = () => {
  const t = useTranslations('challenges');
  const reduce = useReducedMotion();

  return (
    <section id="challenges" aria-labelledby="challenges-heading" className="bg-hifeed-canvas py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2
            id="challenges-heading"
            className="font-display text-3xl font-bold tracking-tight text-hifeed-ink sm:text-4xl lg:text-5xl"
          >
            {t('titleA') as string}{' '}
            <span className="text-hifeed-cta">{t('titleB') as string}</span>
          </h2>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-hifeed-muted sm:text-lg">
            {t('subtitle') as string}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {CHALLENGE_META.map(({ key, metric, Icon }, index) => (
            <motion.article
              key={key}
              initial={reduce ? false : { opacity: 0.85, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.4, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between rounded-2xl border border-hifeed-border bg-white p-6 shadow-mineral sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-hifeed-mint-soft text-hifeed-pine">
                  <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <span className="font-mono text-2xl font-semibold tabular-nums text-hifeed-pine sm:text-3xl">
                  {metric}
                </span>
              </div>
              <div className="mt-6">
                <h3 className="font-display text-xl font-bold text-hifeed-ink">
                  {t(`card${key}Title`) as string}
                </h3>
                <p className="mt-2 max-w-[55ch] text-sm leading-relaxed text-hifeed-muted sm:text-base">
                  {t(`card${key}Desc`) as string}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Challenges;
