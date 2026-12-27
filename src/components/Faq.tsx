'use client';

import React from 'react';
import { ChevronDown } from 'lucide-react';
import { useTranslations } from '../i18n/LocaleProvider';
import type { FaqItem } from '../i18n/dictionaries';

const Faq: React.FC = () => {
  const t = useTranslations('faq');
  const questions = (t('questions') as FaqItem[]) || [];

  return (
    <section id="faq" aria-labelledby="faq-heading" className="bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h2
          id="faq-heading"
          className="text-center font-display text-2xl font-bold tracking-[-0.02em] text-hifeed-ink sm:text-3xl"
        >
          {t('title') as string}
        </h2>

        <div className="mt-8 divide-y divide-hifeed-border border-y border-hifeed-border">
          {questions.map((item) => (
            <details key={item.question} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-bold text-hifeed-ink focus-visible:outline-none">
                <span>{item.question}</span>
                <ChevronDown
                  className="h-4 w-4 shrink-0 text-hifeed-cta transition-transform group-open:rotate-180"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-2.5 max-w-[62ch] text-sm leading-relaxed text-hifeed-muted">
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
