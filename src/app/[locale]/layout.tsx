import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import { JetBrains_Mono, Outfit, Plus_Jakarta_Sans } from 'next/font/google';
import { LocaleProvider } from '../../i18n/LocaleProvider';
import { getSiteContent } from '../../sanity/content';
import { defaultLocale, isIndexable, isLocale, locales, ogLocales, siteUrl } from '../../i18n/config';
import { buildHomeJsonLd, serializeJsonLd } from '../../lib/seo';
import Analytics from '../../components/Analytics';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: '#F4F7F5',
  width: 'device-width',
  initialScale: 1,
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { dictionary, seo } = await getSiteContent(locale);
  const { meta } = dictionary;
  const ogImage = { ...seo.ogImage, alt: seo.ogImage.alt || meta.ogImageAlt };
  const indexable = isIndexable && !seo.noIndex;

  return {
    title: meta.title,
    description: meta.description,
    metadataBase: new URL(siteUrl),
    applicationName: 'HiFeed',
    keywords: seo.keywords,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, `/${l}`])),
        'x-default': `/${defaultLocale}`,
      },
    },
    icons: {
      icon: '/favicon.ico',
    },
    openGraph: {
      type: 'website',
      url: `/${locale}`,
      siteName: 'HiFeed',
      title: meta.title,
      description: meta.description,
      locale: ogLocales[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocales[l]),
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      site: '@hifeed',
      title: meta.title,
      description: meta.description,
      images: [{ url: ogImage.url, alt: ogImage.alt }],
    },
    robots: {
      index: indexable,
      follow: indexable,
      googleBot: {
        index: indexable,
        follow: indexable,
        'max-snippet': -1,
        'max-image-preview': 'large',
        'max-video-preview': -1,
      },
    },
    manifest: '/manifest.webmanifest',
    verification: {
      google: process.env.NEXT_PUBLIC_GSC_VERIFICATION,
    },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { dictionary, media, settings } = await getSiteContent(locale);
  const jsonLd = buildHomeJsonLd(locale, dictionary, media, settings);

  return (
    <html
      lang={locale}
      className={`${outfit.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
        />
      </head>
      <body className="bg-hifeed-canvas text-hifeed-ink font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-hifeed-cta focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:outline-none focus:ring-2 focus:ring-hifeed-green"
        >
          {locale === 'id' ? 'Lompat ke konten utama' : 'Skip to main content'}
        </a>
        <Analytics />
        <LocaleProvider initialLocale={locale} dictionary={dictionary} media={media} settings={settings}>
          {children}
        </LocaleProvider>
      </body>
    </html>
  );
}
