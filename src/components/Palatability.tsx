'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause } from 'lucide-react';
import { useMedia, useTranslations } from '../i18n/LocaleProvider';

const Palatability: React.FC = () => {
  const t = useTranslations('palatability');
  const media = useMedia();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const videoSrc =
    media.palatabilityVideoUrl && !media.palatabilityVideoUrl.includes('drive.google.com')
      ? media.palatabilityVideoUrl
      : '/videos/palatability.mp4';

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          vid.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
        } else {
          vid.pause();
          setPlaying(false);
        }
      },
      { threshold: 0.35 },
    );
    obs.observe(vid);
    return () => obs.disconnect();
  }, []);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      vid.pause();
      setPlaying(false);
    }
  };

  return (
    <section id="palatability" aria-labelledby="palatability-heading" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2
            id="palatability-heading"
            className="font-display text-3xl font-bold tracking-tight text-hifeed-ink sm:text-4xl lg:text-5xl"
          >
            {t('title') as string}
          </h2>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-hifeed-muted sm:text-lg">
            {t('subtitle') as string}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Self-hosted 1.0MB MP4 video player (zero broken Google Drive iframe) */}
          <div className="flex flex-col overflow-hidden rounded-2xl border border-hifeed-border bg-hifeed-canvas shadow-mineral lg:col-span-7">
            <div className="relative aspect-video w-full bg-hifeed-pine">
              <video
                ref={videoRef}
                src={videoSrc}
                poster="/images/palatability-poster.webp"
                muted
                loop
                playsInline
                preload="metadata"
                className="h-full w-full object-cover"
                aria-label={t('videoCaption') as string}
              />
              <button
                type="button"
                onClick={togglePlay}
                aria-label={playing ? 'Pause cattle feeding video' : 'Play cattle feeding video'}
                className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-hifeed-pine/90 px-4 py-2 text-xs font-semibold text-white backdrop-blur-sm transition hover:bg-hifeed-pine"
              >
                {playing ? (
                  <Pause className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                ) : (
                  <Play className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                )}
                <span>{playing ? 'Pause' : 'Play'}</span>
              </button>
            </div>
            <div className="p-5">
              <p className="text-sm leading-relaxed text-hifeed-muted">
                {t('description') as string}
              </p>
            </div>
          </div>

          {/* Authentic field proof photo */}
          <figure className="flex flex-col overflow-hidden rounded-2xl border border-hifeed-border bg-hifeed-canvas shadow-mineral lg:col-span-5">
            <div className="relative aspect-video w-full flex-1 bg-hifeed-canvas lg:aspect-auto">
              <img
                src={media.palatabilityImage.src}
                alt={media.palatabilityImage.alt}
                width={960}
                height={540}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="p-5 text-sm leading-relaxed text-hifeed-muted">
              {t('fieldPhotoCaption') as string}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};

export default Palatability;
