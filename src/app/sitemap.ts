import type { MetadataRoute } from 'next';
import { defaultLocale, locales, siteUrl } from '../i18n/config';
import { getAllPosts } from '../content/blog';

const LAST_MODIFIED = new Date('2026-12-27T00:00:00Z');

const pages = [
  { path: '', changeFrequency: 'weekly' as const, priority: 1.0, lastModified: LAST_MODIFIED },
  { path: '/blog', changeFrequency: 'weekly' as const, priority: 0.8, lastModified: LAST_MODIFIED },
  ...getAllPosts().map((post) => ({
    path: `/blog/${post.slug}`,
    changeFrequency: 'monthly' as const,
    priority: post.partner ? 0.4 : 0.7,
    lastModified: new Date(post.dateModified),
  })),
  { path: '/privacy', changeFrequency: 'yearly' as const, priority: 0.3, lastModified: LAST_MODIFIED },
  { path: '/terms', changeFrequency: 'yearly' as const, priority: 0.3, lastModified: LAST_MODIFIED },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap((page) => {
    const languages = {
      ...Object.fromEntries(locales.map((l) => [l, `${siteUrl}/${l}${page.path}`])),
      'x-default': `${siteUrl}/${defaultLocale}${page.path}`,
    };
    return locales.map((locale) => ({
      url: `${siteUrl}/${locale}${page.path}`,
      lastModified: page.lastModified,
      changeFrequency: page.changeFrequency,
      priority: page.priority,
      alternates: { languages },
    }));
  });
}
