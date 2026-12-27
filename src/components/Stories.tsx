'use client';

import React from 'react';
import { useMedia, useTranslations } from '../i18n/LocaleProvider';

const Stories: React.FC = () => {
  const t = useTranslations('stories');
  const { storyImages, partnersImage } = useMedia();

  return (
    <section
      id="stories"
      aria-labelledby="stories-heading"
      className="bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2
            id="stories-heading"
            className="font-display text-3xl font-bold tracking-[-0.025em] text-hifeed-ink sm:text-4xl lg:text-5xl"
          >
            {t('title') as string}
          </h2>

          <figure className="mt-8 rounded-2xl bg-hifeed-canvas px-6 py-7 sm:px-10 sm:py-8">
            <blockquote className="font-display text-lg font-semibold leading-snug text-hifeed-ink sm:text-xl lg:text-2xl">
              &ldquo;{t('quote') as string}&rdquo;
            </blockquote>
            <figcaption className="mt-5 inline-flex items-center gap-3 text-left">
              <img
                src="/images/pak-karim-avatar.webp"
                alt={t('farmerName') as string}
                width={48}
                height={48}
                loading="lazy"
                className="h-12 w-12 rounded-full object-cover ring-2 ring-hifeed-cta/25"
              />
              <div>
                <p className="font-display text-sm font-bold text-hifeed-ink">
                  {t('farmerName') as string}
                </p>
                <p className="text-xs text-hifeed-muted">
                  {t('farmerDesc') as string}
                </p>
              </div>
            </figcaption>
          </figure>
        </div>

        {/* 4 real field portraits */}
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {storyImages.slice(0, 4).map((img) => (
            <div
              key={img.src}
              className="overflow-hidden rounded-2xl bg-hifeed-canvas aspect-[4/5]"
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
              />
            </div>
          ))}
        </div>

        {/* Clean partner logo strip */}
        <div className="mt-14 border-t border-hifeed-border/70 pt-10 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-hifeed-muted">
            {t('partnersLabel') as string}
          </p>
          <img
            src={partnersImage}
            alt="HiFeed Partners"
            loading="lazy"
            decoding="async"
            className="mx-auto mt-5 max-h-14 w-auto object-contain opacity-90 sm:max-h-16"
          />
        </div>
      </div>
    </section>
  );
};

export default Stories;
