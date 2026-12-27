import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAllPosts, getPost } from '../../../../content/blog';
import { defaultLocale, isIndexable, isLocale, locales, ogLocales } from '../../../../i18n/config';
import { buildBlogPostJsonLd, serializeJsonLd } from '../../../../lib/seo';
import { getSiteContent } from '../../../../sanity/content';
import BlogArticleView from '../../../../components/blog/BlogArticleView';

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    getAllPosts().map((post) => ({ locale, slug: post.slug })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const post = getPost(slug);
  if (!post) return {};
  const copy = post.content[locale];

  return {
    title: copy.metaTitle,
    description: copy.description,
    keywords: [copy.keyword, copy.tag, 'HiFeed'],
    alternates: {
      canonical: `/${locale}/blog/${post.slug}`,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, `/${l}/blog/${post.slug}`])),
        'x-default': `/${defaultLocale}/blog/${post.slug}`,
      },
    },
    openGraph: {
      type: 'article',
      url: `/${locale}/blog/${post.slug}`,
      siteName: 'HiFeed',
      title: copy.metaTitle,
      description: copy.description,
      publishedTime: post.datePublished,
      modifiedTime: post.dateModified,
      locale: ogLocales[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocales[l]),
      images: [
        {
          url: post.ogImage.src,
          width: post.ogImage.width,
          height: post.ogImage.height,
          alt: copy.heroAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      site: '@hifeed',
      title: copy.metaTitle,
      description: copy.description,
      images: [{ url: post.ogImage.src, alt: copy.heroAlt }],
    },
    robots: {
      index: isIndexable,
      follow: isIndexable,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const post = getPost(slug);
  if (!post) notFound();
  const { settings } = await getSiteContent(locale);
  const jsonLd = buildBlogPostJsonLd(locale, post);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <BlogArticleView locale={locale} post={post} settings={settings} />
    </>
  );
}
