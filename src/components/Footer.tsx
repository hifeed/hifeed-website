'use client';

import React from 'react';
import Link from 'next/link';
import { Mail, MapPin } from 'lucide-react';
import { useLocale, useMedia, useSiteSettings, useTranslations } from '../i18n/LocaleProvider';

const Footer: React.FC = () => {
  const t = useTranslations('footer');
  const { locale } = useLocale();
  const { logo } = useMedia();
  const settings = useSiteSettings();

  return (
    <footer className="border-t border-hifeed-border bg-white py-12 text-hifeed-ink">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <img
              src={logo}
              alt="HiFeed"
              width={116}
              height={36}
              loading="lazy"
              className="h-8 w-auto object-contain"
            />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-hifeed-muted">
              {t('about') as string}
            </p>
            <div className="mt-5 space-y-2 text-xs text-hifeed-muted">
              <p className="font-semibold text-hifeed-ink">{t('company') as string}</p>
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-hifeed-cta" strokeWidth={1.8} />
                <span>{t('address') as string}</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 shrink-0 text-hifeed-cta" strokeWidth={1.8} />
                <a href={`mailto:${settings.contactEmail}`} className="hover:text-hifeed-cta">
                  {settings.contactEmail}
                </a>
              </p>
            </div>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <h3 className="font-display text-sm font-bold text-hifeed-ink">
              {t('productsMenu') as string}
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-hifeed-muted">
              <li>
                <a href="#product-complete_pellet" className="hover:text-hifeed-cta">
                  {t('completePellet') as string}
                </a>
              </li>
              <li>
                <a href="#product-green_concentrate" className="hover:text-hifeed-cta">
                  {t('greenConcentrate') as string}
                </a>
              </li>
              <li>
                <a href="#product-silage" className="hover:text-hifeed-cta">
                  {t('silage') as string}
                </a>
              </li>
              <li>
                <a href="#simulator" className="hover:text-hifeed-cta">
                  {t('calculator') as string}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-bold text-hifeed-ink">
              {t('supportMenu') as string}
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-hifeed-muted">
              <li>
                <Link href={`/${locale}/privacy`} className="hover:text-hifeed-cta">
                  {t('privacyPolicy') as string}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/terms`} className="hover:text-hifeed-cta">
                  {t('termsOfService') as string}
                </Link>
              </li>
              <li>
                <a href="#consultation" className="hover:text-hifeed-cta">
                  {t('contact') as string}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-hifeed-border/70 pt-6 text-xs text-hifeed-muted sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} HiFeed. {t('copyright') as string}
          </p>
          <div className="flex items-center gap-4">
            {settings.instagramUrl && (
              <a
                href={settings.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-hifeed-cta"
              >
                Instagram
              </a>
            )}
            {settings.linkedinUrl && (
              <a
                href={settings.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-hifeed-cta"
              >
                LinkedIn
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
