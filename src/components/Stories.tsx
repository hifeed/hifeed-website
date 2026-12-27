'use client';

import React from 'react';
import { useMedia, useTranslations } from '../i18n/LocaleProvider';

const Stories: React.FC = () => {
  const t = useTranslations('stories');
  const { storyImages } = useMedia();

  return (
    <section id="stories" aria-labelledby="stories-heading" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2
            id="stories-heading"
            className="font-display text-3xl font-bold tracking-tight text-hifeed-ink sm:text-4xl lg:text-5xl"
          >
            {t('titleA') as string}{' '}
            <span className="text-hifeed-cta">{t('titleB') as string}</span>
          </h2>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-hifeed-muted sm:text-lg">
            {t('subtitle') as string}
          </p>
        </div>

        <div className="mt-12 overflow-hidden rounded-2xl border border-hifeed-border bg-hifeed-canvas shadow-mineral">
          <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:p-10">
            <div className="lg:col-span-5">
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-hifeed-mint-soft px-3 py-1 font-mono text-xs font-semibold text-hifeed-pine">
                  {t('resultBadge1') as string}
                </span>
                <span className="rounded-full bg-hifeed-mint-soft px-3 py-1 font-mono text-xs font-semibold text-hifeed-pine">
                  {t('resultBadge2') as string}
                </span>
              </div>

              <blockquote className="mt-5 font-display text-xl font-semibold leading-snug text-hifeed-ink sm:text-2xl">
                &ldquo;{t('quote') as string}&rdquo;
              </blockquote>

              <div className="mt-6 flex items-center gap-4">
                <img
                  src="/images/pak-karim-avatar.webp"
                  alt={t('farmerName') as string}
                  width={56}
                  height={56}
                  loading="lazy"
                  className="h-14 w-14 rounded-2xl border border-hifeed-border object-cover"
                />
                <div>
                  <div className="font-display text-lg font-bold text-hifeed-ink">
                    {t('farmerName') as string}
                  </div>
                  <div className="text-sm text-hifeed-muted">{t('farmerDesc') as string}</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-7">
              {storyImages.map((image, i) => (
                <div
                  key={`${i}-${image.src}`}
                  className="aspect-[9/16] overflow-hidden rounded-xl border border-hifeed-border bg-white"
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    width={360}
                    height={640}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stories;
