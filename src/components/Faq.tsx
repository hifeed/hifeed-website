'use client';

import React from 'react';
import { ChevronDown } from 'lucide-react';
import { useTranslations } from '../i18n/LocaleProvider';
import type { FaqItem } from '../i18n/dictionaries';

const Faq: React.FC = () => {
  const t = useTranslations('faq');
  const questions = (t('questions') as FaqItem[]) || [];

  return (
    <section id="faq" aria-labelledby="faq-heading" className="bg-hifeed-canvas py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2
            id="faq-heading"
            className="font-display text-3xl font-bold tracking-tight text-hifeed-ink sm:text-4xl lg:text-5xl"
          >
            {t('titleA') as string}{' '}
            <span className="text-hifeed-cta">{t('titleB') as string}</span>
          </h2>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-hifeed-muted sm:text-lg">
            {t('subtitle') as string}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          {questions.map((item) => (
            <details
              key={item.question}
              className="group rounded-2xl border border-hifeed-border bg-white p-5 shadow-mineral open:border-hifeed-cta"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-bold text-hifeed-ink focus-visible:outline-none">
                <span>{item.question}</span>
                <ChevronDown
                  className="h-4 w-4 shrink-0 text-hifeed-cta transition-transform group-open:rotate-180"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-hifeed-muted">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faq;
