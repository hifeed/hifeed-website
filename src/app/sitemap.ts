import type { MetadataRoute } from 'next';
import { defaultLocale, locales, siteUrl } from '../i18n/config';

const LAST_MODIFIED = new Date('2026-12-27T00:00:00Z');

const pages = [
  { path: '', changeFrequency: 'weekly' as const, priority: 1.0 },
  { path: '/privacy', changeFrequency: 'yearly' as const, priority: 0.3 },
  { path: '/terms', changeFrequency: 'yearly' as const, priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap((page) => {
    const languages = {
      ...Object.fromEntries(locales.map((l) => [l, `${siteUrl}/${l}${page.path}`])),
      'x-default': `${siteUrl}/${defaultLocale}${page.path}`,
    };
    return locales.map((locale) => ({
      url: `${siteUrl}/${locale}${page.path}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: page.changeFrequency,
      priority: page.priority,
      alternates: { languages },
    }));
  });
}
