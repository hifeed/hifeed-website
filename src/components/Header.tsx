'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Menu, X, BarChart3 } from 'lucide-react';
import { rememberLocale, useLocale, useMedia, useTranslations } from '../i18n/LocaleProvider';
import { locales } from '../i18n/config';
import type { Locale } from '../i18n/dictionaries';
import { trackEvent } from '@/lib/analytics';

const LanguageSwitch: React.FC<{ locale: Locale; compact?: boolean }> = ({ locale, compact }) => (
  <div
    className={`inline-flex items-center rounded-full border border-hifeed-border bg-hifeed-canvas p-0.5 ${compact ? 'gap-0.5' : 'gap-1'}`}
    role="group"
    aria-label="Language switcher"
  >
    {locales.map((l) => {
      const active = locale === l;
      return (
        <Link
          key={l}
          href={`/${l}`}
          hrefLang={l}
          onClick={() => {
            rememberLocale(l);
            trackEvent('language_switch', { locale, target_locale: l });
          }}
          aria-current={active ? 'page' : undefined}
          className={`rounded-full px-2.5 py-1 text-xs font-semibold transition-colors ${
            active
              ? 'bg-hifeed-cta text-white'
              : 'text-hifeed-muted hover:text-hifeed-ink'
          }`}
        >
          {l.toUpperCase()}
        </Link>
      );
    })}
  </div>
);

const SECTION_IDS = ['solution', 'benefits', 'simulator', 'palatability', 'stories'] as const;

const Header: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');
  const { locale } = useLocale();
  const t = useTranslations('nav');
  const media = useMedia();

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const els = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (!els.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActiveId(visible.target.id);
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.4] },
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const navLinks = [
    { id: 'solution', label: t('solution') as string },
    { id: 'benefits', label: t('benefits') as string },
    { id: 'simulator', label: t('simulator') as string },
    { id: 'palatability', label: t('palatability') as string },
    { id: 'stories', label: t('stories') as string },
  ];

  return (
    <header className="sticky top-0 z-50 h-16 border-b border-hifeed-border/80 bg-hifeed-canvas/90 backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
      >
        <Link
          href={`/${locale}`}
          className="flex shrink-0 items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hifeed-cta rounded-lg"
        >
          <img
            src={media.logo}
            alt="HiFeed"
            width={118}
            height={32}
            className="h-8 w-auto object-contain"
          />
        </Link>

        <div className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`whitespace-nowrap text-sm font-medium transition-colors ${
                activeId === link.id
                  ? 'text-hifeed-cta'
                  : 'text-hifeed-muted hover:text-hifeed-ink'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/mrv"
            onClick={() => trackEvent('mrv_report_open', { locale, location: 'header' })}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-hifeed-border bg-white px-3.5 py-1.5 text-xs font-semibold text-hifeed-pine transition hover:border-hifeed-cta hover:text-hifeed-cta"
          >
            <BarChart3 className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span>{t('mrv') as string}</span>
          </Link>
          <LanguageSwitch locale={locale} />
          <a
            href="#consultation"
            onClick={() => trackEvent('cta_click', { locale, location: 'header', track: 'buy_sample' })}
            className="whitespace-nowrap rounded-full bg-hifeed-cta px-5 py-2 text-sm font-semibold text-white transition hover:bg-hifeed-cta-hover active:scale-[0.98]"
          >
            {t('consultationCta') as string}
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitch locale={locale} compact />
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-hifeed-border bg-white text-hifeed-ink transition hover:border-hifeed-cta"
          >
            {menuOpen ? <X className="h-5 w-5" strokeWidth={1.75} /> : <Menu className="h-5 w-5" strokeWidth={1.75} />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-b border-hifeed-border bg-white px-4 pb-5 pt-3 shadow-mineral lg:hidden"
        >
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-hifeed-ink hover:bg-hifeed-canvas"
              >
                {link.label}
              </a>
            ))}
            <Link
              href="/mrv"
              onClick={() => {
                setMenuOpen(false);
                trackEvent('mrv_report_open', { locale, location: 'mobile_menu' });
              }}
              className="inline-flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-hifeed-pine hover:bg-hifeed-canvas"
            >
              <BarChart3 className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              <span>{t('investorsCta') as string}</span>
            </Link>
            <a
              href="#consultation"
              onClick={() => {
                setMenuOpen(false);
                trackEvent('cta_click', { locale, location: 'mobile_menu', track: 'buy_sample' });
              }}
              className="mt-2 block w-full rounded-full bg-hifeed-cta px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-hifeed-cta-hover"
            >
              {t('consultationCta') as string}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
