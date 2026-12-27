import { describe, expect, it } from 'vitest';
import { NextRequest } from 'next/server';
import { detectLocale, middleware } from '@/middleware';

function req(path: string, headers: Record<string, string> = {}, cookie?: string) {
  const h = new Headers(headers);
  if (cookie) h.set('cookie', cookie);
  return new NextRequest(`https://hifeed.co${path}`, { headers: h });
}

describe('Geo-IP & Locale Middleware (Access Level & Routing)', () => {
  it('redirects Indonesian IP visitors on / to /id with 307 and Vary header', () => {
    const res = middleware(req('/', { 'x-vercel-ip-country': 'ID' }));
    expect(res.status).toBe(307);
    expect(res.headers.get('location')).toBe('https://hifeed.co/id');
    expect(res.headers.get('vary')).toBe('Accept-Language, Cookie');
  });

  it('redirects non-Indonesian IP visitors on / to /en with 307', () => {
    const res = middleware(req('/', { 'x-vercel-ip-country': 'US' }));
    expect(res.status).toBe(307);
    expect(res.headers.get('location')).toBe('https://hifeed.co/en');
  });

  it('respects explicit user locale cookie over Geo-IP header', () => {
    const enInId = middleware(req('/', { 'x-vercel-ip-country': 'ID' }, 'locale=en'));
    expect(enInId.headers.get('location')).toBe('https://hifeed.co/en');

    const idInSg = middleware(req('/', { 'x-vercel-ip-country': 'SG' }, 'locale=id'));
    expect(idInSg.headers.get('location')).toBe('https://hifeed.co/id');
  });

  it('uses Accept-Language id fallback when IP header is absent', () => {
    expect(detectLocale(req('/', { 'accept-language': 'id-ID,id;q=0.9,en;q=0.8' }))).toBe('id');
    expect(detectLocale(req('/', { 'accept-language': 'en-US,en;q=0.9' }))).toBe('en');
  });

  it('ignores invalid locale cookie values safely', () => {
    expect(detectLocale(req('/', { 'x-vercel-ip-country': 'US' }, 'locale=../../etc/passwd'))).toBe('en');
  });

  it('passes through already localized /id and /en routes without redirect loop', () => {
    const resId = middleware(req('/id', { 'x-vercel-ip-country': 'US' }));
    expect(resId.status).toBe(200);
    expect(resId.headers.get('location')).toBeNull();

    const resEn = middleware(req('/en', { 'x-vercel-ip-country': 'ID' }));
    expect(resEn.status).toBe(200);
    expect(resEn.headers.get('location')).toBeNull();
  });
});
