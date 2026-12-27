import type { Dictionary, Locale } from '../i18n/dictionaries';
import type { SiteMedia, SiteSettings } from '../sanity/content';
import { siteUrl } from '../i18n/config';

export const LOCALIZED_KEYWORDS: Record<Locale, string[]> = {
  en: [
    'HiFeed',
    'complete cattle feed pellets',
    'green concentrate pellet',
    'fermented cattle silage',
    'KOPT 1-1 cattle feed',
    'ready-to-serve cattle feed',
    'low-methane cattle feed',
    'sustainable livestock nutrition',
    'beef and dairy cattle feed Indonesia',
    'pellet feed supplier Southeast Asia',
  ],
  id: [
    'HiFeed',
    'pakan sapi lengkap',
    'pelet pakan sapi',
    'complete feed sapi',
    'green concentrate pellet',
    'silase pakan ternak',
    'pakan sapi potong',
    'pakan sapi perah',
    'pakan sapi hemat biaya',
    'penggemukan sapi modern',
    'pakan sapi rendah metana',
    'supplier pakan sapi Jawa Barat',
  ],
};

export const PRODUCT_IMAGES: Record<string, string> = {
  complete_pellet: '/images/prod-complete-pellet.webp',
  green_concentrate: '/images/prod-green-concentrate.webp',
  silage: '/images/prod-silage.webp',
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
  const orgId = `${siteUrl}/#organization`;
  const websiteId = `${siteUrl}/#website`;

  const productItems = dictionary.products.catalog.map((item, idx) => ({
    '@type': 'ListItem',
    position: idx + 1,
    item: {
      '@type': 'Product',
      '@id': `${pageUrl}#product-${item.id}`,
      name: `HiFeed ${item.name}`,
      description: `${item.tag}. ${item.spec1}. ${item.spec2}.`,
      image: [`${siteUrl}${PRODUCT_IMAGES[item.id] ?? '/images/og-hifeed.jpg'}`],
      sku: item.code,
      category: locale === 'id' ? 'Pakan Ternak Sapi' : 'Cattle Feed Nutrition',
      brand: {
        '@type': 'Brand',
        name: 'HiFeed',
      },
      manufacturer: { '@id': orgId },
    },
  }));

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
        '@type': 'ItemList',
        '@id': `${pageUrl}#products`,
        name: dictionary.products.title,
        itemListElement: productItems,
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
