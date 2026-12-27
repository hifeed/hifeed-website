import React from 'react';
import Link from 'next/link';
import {
  BarChart3,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  Code2,
  Handshake,
  Heart,
  Leaf,
  MessageCircle,
  Milk,
  Scale,
  Server,
  ShieldCheck,
  Sparkles,
  Sprout,
  TrendingDown,
  Truck,
  Wallet,
} from 'lucide-react';
import type { Locale } from '../../i18n/dictionaries';
import type { SiteSettings } from '../../sanity/content';
import {
  BLOG_UI,
  formatBlogDate,
  getRelatedPosts,
  homeAnchorHref,
  readMinutes,
  type BlogBlock,
  type BlogIcon,
  type BlogPost,
} from '../../content/blog';
import { buildWhatsappMessageUrl } from '../../lib/contact';
import Header from '../Header';
import Footer from '../Footer';
import PartnerLockup from './PartnerLockup';
import TrackedAnchor from './TrackedAnchor';

function renderIcon(icon: BlogIcon) {
  const props = { className: 'h-5 w-5 text-hifeed-cta', strokeWidth: 1.9, 'aria-hidden': true as const };
  switch (icon) {
    case 'clock':
      return <Clock {...props} />;
    case 'wallet':
      return <Wallet {...props} />;
    case 'leaf':
      return <Leaf {...props} />;
    case 'truck':
      return <Truck {...props} />;
    case 'scale':
      return <Scale {...props} />;
    case 'heart':
      return <Heart {...props} />;
    case 'shield':
      return <ShieldCheck {...props} />;
    case 'milk':
      return <Milk {...props} />;
    case 'sprout':
      return <Sprout {...props} />;
    case 'calendar':
      return <Calendar {...props} />;
    case 'trending-down':
      return <TrendingDown {...props} />;
    case 'handshake':
      return <Handshake {...props} />;
    case 'code':
      return <Code2 {...props} />;
    case 'server':
      return <Server {...props} />;
    case 'chart':
      return <BarChart3 {...props} />;
    case 'sparkles':
      return <Sparkles {...props} />;
  }
}

interface BlogArticleViewProps {
  locale: Locale;
  post: BlogPost;
  settings: SiteSettings;
}

