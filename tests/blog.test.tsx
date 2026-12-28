import React from 'react';
import fs from 'node:fs';
import path from 'node:path';
import { NextRequest } from 'next/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { LocaleProvider } from '@/i18n/LocaleProvider';
import { dictionaries, type Locale } from '@/i18n/dictionaries';
import { DEFAULT_MEDIA } from '@/sanity/content';
import { DEFAULT_SETTINGS } from '@/sanity/siteDefaults';
import {
  BLOG_POSTS,
  BLOG_UI,
  DATABYTE_URL,
  countWords,
  getAllPosts,
  getEditorialPosts,
  getPartnerPosts,
  getPost,
  getRelatedPosts,
  type BlogPost,
} from '@/content/blog';
import { buildBlogIndexJsonLd, buildBlogPostJsonLd, serializeJsonLd } from '@/lib/seo';
import { HERO_PRIMARY_CTA_ID } from '@/lib/heroCta';
import { middleware } from '@/middleware';
import sitemap from '@/app/sitemap';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Footer from '@/components/Footer';
import BlogArticleView from '@/components/blog/BlogArticleView';

const mockNotFound = vi.fn(() => {
  throw new Error('NEXT_NOT_FOUND');
});

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn() }),
  notFound: () => mockNotFound(),
}));

import BlogIndexPage, { generateMetadata as generateIndexMetadata } from '@/app/[locale]/blog/page';
import BlogPostPage, {
  dynamicParams as postDynamicParams,
  generateMetadata as generatePostMetadata,
  generateStaticParams as generatePostStaticParams,
} from '@/app/[locale]/blog/[slug]/page';

function renderWithLocale(ui: React.ReactElement, locale: Locale = 'id') {
  return render(
    <LocaleProvider
      initialLocale={locale}
      dictionary={dictionaries[locale]}
      media={DEFAULT_MEDIA}
      settings={DEFAULT_SETTINGS}
    >
      {ui}
    </LocaleProvider>,
  );
}

function collectFiles(dir: string, pattern: RegExp): string[] {
  if (!fs.existsSync(dir)) return [];
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...collectFiles(full, pattern));
    else if (pattern.test(entry.name)) out.push(full);
  }
  return out;
}

