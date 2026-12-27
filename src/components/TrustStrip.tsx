'use client';

import React from 'react';
import { useMedia, useTranslations } from '../i18n/LocaleProvider';

const TrustStrip: React.FC = () => {
  const t = useTranslations('footer');
  const media = useMedia();

  return (
    <section
      aria-label={(t('partnersTitle') as string) || 'Partners'}
      className="border-y border-hifeed-border bg-white py-8"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold text-hifeed-muted">
          {t('partnersTitle') as string}
        </p>
        <div className="mt-5 flex items-center justify-center">
          <img
            src={media.partnersImage}
            alt="Wavemaker Impact, West Java Investment Summit, KPT Maju Sejahtera, Dinas PMPTSP Jabar, Startup Bandung, AACM, IPB University"
            width={1120}
            height={88}
            loading="lazy"
            className="max-h-14 w-auto max-w-full object-contain sm:max-h-16"
          />
        </div>
      </div>
    </section>
  );
};

export default TrustStrip;
