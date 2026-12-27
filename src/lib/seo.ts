import type { Dictionary, Locale } from '../i18n/dictionaries';
import type { SiteMedia, SiteSettings } from '../sanity/content';
import { siteUrl } from '../i18n/config';

export const LOCALIZED_KEYWORDS: Record<Locale, string[]> = {
  en: [
    'HiFeed',
    'complete cattle feed pellets',
    'low-methane cattle feed',
    'enteric methane reduction feed',
    'carbon negative livestock feed',
    'Indigofera cattle feed Indonesia',
    'sustainable cattle farming',
    'livestock carbon insetting',
    'verified cattle MRV',
    'climate tech agriculture Southeast Asia',
    'KOPT 1-1 cattle feed',
  ],
  id: [
    'HiFeed',
    'pakan sapi lengkap',
    'pelet pakan sapi',
    'complete feed sapi',
    'pakan sapi potong',
    'pakan sapi perah',
    'pakan ternak indigofera',
    'pakan sapi hemat biaya',
    'penggemukan sapi modern',
    'pakan sapi rendah metana',
    'peternakan berkelanjutan Indonesia',
    'karbon kredit peternakan',
    'supplier pakan sapi Jawa Barat',
  ],
};

export function serializeJsonLd(graph: Record<string, unknown>): string {
  // Escape "<" so CMS or dynamic text can never prematurely close a <script> tag.
  return JSON.stringify(graph).replace(/</g, '\\u003c');
}

export function buildHomeJsonLd(
  locale: Locale,
  dictionary: Dictionary,
  media: SiteMedia,
  settings: SiteSettings,
): Record<string, unknown> {
  const pageUrl = `${siteUrl}/${locale}`;
  const logoUrl = media.logo.startsWith('http') ? media.logo : `${siteUrl}${media.logo}`;
  const productImageUrl = `${siteUrl}/images/hero-pellet-exploded.webp`;
  const orgId = `${siteUrl}/#organization`;
  const websiteId = `${siteUrl}/#website`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': orgId,
        name: 'HiFeed',
        legalName: locale === 'id' ? 'PT HiFeed Climate Tech Ventures' : 'FeedX Pte Ltd',
        url: siteUrl,
        logo: {
          '@type': 'ImageObject',
          url: logoUrl,
        },
        sameAs: [settings.linkedinUrl, settings.instagramUrl].filter(Boolean),
        address:
          locale === 'id'
            ? {
                '@type': 'PostalAddress',
                streetAddress: 'Jl. K.H. Ahmad Dahlan No. 20, Malabar, Lengkong',
                addressLocality: 'Bandung',
                addressRegion: 'Jawa Barat',
                postalCode: '40262',
                addressCountry: 'ID',
              }
            : {
                '@type': 'PostalAddress',
                streetAddress: '33A Pagoda St',
                addressLocality: 'Singapore',
                postalCode: '059192',
                addressCountry: 'SG',
              },
        contactPoint: [
          {
            '@type': 'ContactPoint',
            email: settings.contactEmail,
            telephone: `+${settings.whatsappNumber.replace(/\D/g, '')}`,
            contactType: 'sales',
            areaServed: ['ID', 'SG'],
            availableLanguage: ['en', 'id'],
          },
        ],
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        name: 'HiFeed',
        url: pageUrl,
        inLanguage: locale,
        publisher: { '@id': orgId },
      },
      {
        '@type': 'Product',
        '@id': `${pageUrl}#product-kopt-1-1`,
        name:
          locale === 'id'
            ? 'HiFeed Complete Feed Pellets (KOPT 1-1)'
            : 'HiFeed Complete Cattle Feed Pellets (KOPT 1-1)',
        description: dictionary.meta.description,
        image: [productImageUrl, `${siteUrl}/images/og-hifeed.jpg`],
        sku: 'KOPT-1-1',
        category: locale === 'id' ? 'Pakan Ternak Sapi Lengkap' : 'Complete Cattle Feed Pellets',
        brand: {
          '@type': 'Brand',
          name: 'HiFeed',
        },
        manufacturer: { '@id': orgId },
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: dictionary.faq.questions.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'HiFeed',
            item: pageUrl,
          },
        ],
      },
    ],
  };
}
