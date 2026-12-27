'use client';

import React from 'react';
import Link from 'next/link';
import { useLocale, useMedia, useSiteSettings, useTranslations } from '../i18n/LocaleProvider';

const Footer: React.FC = () => {
  const t = useTranslations('footer');
  const { locale } = useLocale();
  const media = useMedia();
  const settings = useSiteSettings();

  const privacyHref = settings.privacyPolicyUrl || `/${locale}/privacy`;
  const termsHref = settings.termsUrl || `/${locale}/terms`;
  const isExternalPrivacy = privacyHref.startsWith('http');
  const isExternalTerms = termsHref.startsWith('http');

  return (
    <footer className="border-t border-hifeed-border bg-hifeed-canvas py-16 text-hifeed-ink">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <Link href={`/${locale}`} className="inline-flex items-center gap-2.5">
              <img
                src={media.logo}
                alt="HiFeed"
                width={120}
                height={34}
                className="h-8 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 max-w-[46ch] text-sm leading-relaxed text-hifeed-muted">
              {t('about') as string}
            </p>
            <div className="mt-5 space-y-1 text-xs text-hifeed-muted">
              <div className="font-semibold text-hifeed-ink">{t('company') as string}</div>
              <div>{t('address') as string}</div>
              <div>
                <a
                  href={`mailto:${settings.contactEmail}`}
                  className="font-medium text-hifeed-cta hover:underline"
                >
                  {settings.contactEmail}
                </a>
              </div>
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-bold text-hifeed-ink">
              {t('solutionsMenu') as string}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-hifeed-muted">
              <li>
                <a href="#solution" className="hover:text-hifeed-cta">
                  {t('feedTech') as string}
                </a>
              </li>
              <li>
                <a href="#simulator" className="hover:text-hifeed-cta">
                  {t('costReduction') as string}
                </a>
              </li>
              <li>
                <Link href="/mrv" className="hover:text-hifeed-cta">
                  {t('carbonImpact') as string}
                </Link>
              </li>
              <li>
                <a href="#stories" className="hover:text-hifeed-cta">
                  {t('successStories') as string}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-bold text-hifeed-ink">
              {t('supportMenu') as string}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-hifeed-muted">
              <li>
                {isExternalPrivacy ? (
                  <a href={privacyHref} target="_blank" rel="noopener noreferrer" className="hover:text-hifeed-cta">
                    {t('privacyPolicy') as string}
                  </a>
                ) : (
                  <Link href={privacyHref} className="hover:text-hifeed-cta">
                    {t('privacyPolicy') as string}
                  </Link>
                )}
              </li>
              <li>
                {isExternalTerms ? (
                  <a href={termsHref} target="_blank" rel="noopener noreferrer" className="hover:text-hifeed-cta">
                    {t('termsOfService') as string}
                  </a>
                ) : (
                  <Link href={termsHref} className="hover:text-hifeed-cta">
                    {t('termsOfService') as string}
                  </Link>
                )}
              </li>
              <li>
                <a href="#consultation" className="hover:text-hifeed-cta">
                  {t('contact') as string}
                </a>
              </li>
              <li>
                <a
                  href={settings.careersUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-hifeed-cta"
                >
                  {locale === 'id' ? 'Karier di HiFeed' : 'Careers at HiFeed'}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-hifeed-border pt-6 sm:flex-row">
          <p className="text-xs text-hifeed-muted">
            &copy; {new Date().getFullYear()} HiFeed. {t('copyright') as string}
          </p>
          <div className="flex items-center gap-3">
            <a
              href={settings.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="HiFeed LinkedIn"
              className="inline-flex h-9 items-center justify-center rounded-full border border-hifeed-border bg-white px-3.5 text-xs font-semibold text-hifeed-ink transition hover:border-hifeed-cta hover:text-hifeed-cta"
            >
              LinkedIn
            </a>
            <a
              href={settings.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="HiFeed Instagram"
              className="inline-flex h-9 items-center justify-center rounded-full border border-hifeed-border bg-white px-3.5 text-xs font-semibold text-hifeed-ink transition hover:border-hifeed-cta hover:text-hifeed-cta"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
