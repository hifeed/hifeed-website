'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { useLocale, useMedia, useTranslations } from '../i18n/LocaleProvider';
import type { Locale } from '../i18n/dictionaries';
import { trackEvent } from '../lib/analytics';
import { HEADER_OFFSET_PX, HERO_PRIMARY_CTA_ID } from '../lib/heroCta';
import { BLOG_UI } from '../content/blog';

type HeaderProps = {
  /**
   * `home` (default): section links are in-page anchors and the desktop CTA stays hidden while the
   * hero CTA is on screen. `page` (blog etc.): links point back to the home page and the CTA is always shown.
   */
  variant?: 'home' | 'page';
  /** Path after `/<locale>` used when switching language (e.g. `/blog/pakan-sapi-perah`). */
  localePath?: string;
};

const Header: React.FC<HeaderProps> = ({ variant = 'home', localePath = '' }) => {
  const isHome = variant === 'home';
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(!isHome);
  // SSR/first paint on the home page: assume the hero CTA is visible so only ONE "Pesan Sample" shows.
  const [heroCtaVisible, setHeroCtaVisible] = useState(isHome);
  const t = useTranslations('nav');
  const { locale, setLocale } = useLocale();
  const { logo } = useMedia();
  const blogLabel = BLOG_UI[locale].navLabel;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const sentinel = document.getElementById('hero-top-sentinel');
    if (!sentinel || typeof window.IntersectionObserver === 'undefined') return;
    const io = new window.IntersectionObserver(
      (entries) => {
        setScrolled(!entries[0]?.isIntersecting);
      },
      { threshold: 0 },
    );
    io.observe(sentinel);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const target = isHome ? document.getElementById(HERO_PRIMARY_CTA_ID) : null;
    // Fallback: no hero CTA on this page or no IntersectionObserver support -> header CTA always visible.
    if (!target || typeof window.IntersectionObserver === 'undefined') {
      setHeroCtaVisible(false);
      return;
    }
    const io = new window.IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        if (entry) setHeroCtaVisible(entry.isIntersecting);
      },
      { rootMargin: `-${HEADER_OFFSET_PX}px 0px 0px 0px`, threshold: 0 },
    );
    io.observe(target);
    return () => io.disconnect();
  }, [isHome]);

  const homeBase = isHome ? '' : `/${locale}`;
  const navItems = [
    { href: `${homeBase}#products`, label: t('products') as string },
    { href: `${homeBase}#highlights`, label: t('highlights') as string },
    { href: `${homeBase}#palatability`, label: t('proof') as string },
    { href: `${homeBase}#stories`, label: t('stories') as string },
    { href: `${homeBase}#consultation`, label: t('contact') as string },
  ];
  const blogHref = `/${locale}/blog`;
  const ctaHidden = heroCtaVisible;

  const handleLocale = (next: Locale) => {
    if (next === locale) return;
    trackEvent('language_switch', { locale, target_locale: next });
    setLocale(next, localePath);
    setIsOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 h-16 transition-colors duration-200 ${
        scrolled || isOpen
          ? 'border-b border-hifeed-border/80 bg-hifeed-canvas/95 backdrop-blur-md'
          : 'bg-hifeed-canvas/85 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href={`/${locale}`}
          className="flex min-h-[44px] shrink-0 items-center rounded-lg py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hifeed-cta"
          aria-label="HiFeed Home"
        >
          <img
            src={logo}
            alt="HiFeed"
            width={116}
            height={36}
            className="h-8 w-auto object-contain sm:h-9"
          />
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-5 lg:flex xl:gap-7">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-sm font-medium text-hifeed-ink/80 transition-colors hover:text-hifeed-cta"
            >
              {item.label}
            </a>
          ))}
          <Link
            href={blogHref}
            className="whitespace-nowrap text-sm font-medium text-hifeed-ink/80 transition-colors hover:text-hifeed-cta"
          >
            {blogLabel}
          </Link>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <div
            role="group"
            aria-label={t('language') as string}
            className="flex items-center rounded-full border border-hifeed-border bg-white/80 p-0.5 text-xs font-semibold"
          >
            {(['id', 'en'] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => handleLocale(code)}
                aria-pressed={locale === code}
                className={`rounded-full px-2.5 py-1 uppercase transition-colors ${
                  locale === code
                    ? 'bg-hifeed-forest text-white'
                    : 'text-hifeed-muted hover:text-hifeed-ink'
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          <a
            id="header-cta"
            href={`${homeBase}#consultation`}
            onClick={() => trackEvent('cta_click', { locale, location: 'header' })}
            aria-hidden={ctaHidden || undefined}
            tabIndex={ctaHidden ? -1 : undefined}
            data-state={ctaHidden ? 'hidden' : 'visible'}
            className={`whitespace-nowrap rounded-full bg-hifeed-cta px-5 py-2 text-sm font-semibold text-white transition-[opacity,visibility,transform,background-color] duration-200 hover:bg-hifeed-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hifeed-cta focus-visible:ring-offset-2 active:scale-[0.98] ${
              ctaHidden ? 'pointer-events-none invisible opacity-0' : 'visible opacity-100'
            }`}
          >
            {t('orderCta') as string}
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <div
            role="group"
            aria-label={t('language') as string}
            className="flex items-center rounded-full border border-hifeed-border bg-white/90 p-0.5 text-xs font-semibold"
          >
            {(['id', 'en'] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => handleLocale(code)}
                aria-pressed={locale === code}
                className={`min-h-[36px] min-w-[38px] rounded-full px-2.5 py-1.5 uppercase transition-colors ${
                  locale === code
                    ? 'bg-hifeed-forest text-white'
                    : 'text-hifeed-muted hover:text-hifeed-ink'
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setIsOpen((v) => !v)}
            aria-expanded={isOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-hifeed-border bg-white text-hifeed-ink"
          >
            {isOpen ? <X className="h-5 w-5" strokeWidth={1.8} /> : <Menu className="h-5 w-5" strokeWidth={1.8} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-b border-hifeed-border bg-hifeed-canvas px-4 pb-6 pt-3 shadow-lg lg:hidden"
        >
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="rounded-xl px-3 py-2.5 text-base font-semibold text-hifeed-ink hover:bg-white"
              >
                {item.label}
              </a>
            ))}
            <Link
              href={blogHref}
              onClick={() => setIsOpen(false)}
              className="rounded-xl px-3 py-2.5 text-base font-semibold text-hifeed-ink hover:bg-white"
            >
              {blogLabel}
            </Link>
            <a
              href={`${homeBase}#consultation`}
              onClick={() => {
                setIsOpen(false);
                trackEvent('cta_click', { locale, location: 'mobile_menu' });
              }}
              className="mt-3 inline-flex items-center justify-center rounded-full bg-hifeed-cta px-5 py-3 text-center text-sm font-semibold text-white"
            >
              {t('orderCta') as string}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