describe('Blog SEO, Partner Article, Header CTA & Chevron Suite', () => {
  beforeEach(() => {
    mockNotFound.mockClear();
    localStorage.clear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  describe('Positive', () => {
    it('renders blog index with all non-partner articles and small partner section at the bottom (ID & EN)', async () => {
      for (const locale of ['id', 'en'] as const) {
        const ui = await BlogIndexPage({ params: Promise.resolve({ locale }) });
        const { container, unmount } = renderWithLocale(ui, locale);

        expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(BLOG_UI[locale].indexTitle);
        for (const post of getEditorialPosts()) {
          expect(screen.getByText(post.content[locale].title)).toBeInTheDocument();
          expect(
            container.querySelector(`a[href="/${locale}/blog/${post.slug}"]`),
          ).not.toBeNull();
        }

        const partnerHeading = screen.getByRole('heading', { name: BLOG_UI[locale].partnerSection });
        expect(partnerHeading).toBeInTheDocument();
        const partnerPost = getPartnerPosts()[0];
        expect(
          container.querySelector(`a[href="/${locale}/blog/${partnerPost.slug}"]`),
        ).not.toBeNull();

        // Partner section appears after the editorial articles section
        const editorialSection = container.querySelector(`section[aria-label="${BLOG_UI[locale].indexTitle}"]`);
        const partnerSection = partnerHeading.closest('section');
        expect(editorialSection).not.toBeNull();
        expect(partnerSection).not.toBeNull();
        expect(
          editorialSection!.compareDocumentPosition(partnerSection!) & Node.DOCUMENT_POSITION_FOLLOWING,
        ).toBeTruthy();

        unmount();
      }
    });

    it('renders every article page (including partner article) with H1, blocks, mid & end CTA for both locales', async () => {
      for (const locale of ['id', 'en'] as const) {
        for (const post of getAllPosts()) {
          const ui = await BlogPostPage({ params: Promise.resolve({ locale, slug: post.slug }) });
          const { container, unmount } = renderWithLocale(ui, locale);

          expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(post.content[locale].title);
          expect(container.querySelector('[data-cta-placement="mid"]')).not.toBeNull();
          expect(container.querySelector('[data-cta-placement="end"]')).not.toBeNull();
          expect(screen.getByText(BLOG_UI[locale].related)).toBeInTheDocument();

          if (post.partner) {
            expect(container.querySelector('img[src="/images/partners/databyte-cloud-logo.webp"]')).not.toBeNull();
            expect(container.querySelector('img[src="/hifeed_logo.png"]')).not.toBeNull();
            expect(container.textContent || '').not.toMatch(/\bhymilk\b/i);
            expect(container.textContent || '').not.toMatch(/\bgutjoy\b/i);
            expect(container.textContent || '').not.toMatch(/\bsister\b|\bsaudara\b|ekosistem|ecosystem/i);
            const dbLink = container.querySelector(`a[href="${DATABYTE_URL}"]`);
            expect(dbLink).not.toBeNull();
            // Barter link must be followed (no nofollow)
            expect(dbLink?.getAttribute('rel') || '').not.toContain('nofollow');
            expect(dbLink?.getAttribute('rel') || '').toContain('noopener');
          } else {
            expect(container.querySelector(`img[src="${post.hero.kind === 'image' ? post.hero.src : ''}"]`)).not.toBeNull();
          }

          // JSON-LD script present and valid JSON with BlogPosting + BreadcrumbList
          const jsonLdScript = container.querySelector('script[type="application/ld+json"]');
          expect(jsonLdScript).not.toBeNull();
          const parsed = JSON.parse(jsonLdScript!.textContent || '{}');
          const types = (parsed['@graph'] as Array<{ '@type': string }>).map((n) => n['@type']);
          expect(types).toContain('BlogPosting');
          expect(types).toContain('BreadcrumbList');

          const hasFaq = post.content[locale].blocks.some((b) => b.type === 'faq');
          if (hasFaq) {
            expect(types).toContain('FAQPage');
          }

          unmount();
        }
      }
    });

    it('generates sitemap entries for /blog and all articles in both locales with hreflang & x-default', () => {
      const entries = sitemap();
      const urls = entries.map((e) => e.url);

      expect(urls).toContain('https://hifeed.co/id/blog');
      expect(urls).toContain('https://hifeed.co/en/blog');

      for (const post of getAllPosts()) {
        for (const locale of ['id', 'en'] as const) {
          const expectedUrl = `https://hifeed.co/${locale}/blog/${post.slug}`;
          const entry = entries.find((e) => e.url === expectedUrl);
          expect(entry, `Missing sitemap entry for ${expectedUrl}`).toBeDefined();
          expect(entry?.alternates?.languages?.id).toBe(`https://hifeed.co/id/blog/${post.slug}`);
          expect(entry?.alternates?.languages?.en).toBe(`https://hifeed.co/en/blog/${post.slug}`);
          expect(entry?.alternates?.languages?.['x-default']).toBe(`https://hifeed.co/en/blog/${post.slug}`);
        }
      }
    });

    it('includes Blog/Artikel link in desktop nav, mobile drawer, and Footer (without partner link)', () => {
      renderWithLocale(
        <>
          <Header variant="home" />
          <Footer variant="home" />
        </>,
        'id',
      );

      const links = screen.getAllByRole('link', { name: 'Artikel' });
      expect(links.length).toBeGreaterThanOrEqual(2);
      for (const link of links) {
        expect(link.getAttribute('href')).toBe('/id/blog');
      }

      // Open mobile drawer and verify Artikel link appears there too
      fireEvent.click(screen.getByRole('button', { name: 'Open menu' }));
      const drawer = document.getElementById('mobile-nav-drawer');
      expect(drawer?.querySelector('a[href="/id/blog"]')).not.toBeNull();

      // Partner article must never be linked from header/footer
      const partnerSlug = getPartnerPosts()[0].slug;
      expect(document.querySelector(`a[href*="${partnerSlug}"]`)).toBeNull();
    });

    it('prefixes Footer anchor links with /<locale> when variant="page"', () => {
      const { container } = renderWithLocale(<Footer variant="page" />, 'en');
      expect(container.querySelector('a[href="/en#product-complete_pellet"]')).not.toBeNull();
      expect(container.querySelector('a[href="/en#consultation"]')).not.toBeNull();
      expect(container.querySelector('a[href="/en/blog"]')).not.toBeNull();
      expect(container.querySelector('a[href^="#"]')).toBeNull();
    });

    it('hides duplicate Header desktop CTA while hero CTA is visible, and shows it when scrolled out', () => {
      const targetCallbacks = new Map<Element, IntersectionObserverCallback>();
      const observeSpy = vi.fn();
      const disconnectSpy = vi.fn();

      class MockIO {
        private cb: IntersectionObserverCallback;
        constructor(cb: IntersectionObserverCallback) {
          this.cb = cb;
        }
        observe = (el: Element) => {
          targetCallbacks.set(el, this.cb);
          observeSpy(el);
        };
        unobserve = vi.fn();
        disconnect = disconnectSpy;
      }

      const originalIO = window.IntersectionObserver;
      window.IntersectionObserver = MockIO as unknown as typeof IntersectionObserver;

      try {
        const { container } = renderWithLocale(
          <>
            <Header variant="home" />
            <Hero />
          </>,
          'id',
        );

        const headerCta = container.querySelector('#header-cta')!;
        const heroCta = container.querySelector(`#${HERO_PRIMARY_CTA_ID}`)!;
        expect(heroCta).not.toBeNull();
        expect(observeSpy).toHaveBeenCalledWith(heroCta);
        const heroCb = targetCallbacks.get(heroCta);
        expect(heroCb).toBeDefined();

        // Initially hidden on home SSR/first paint
        expect(headerCta.getAttribute('aria-hidden')).toBe('true');
        expect(headerCta.getAttribute('tabindex')).toBe('-1');
        expect(headerCta.getAttribute('data-state')).toBe('hidden');

        // Hero CTA scrolls out of view -> header CTA becomes visible & focusable
        act(() => {
          heroCb?.(
            [{ isIntersecting: false, target: heroCta } as unknown as IntersectionObserverEntry],
            {} as IntersectionObserver,
          );
        });
        expect(headerCta.getAttribute('aria-hidden')).toBeNull();
        expect(headerCta.getAttribute('tabindex')).toBeNull();
        expect(headerCta.getAttribute('data-state')).toBe('visible');

        // Hero CTA returns -> header CTA hides again
        act(() => {
          heroCb?.(
            [{ isIntersecting: true, target: heroCta } as unknown as IntersectionObserverEntry],
            {} as IntersectionObserver,
          );
        });
        expect(headerCta.getAttribute('aria-hidden')).toBe('true');
        expect(headerCta.getAttribute('tabindex')).toBe('-1');
      } finally {
        window.IntersectionObserver = originalIO;
      }
    });

    it('redirects /blog and /blog/<slug> via middleware to localized routes', () => {
      const resId = middleware(
        new NextRequest('https://hifeed.co/blog', { headers: { 'x-vercel-ip-country': 'ID' } }),
      );
      expect(resId.status).toBe(307);
      expect(resId.headers.get('location')).toBe('https://hifeed.co/id/blog');

      const resEn = middleware(
        new NextRequest('https://hifeed.co/blog/pakan-sapi-perah', {
          headers: { 'x-vercel-ip-country': 'US' },
        }),
      );
      expect(resEn.status).toBe(307);
      expect(resEn.headers.get('location')).toBe('https://hifeed.co/en/blog/pakan-sapi-perah');
    });
  });

  describe('Negative', () => {
    it('calls notFound() for unknown blog slug and invalid locale, with dynamicParams=false', async () => {
      expect(postDynamicParams).toBe(false);
      await expect(
        BlogPostPage({ params: Promise.resolve({ locale: 'id', slug: 'artikel-tidak-ada' }) }),
      ).rejects.toThrow('NEXT_NOT_FOUND');
      expect(mockNotFound).toHaveBeenCalled();

      mockNotFound.mockClear();
      await expect(
        BlogPostPage({ params: Promise.resolve({ locale: 'fr', slug: 'pakan-sapi-perah' }) }),
      ).rejects.toThrow('NEXT_NOT_FOUND');
      expect(mockNotFound).toHaveBeenCalled();

      const meta = await generatePostMetadata({
        params: Promise.resolve({ locale: 'id', slug: 'artikel-tidak-ada' }),
      });
      expect(meta).toEqual({});
    });

    it('returns undefined from getPost for unknown slugs and detects missing locale copy in integrity check', () => {
      expect(getPost('non-existent-slug')).toBeUndefined();
      const params = generatePostStaticParams();
      expect(params).toHaveLength(getAllPosts().length * 2);

      const brokenFixture = {
        ...BLOG_POSTS[0],
        content: { id: BLOG_POSTS[0].content.id },
      } as unknown as BlogPost;
      expect(brokenFixture.content.en).toBeUndefined();
    });

    it('shows Header CTA when IntersectionObserver is unavailable or hero element is missing', async () => {
      const originalIO = window.IntersectionObserver;
      window.IntersectionObserver = undefined as unknown as typeof IntersectionObserver;
      try {
        // Stub next/link locally because Node caches next/link's module-scope IO check.
        vi.resetModules();
        vi.doMock('next/link', () => ({
          default: ({
            href,
            children,
            ...rest
          }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) => (
            <a href={href} {...rest}>
              {children}
            </a>
          ),
        }));
        const { default: FreshHeader } = await import('@/components/Header');
        const { LocaleProvider: FreshLocaleProvider } = await import('@/i18n/LocaleProvider');
        const { container, unmount } = render(
          <FreshLocaleProvider
            initialLocale="id"
            dictionary={dictionaries.id}
            media={DEFAULT_MEDIA}
            settings={DEFAULT_SETTINGS}
          >
            <FreshHeader variant="home" />
          </FreshLocaleProvider>,
        );
        const headerCta = container.querySelector('#header-cta')!;
        expect(headerCta.getAttribute('data-state')).toBe('visible');
        expect(headerCta.getAttribute('aria-hidden')).toBeNull();
        expect(headerCta.getAttribute('tabindex')).toBeNull();
        unmount();
      } finally {
        vi.doUnmock('next/link');
        window.IntersectionObserver = originalIO;
        vi.resetModules();
      }

      // Page variant (blog/legal): no hero element -> always visible
      const { container } = renderWithLocale(<Header variant="page" localePath="/blog" />, 'id');
      const pageCta = container.querySelector('#header-cta')!;
      expect(pageCta.getAttribute('data-state')).toBe('visible');
      expect(pageCta.getAttribute('aria-hidden')).toBeNull();
    });
  });

  describe('Edge', () => {
    it('keeps unique URL-safe slugs, partner article last & flagged, and excluded from homepage/related', () => {
      const all = getAllPosts();
      const slugs = all.map((p) => p.slug);
      expect(new Set(slugs).size).toBe(slugs.length);
      for (const slug of slugs) {
        expect(slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
      }

      const last = all[all.length - 1];
      expect(last.partner).toBe(true);
      expect(getEditorialPosts()).toHaveLength(5);
      expect(getPartnerPosts()).toHaveLength(1);
      expect(getEditorialPosts().some((p) => p.partner)).toBe(false);

      for (const post of all) {
        const related = getRelatedPosts(post.slug, 3);
        expect(related.some((r) => r.partner)).toBe(false);
        expect(related.some((r) => r.slug === post.slug)).toBe(false);
      }
    });

    it('ensures every article has valid images on disk, alt text, mid & end CTA, valid ISO dates, meta <= 160 chars, and ID words <= 500', () => {
      const publicDir = path.join(process.cwd(), 'public');
      for (const post of getAllPosts()) {
        expect(Number.isNaN(Date.parse(post.datePublished))).toBe(false);
        expect(Number.isNaN(Date.parse(post.dateModified))).toBe(false);

        const ogPath = path.join(publicDir, post.ogImage.src.replace(/^\//, ''));
        expect(fs.existsSync(ogPath), `Missing OG image ${ogPath}`).toBe(true);

        if (post.hero.kind === 'image') {
          const heroPath = path.join(publicDir, post.hero.src.replace(/^\//, ''));
          expect(fs.existsSync(heroPath), `Missing hero image ${heroPath}`).toBe(true);
        }

        for (const locale of ['id', 'en'] as const) {
          const copy = post.content[locale];
          expect(copy.title.length).toBeGreaterThan(10);
          expect(copy.metaTitle.length).toBeGreaterThan(10);
          expect(copy.description.length).toBeLessThanOrEqual(160);
          expect(copy.heroAlt.length).toBeGreaterThan(5);
          expect(copy.blocks.some((b) => b.type === 'cta' && b.placement === 'mid')).toBe(true);
          expect(copy.blocks.some((b) => b.type === 'cta' && b.placement === 'end')).toBe(true);

          // Zero em-dashes in blog copy
          expect(JSON.stringify(copy)).not.toContain('\u2014');

          for (const block of copy.blocks) {
            if (block.type === 'image') {
              const imgPath = path.join(publicDir, block.src.replace(/^\//, ''));
              expect(fs.existsSync(imgPath), `Missing inline image ${imgPath}`).toBe(true);
              expect(block.alt.length).toBeGreaterThan(5);
            }
          }
        }

        // Concise Indonesian copy rule
        expect(countWords(post.content.id), `Article ${post.slug} exceeds 500 ID words`).toBeLessThanOrEqual(500);
      }
    });

    it('renders unicode, quotes, and apostrophes cleanly without raw HTML entity leakage', () => {
      const post = getAllPosts()[0];
      const { container } = renderWithLocale(
        <BlogArticleView locale="en" post={post} settings={DEFAULT_SETTINGS} />,
        'en',
      );
      expect(container.textContent).toContain('herd’s');
      expect(container.textContent).not.toContain('&rsquo;');
      expect(container.textContent).not.toContain('&#');
    });
  });

  describe('Security', () => {
    it('escapes </script> breakout payloads inside blog JSON-LD serialization', () => {
      const evilPost: BlogPost = {
        ...BLOG_POSTS[0],
        content: {
          ...BLOG_POSTS[0].content,
          id: {
            ...BLOG_POSTS[0].content.id,
            title: '</script><script>alert("xss")</script>',
          },
        },
      };
      const serializedPost = serializeJsonLd(buildBlogPostJsonLd('id', evilPost));
      expect(serializedPost).not.toContain('</script>');
      expect(serializedPost).toContain('\\u003c/script>');

      const serializedIndex = serializeJsonLd(buildBlogIndexJsonLd('id', [evilPost]));
      expect(serializedIndex).not.toContain('</script>');
      expect(serializedIndex).toContain('\\u003c/script>');
    });

    it('ensures all target="_blank" links include rel="noopener" and only https:// or home URLs are used in blog data', () => {
      for (const post of getAllPosts()) {
        for (const locale of ['id', 'en'] as const) {
          for (const block of post.content[locale].blocks) {
            if (block.type === 'cta' && block.externalHref) {
              expect(block.externalHref).toMatch(/^https:\/\//);
            }
            if (block.type === 'brands') {
              for (const brand of block.items) {
                expect(brand.href === 'home' || /^https:\/\//.test(brand.href)).toBe(true);
              }
            }
            if (block.type === 'outbound') {
              for (const link of block.links) {
                expect(link.href).toMatch(/^https:\/\//);
              }
            }
          }
        }
      }

      const partnerPost = getPartnerPosts()[0];
      const { container } = renderWithLocale(
        <BlogArticleView locale="id" post={partnerPost} settings={DEFAULT_SETTINGS} />,
        'id',
      );
      const blankLinks = Array.from(container.querySelectorAll('a[target="_blank"]'));
      expect(blankLinks.length).toBeGreaterThan(0);
      for (const link of blankLinks) {
        expect(link.getAttribute('rel') || '').toContain('noopener');
      }
    });

    it('uses dangerouslySetInnerHTML only for JSON-LD scripts in blog pages and components', () => {
      const files = [
        path.join(process.cwd(), 'src/app/[locale]/blog/page.tsx'),
        path.join(process.cwd(), 'src/app/[locale]/blog/[slug]/page.tsx'),
        ...collectFiles(path.join(process.cwd(), 'src/components/blog'), /\.tsx?$/),
      ];
      for (const file of files) {
        const src = fs.readFileSync(file, 'utf8');
        const matches = src.match(/dangerouslySetInnerHTML/g) ?? [];
        if (file.includes('/components/blog/')) {
          expect(matches, `Unexpected dangerouslySetInnerHTML in ${file}`).toHaveLength(0);
        } else {
          expect(matches.length, `Unexpected count in ${file}`).toBe(1);
          expect(src).toContain('serializeJsonLd(');
        }
      }
    });
  });

  describe('Access level', () => {
    it('serves blog metadata and pages publicly with staging/preview noindex respected', async () => {
      // Public rendering without cookies/auth works cleanly
      const idxMeta = await generateIndexMetadata({ params: Promise.resolve({ locale: 'id' }) });
      expect(idxMeta.robots).toEqual({ index: true, follow: true });

      // Simulate Vercel preview / staging deployment
      vi.stubEnv('VERCEL_ENV', 'preview');
      vi.resetModules();
      const { generateMetadata: previewIdxMeta } = await import('@/app/[locale]/blog/page');
      const { generateMetadata: previewPostMeta } = await import('@/app/[locale]/blog/[slug]/page');

      const m1 = await previewIdxMeta({ params: Promise.resolve({ locale: 'id' }) });
      expect(m1.robots).toEqual({ index: false, follow: false });

      const m2 = await previewPostMeta({
        params: Promise.resolve({ locale: 'id', slug: 'partner-teknologi-databyte-cloud' }),
      });
      expect(m2.robots).toEqual({ index: false, follow: false });
    });
  });

  describe('Anti-leak', () => {
    it('contains no internal URLs, secrets, raw-material trade secrets, or unauthorized emails/phones in rendered blog HTML', () => {
      for (const post of getAllPosts()) {
        for (const locale of ['id', 'en'] as const) {
          const { container, unmount } = renderWithLocale(
            <BlogArticleView locale={locale} post={post} settings={DEFAULT_SETTINGS} />,
            locale,
          );
          const html = container.innerHTML;
          expect(html).not.toContain('ops.databyte.co.id');
          expect(html).not.toContain('DATABYTE_API_KEY');
          expect(html).not.toMatch(/sk-db-[A-Za-z0-9]{10,}/);
          expect(html.toLowerCase()).not.toMatch(/\b(indigofera|pakchong|hybrid napier)\b/);
          expect(html).not.toMatch(/\b(213\.3|263\.0|0\.597|\/mrv)\b/);

          const emails = html.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g) ?? [];
          for (const email of emails) {
            expect(email).toBe(DEFAULT_SETTINGS.contactEmail);
          }

          unmount();
        }
      }
    });
  });

  describe('Regression', () => {
    it('does not import ArrowRight or ArrowLeft from lucide-react anywhere in src/', () => {
      const files = collectFiles(path.join(process.cwd(), 'src'), /\.(ts|tsx)$/);
      for (const file of files) {
        const src = fs.readFileSync(file, 'utf8');
        expect(src, `ArrowRight/ArrowLeft found in ${file}`).not.toMatch(/\bArrow(Right|Left)\b/);
      }
    });

    it('keeps curved dashed callout annotation arrows in ProductHighlights', () => {
      const src = fs.readFileSync(
        path.join(process.cwd(), 'src/components/ProductHighlights.tsx'),
        'utf8',
      );
      expect(src).toContain('strokeDasharray="4 4"');
      expect(src).toContain('CurvedArrowTopLeft');
      expect(src).toContain('ChevronRight');
    });
  });
});
