import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { getSiteContent } from '../../../sanity/content';
import { defaultLocale, isLocale, locales } from '../../../i18n/config';

type Props = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { dictionary } = await getSiteContent(locale);
  return {
    title: `${dictionary.legal.privacyTitle} | HiFeed`,
    description: dictionary.legal.privacyIntro,
    alternates: {
      canonical: `/${locale}/privacy`,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, `/${l}/privacy`])),
        'x-default': `/${defaultLocale}/privacy`,
      },
    },
  };
}

export default async function PrivacyPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { dictionary } = await getSiteContent(locale);
  const l = dictionary.legal;

  return (
    <main id="main-content" className="min-h-[100dvh] bg-hifeed-canvas px-4 py-16 sm:px-6 lg:px-8">
      <article className="mx-auto max-w-3xl rounded-2xl border border-hifeed-border bg-white p-8 shadow-mineral sm:p-12">
        <Link
          href={`/${locale}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-hifeed-cta hover:text-hifeed-cta-hover"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
          {l.backHome}
        </Link>
        <h1 className="mt-6 font-display text-3xl font-bold tracking-tight text-hifeed-ink sm:text-4xl">
          {l.privacyTitle}
        </h1>
        <p className="mt-2 font-mono text-xs text-hifeed-muted">{l.lastUpdated}</p>
        <p className="mt-6 text-base leading-relaxed text-hifeed-muted">{l.privacyIntro}</p>

        <section className="mt-8 space-y-6">
          <div>
            <h2 className="font-display text-xl font-bold text-hifeed-ink">{l.privacyCollectTitle}</h2>
            <p className="mt-2 leading-relaxed text-hifeed-muted">{l.privacyCollectBody}</p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-hifeed-ink">{l.privacyUseTitle}</h2>
            <p className="mt-2 leading-relaxed text-hifeed-muted">{l.privacyUseBody}</p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-hifeed-ink">{l.privacyRetentionTitle}</h2>
            <p className="mt-2 leading-relaxed text-hifeed-muted">{l.privacyRetentionBody}</p>
          </div>
        </section>
      </article>
    </main>
  );
}
