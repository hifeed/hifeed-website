import { NextResponse, type NextRequest } from 'next/server';
import { defaultLocale, isLocale, LOCALE_COOKIE } from './i18n/config';
import type { Locale } from './i18n/dictionaries';

// Detection order: explicit user choice (cookie) -> Vercel IP country -> Accept-Language -> default (en).
// No bot cloaking: crawlers get deterministic routing and discover both /en and /id via hreflang & sitemap.xml.
export function detectLocale(request: NextRequest): Locale {
  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  if (isLocale(saved)) return saved;

  const country = (request.headers.get('x-vercel-ip-country') || '').toUpperCase();
  if (country === 'ID') return 'id';

  const acceptLanguage = request.headers.get('accept-language') || '';
  if (/^id\b|[,\s]id\b/i.test(acceptLanguage)) return 'id';

  return defaultLocale;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const firstSegment = pathname.split('/')[1];
  if (isLocale(firstSegment)) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/${detectLocale(request)}${pathname === '/' ? '' : pathname}`;
  const response = NextResponse.redirect(url, 307);
  response.headers.set('Vary', 'Accept-Language, Cookie');
  return response;
}

export const config = {
  matcher: ['/((?!api|_next|_vercel|mrv|studio|affiliate|.*\\..*).*)'],
};
