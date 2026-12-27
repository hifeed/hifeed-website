'use client';

import React from 'react';
import { useMedia, useTranslations } from '../i18n/LocaleProvider';

const Palatability: React.FC = () => {
  const t = useTranslations('palatability');
  const { palatabilityImage, palatabilityVideoUrl } = useMedia();
  const isDirectVideo =
    palatabilityVideoUrl.endsWith('.mp4') ||
    palatabilityVideoUrl.endsWith('.webm') ||
    palatabilityVideoUrl.startsWith('/videos/');

  return (
    <section
      id="palatability"
      aria-labelledby="palatability-heading"
      className="bg-hifeed-canvas py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="palatability-heading"
            className="font-display text-3xl font-bold tracking-[-0.025em] text-hifeed-ink sm:text-4xl lg:text-5xl"
          >
            {t('title') as string}
          </h2>
          <p className="mt-2.5 text-base text-hifeed-muted sm:text-lg">
            {t('subtitle') as string}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <figure className="overflow-hidden rounded-2xl bg-white shadow-mineral">
            <div className="relative aspect-[16/10] w-full bg-hifeed-forest">
              {isDirectVideo ? (
                <video
                  src={palatabilityVideoUrl}
                  poster="/images/palatability-poster.webp"
                  autoPlay
                  loop
                  muted
                  playsInline
                  controls
                  preload="metadata"
                  className="h-full w-full object-cover"
                />
              ) : (
                <img
                  src="/images/palatability-poster.webp"
                  alt={t('videoCaption') as string}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              )}
            </div>
            <figcaption className="px-5 py-3.5 text-sm font-medium text-hifeed-muted">
              {t('videoCaption') as string}
            </figcaption>
          </figure>

          <figure className="overflow-hidden rounded-2xl bg-white shadow-mineral">
            <div className="relative aspect-[16/10] w-full bg-white">
              <img
                src={palatabilityImage.src}
                alt={palatabilityImage.alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="px-5 py-3.5 text-sm font-medium text-hifeed-muted">
              {t('fieldPhotoCaption') as string}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};

export default Palatability;