const BlogArticleView: React.FC<BlogArticleViewProps> = ({ locale, post, settings }) => {
  const ui = BLOG_UI[locale];
  const copy = post.content[locale];
  const minutes = readMinutes(copy);
  const related = getRelatedPosts(post.slug, 3);
  const waHref = buildWhatsappMessageUrl(settings.whatsappNumber, ui.whatsappMessage(copy.title));
  const productHref = post.product ? homeAnchorHref(locale, `product-${post.product}`) : `/${locale}#products`;

  const renderBlock = (block: BlogBlock, index: number) => {
    switch (block.type) {
      case 'p':
        return (
          <p key={index} className="text-base leading-relaxed text-hifeed-ink/90 sm:text-[17px]">
            {block.text}
          </p>
        );
      case 'h2':
        return (
          <h2
            key={index}
            className="pt-4 font-display text-2xl font-bold tracking-tight text-hifeed-ink sm:text-[26px]"
          >
            {block.text}
          </h2>
        );
      case 'image':
        return (
          <figure key={index} className="my-2">
            {block.layout === 'product' ? (
              <div className="mx-auto max-w-sm overflow-hidden rounded-2xl border border-hifeed-border bg-white p-3 shadow-mineral">
                <img
                  src={block.src}
                  alt={block.alt}
                  width={block.width}
                  height={block.height}
                  loading="lazy"
                  decoding="async"
                  className="mx-auto h-auto max-h-[380px] w-full rounded-xl object-contain"
                />
              </div>
            ) : (
              <div className="overflow-hidden rounded-2xl border border-hifeed-border bg-white shadow-mineral">
                <img
                  src={block.src}
                  alt={block.alt}
                  width={block.width}
                  height={block.height}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>
            )}
            {block.caption && (
              <figcaption className="mt-2.5 text-center text-xs text-hifeed-muted">
                {block.caption}
              </figcaption>
            )}
          </figure>
        );
      case 'points':
        return (
          <section key={index} aria-label={ui.keyPoints} className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
            {block.items.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3.5 rounded-2xl border border-hifeed-border bg-white p-4 shadow-mineral"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-hifeed-mint-soft">
                  {renderIcon(item.icon)}
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-hifeed-ink sm:text-base">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-sm leading-snug text-hifeed-muted">{item.text}</p>
                </div>
              </div>
            ))}
          </section>
        );
      case 'steps':
        return (
          <ol
            key={index}
            aria-label={ui.stepsTitle}
            className="space-y-3 rounded-2xl border border-hifeed-border bg-white p-5 shadow-mineral sm:p-6"
          >
            {block.items.map((step, idx) => (
              <li key={idx} className="flex items-start gap-3.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-hifeed-forest font-mono text-xs font-semibold text-white">
                  {idx + 1}
                </span>
                <p className="pt-0.5 text-sm leading-relaxed text-hifeed-ink sm:text-base">{step}</p>
              </li>
            ))}
          </ol>
        );
      case 'stat':
        return (
          <aside
            key={index}
            className="rounded-2xl bg-hifeed-forest px-6 py-7 text-center text-white shadow-mineral sm:px-8 sm:py-8"
          >
            <p className="font-display text-3xl font-bold tracking-tight text-hifeed-mint sm:text-4xl">
              {block.value}
            </p>
            <p className="mt-1 font-display text-base font-semibold text-white sm:text-lg">
              {block.label}
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-emerald-50/85">
              {block.text}
            </p>
          </aside>
        );
      case 'cta': {
        const isMid = block.placement === 'mid';
        const isExternal = Boolean(block.externalHref);
        const primaryHref = block.externalHref
          ? block.externalHref
          : homeAnchorHref(locale, block.anchor ?? 'consultation');

        return (
          <aside
            key={index}
            data-cta-placement={block.placement}
            className={`rounded-2xl border p-6 sm:p-7 ${
              isMid
                ? 'border-hifeed-cta/25 bg-hifeed-mint-soft/75'
                : 'border-hifeed-forest bg-hifeed-forest text-white shadow-mineral'
            }`}
          >
            <h2
              className={`font-display text-xl font-bold tracking-tight sm:text-2xl ${
                isMid ? 'text-hifeed-ink' : 'text-white'
              }`}
            >
              {block.title}
            </h2>
            <p
              className={`mt-2 max-w-xl text-sm leading-relaxed sm:text-base ${
                isMid ? 'text-hifeed-muted' : 'text-emerald-50/90'
              }`}
            >
              {block.text}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              {isExternal ? (
                <TrackedAnchor
                  locale={locale}
                  location={`blog_${post.slug}_${block.placement}_ext`}
                  href={primaryHref}
                  target="_blank"
                  rel="noopener"
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold transition-colors ${
                    isMid
                      ? 'bg-hifeed-cta text-white hover:bg-hifeed-forest'
                      : 'bg-white text-hifeed-forest hover:bg-emerald-50'
                  }`}
                >
                  <span>{block.button}</span>
                  <ChevronRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                </TrackedAnchor>
              ) : (
                <TrackedAnchor
                  locale={locale}
                  location={`blog_${post.slug}_${block.placement}`}
                  href={primaryHref}
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold transition-colors ${
                    isMid
                      ? 'bg-hifeed-cta text-white hover:bg-hifeed-forest'
                      : 'bg-white text-hifeed-forest hover:bg-emerald-50'
                  }`}
                >
                  <span>{block.button}</span>
                  <ChevronRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                </TrackedAnchor>
              )}

              {block.secondary === 'product' && (
                <Link
                  href={productHref}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-hifeed-cta/30 bg-white px-5 py-2.5 text-sm font-semibold text-hifeed-forest transition-colors hover:border-hifeed-cta"
                >
                  <span>{ui.viewProduct}</span>
                  <ChevronRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                </Link>
              )}

              {block.secondary === 'whatsapp' && (
                <TrackedAnchor
                  locale={locale}
                  location={`blog_${post.slug}_${block.placement}_wa`}
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors ${
                    isMid
                      ? 'border-hifeed-cta/30 bg-white text-hifeed-forest hover:border-hifeed-cta'
                      : 'border-white/30 bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  <span>{ui.whatsapp}</span>
                </TrackedAnchor>
              )}
            </div>
          </aside>
        );
      }
      case 'faq':
        return (
          <section key={index} className="pt-2">
            <h2 className="font-display text-2xl font-bold tracking-tight text-hifeed-ink">
              {ui.faqTitle}
            </h2>
            <div className="mt-4 space-y-3">
              {block.items.map((item, idx) => (
                <details
                  key={idx}
                  className="group rounded-2xl border border-hifeed-border bg-white p-5 shadow-mineral"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-bold text-hifeed-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hifeed-cta">
                    <span>{item.q}</span>
                    <ChevronRight
                      className="h-4 w-4 shrink-0 text-hifeed-cta transition-transform duration-200 group-open:rotate-90"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-hifeed-muted sm:text-base">{item.a}</p>
                </details>
              ))}
            </div>
          </section>
        );
      case 'brands':
        return (
          <div key={index} className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {block.items.map((brand) => {
              const isHome = brand.href === 'home';
              const cardInner = (
                <>
                  <div className="flex h-16 items-center justify-center rounded-xl bg-hifeed-canvas p-3">
                    <img
                      src={brand.logo}
                      alt={brand.name}
                      width={brand.logoWidth}
                      height={brand.logoHeight}
                      loading="lazy"
                      className="max-h-12 w-auto object-contain"
                    />
                  </div>
                  <h3 className="mt-3 font-display text-base font-bold text-hifeed-ink">
                    {brand.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-hifeed-muted">{brand.text}</p>
                </>
              );
              const cardClass =
                'flex flex-col rounded-2xl border border-hifeed-border bg-white p-4 shadow-mineral transition-colors hover:border-hifeed-cta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hifeed-cta';

              return isHome ? (
                <Link key={brand.name} href={`/${locale}`} className={cardClass}>
                  {cardInner}
                </Link>
              ) : (
                <a
                  key={brand.name}
                  href={brand.href}
                  target="_blank"
                  rel="noopener"
                  className={cardClass}
                >
                  {cardInner}
                </a>
              );
            })}
          </div>
        );
      case 'outbound':
        return (
          <section
            key={index}
            className="rounded-2xl border border-hifeed-border bg-white p-6 shadow-mineral"
          >
            <h2 className="font-display text-lg font-bold text-hifeed-ink">{block.title}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-hifeed-muted">{block.text}</p>
            <ul className="mt-4 space-y-2">
              {block.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-hifeed-cta hover:text-hifeed-forest hover:underline"
                  >
                    <span>{link.label}</span>
                    <ChevronRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        );
    }
  };

  return (
    <>
      <Header variant="page" localePath={`/blog/${post.slug}`} />
      <main id="main-content" className="min-h-[100dvh] bg-hifeed-canvas pt-24 pb-16 sm:pt-28 sm:pb-20">
        <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-hifeed-muted sm:text-sm">
            <Link href={`/${locale}`} className="hover:text-hifeed-cta">
              {ui.home}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
            <Link href={`/${locale}/blog`} className="hover:text-hifeed-cta">
              {ui.navLabel}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
            <span className="truncate font-medium text-hifeed-ink" aria-current="page">
              {copy.tag}
            </span>
          </nav>

          <header className="mt-5">
            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <span className="rounded-full bg-hifeed-mint-soft px-3 py-1 font-semibold text-hifeed-forest">
                {copy.tag}
              </span>
              <span className="text-hifeed-muted">
                {ui.published}{' '}
                <time dateTime={post.datePublished}>{formatBlogDate(post.datePublished, locale)}</time>
              </span>
              <span aria-hidden="true" className="text-hifeed-border">
                &bull;
              </span>
              <span className="text-hifeed-muted">{ui.readTime(minutes)}</span>
            </div>

            <h1 className="mt-4 font-display text-3xl font-bold leading-tight tracking-[-0.02em] text-hifeed-ink sm:text-4xl">
              {copy.title}
            </h1>
          </header>

          <div className="mt-7">
            {post.hero.kind === 'partner-lockup' ? (
              <PartnerLockup alt={copy.heroAlt} />
            ) : (
              <div className="overflow-hidden rounded-2xl border border-hifeed-border bg-white shadow-mineral">
                <img
                  src={post.hero.src}
                  alt={copy.heroAlt}
                  width={post.hero.width}
                  height={post.hero.height}
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>
            )}
          </div>

          <div className="mt-8 space-y-5">{copy.blocks.map(renderBlock)}</div>

          <div className="mt-10 border-t border-hifeed-border pt-6">
            <Link
              href={`/${locale}/blog`}
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-hifeed-cta hover:text-hifeed-forest"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              <span>{ui.backToBlog}</span>
            </Link>
          </div>
        </article>

        {related.length > 0 && (
          <section
            aria-labelledby="related-articles-heading"
            className="mx-auto mt-14 max-w-6xl px-4 sm:px-6 lg:px-8"
          >
            <h2
              id="related-articles-heading"
              className="font-display text-2xl font-bold tracking-tight text-hifeed-ink"
            >
              {ui.related}
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => {
                const itemCopy = item.content[locale];
                return (
                  <Link
                    key={item.slug}
                    href={`/${locale}/blog/${item.slug}`}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-hifeed-border bg-white shadow-mineral transition-colors hover:border-hifeed-cta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hifeed-cta"
                  >
                    {item.hero.kind === 'image' && (
                      <div className="overflow-hidden bg-hifeed-canvas">
                        <img
                          src={item.hero.src}
                          alt={itemCopy.heroAlt}
                          width={item.hero.width}
                          height={item.hero.height}
                          loading="lazy"
                          className="aspect-[16/9] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </div>
                    )}
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-center gap-2 text-xs text-hifeed-muted">
                        <span className="rounded-full bg-hifeed-mint-soft px-2.5 py-0.5 font-semibold text-hifeed-forest">
                          {itemCopy.tag}
                        </span>
                        <span>{ui.readTime(readMinutes(itemCopy))}</span>
                      </div>
                      <h3 className="mt-3 font-display text-base font-bold leading-snug text-hifeed-ink group-hover:text-hifeed-cta">
                        {itemCopy.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-snug text-hifeed-muted">{itemCopy.excerpt}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </main>
      <Footer variant="page" />
    </>
  );
};

export default BlogArticleView;
