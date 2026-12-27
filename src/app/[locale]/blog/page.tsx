import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronRight } from 'lucide-react';
import {
  BLOG_UI,
  getEditorialPosts,
  getPartnerPosts,
  readMinutes,
} from '../../../content/blog';
import { defaultLocale, isIndexable, isLocale, locales, ogLocales } from '../../../i18n/config';
import { buildBlogIndexJsonLd, serializeJsonLd } from '../../../lib/seo';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';

type Props = { params: Promise<{ locale: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const ui = BLOG_UI[locale];

  return {
    title: ui.indexMetaTitle,
    description: ui.indexDescription,
    alternates: {
      canonical: `/${locale}/blog`,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, `/${l}/blog`])),
        'x-default': `/${defaultLocale}/blog`,
      },
    },
    openGraph: {
      type: 'website',
      url: `/${locale}/blog`,
      siteName: 'HiFeed',
      title: ui.indexMetaTitle,
      description: ui.indexDescription,
      locale: ogLocales[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocales[l]),
      images: [{ url: '/images/og-hifeed.jpg', width: 1200, height: 630, alt: ui.indexTitle }],
    },
    twitter: {
      card: 'summary_large_image',
      site: '@hifeed',
      title: ui.indexMetaTitle,
      description: ui.indexDescription,
      images: ['/images/og-hifeed.jpg'],
    },
    robots: {
      index: isIndexable,
      follow: isIndexable,
    },
  };
}

export default async function BlogIndexPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const ui = BLOG_UI[locale];
  const editorialPosts = getEditorialPosts();
  const partnerPosts = getPartnerPosts();
  const jsonLd = buildBlogIndexJsonLd(locale, [...editorialPosts, ...partnerPosts]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <Header variant="page" localePath="/blog" />
      <main id="main-content" className="min-h-[100dvh] bg-hifeed-canvas pt-24 pb-16 sm:pt-28 sm:pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-hifeed-muted sm:text-sm">
            <Link href={`/${locale}`} className="hover:text-hifeed-cta">
              {ui.home}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
            <span className="font-medium text-hifeed-ink" aria-current="page">
              {ui.navLabel}
            </span>
          </nav>

          <header className="mt-5 max-w-2xl">
            <h1 className="font-display text-3xl font-bold tracking-[-0.02em] text-hifeed-ink sm:text-4xl lg:text-5xl">
              {ui.indexTitle}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-hifeed-muted sm:text-lg">
              {ui.indexIntro}
            </p>
          </header>

          <section aria-label={ui.indexTitle} className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {editorialPosts.map((post) => {
              const copy = post.content[locale];
              return (
                <article key={post.slug} className="flex">
                  <Link
                    href={`/${locale}/blog/${post.slug}`}
                    className="group flex w-full flex-col overflow-hidden rounded-2xl border border-hifeed-border bg-white shadow-mineral transition-colors hover:border-hifeed-cta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hifeed-cta"
                  >
                    {post.hero.kind === 'image' && (
                      <div className="overflow-hidden bg-hifeed-canvas">
                        <img
                          src={post.hero.src}
                          alt={copy.heroAlt}
                          width={post.hero.width}
                          height={post.hero.height}
                          className="aspect-[16/9] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </div>
                    )}
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-center gap-2 text-xs text-hifeed-muted">
                        <span className="rounded-full bg-hifeed-mint-soft px-2.5 py-0.5 font-semibold text-hifeed-forest">
                          {copy.tag}
                        </span>
                        <span>{ui.readTime(readMinutes(copy))}</span>
                      </div>
                      <h2 className="mt-3 font-display text-lg font-bold leading-snug text-hifeed-ink group-hover:text-hifeed-cta">
                        {copy.title}
                      </h2>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-hifeed-muted">
                        {copy.excerpt}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-hifeed-cta">
                        <span>{ui.readArticle}</span>
                        <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2} aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </article>
              );
            })}
          </section>

          {partnerPosts.length > 0 && (
            <section
              aria-labelledby="partner-section-heading"
              className="mt-16 border-t border-hifeed-border/80 pt-8"
            >
              <h2
                id="partner-section-heading"
                className="font-display text-sm font-semibold uppercase tracking-wider text-hifeed-muted"
              >
                {ui.partnerSection}
              </h2>
              <p className="mt-1 text-xs text-hifeed-muted">{ui.partnerSectionNote}</p>
              <div className="mt-4 space-y-2.5">
                {partnerPosts.map((post) => {
                  const copy = post.content[locale];
                  return (
                    <Link
                      key={post.slug}
                      href={`/${locale}/blog/${post.slug}`}
                      className="flex items-center justify-between gap-4 rounded-xl border border-hifeed-border/80 bg-white/80 px-4 py-3 text-sm transition-colors hover:border-hifeed-cta hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hifeed-cta"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <img
                          src="/images/partners/databyte-cloud-logo.webp"
                          alt="Databyte Cloud"
                          width={32}
                          height={32}
                          loading="lazy"
                          className="h-7 w-7 shrink-0 object-contain"
                        />
                        <div className="min-w-0">
                          <p className="truncate font-display text-sm font-semibold text-hifeed-ink">
                            {copy.title}
                          </p>
                          <p className="truncate text-xs text-hifeed-muted">{copy.excerpt}</p>
                        </div>
                      </div>
                      <ChevronRight className="h-4 w-4 shrink-0 text-hifeed-muted" strokeWidth={2} aria-hidden="true" />
                    </Link>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      </main>
      <Footer variant="page" />
    </>
  );
}
