import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { dictionaries } from '@/i18n/dictionaries';
import { DEFAULT_MEDIA } from '@/sanity/content';
import { DEFAULT_SETTINGS } from '@/sanity/siteDefaults';
import { buildHomeJsonLd, LOCALIZED_KEYWORDS, serializeJsonLd } from '@/lib/seo';
import { buildWhatsappUrl, isSafeAffiliateUrl } from '@/lib/contact';
import { sanitizeAnalyticsParams } from '@/lib/analytics';
import sitemap from '@/app/sitemap';

function collectStrings(node: unknown, acc: string[] = []): string[] {
  if (typeof node === 'string') acc.push(node);
  else if (Array.isArray(node)) node.forEach((n) => collectStrings(n, acc));
  else if (node && typeof node === 'object') Object.values(node).forEach((v) => collectStrings(v, acc));
  return acc;
}

describe('SEO, Security, Trade-Secret & Anti-Bocor Guards', () => {
  describe('JSON-LD & Sitemap (Positive)', () => {
    it('builds valid 5-node @graph with 3-product ItemList for EN and ID without fake review/rating schema', () => {
      for (const locale of ['en', 'id'] as const) {
        const graph = buildHomeJsonLd(locale, dictionaries[locale], DEFAULT_MEDIA, DEFAULT_SETTINGS);
        const nodes = graph['@graph'] as Array<Record<string, unknown>>;
        const types = nodes.map((n) => n['@type']);
        expect(types).toEqual(['Organization', 'WebSite', 'ItemList', 'FAQPage', 'BreadcrumbList']);
        const itemList = nodes[2]['itemListElement'] as Array<Record<string, unknown>>;
        expect(itemList).toHaveLength(3);
        expect(JSON.stringify(graph)).not.toContain('AggregateRating');
        expect(JSON.stringify(graph)).not.toContain('SearchAction');
        expect(LOCALIZED_KEYWORDS[locale].length).toBeGreaterThanOrEqual(10);
      }
    });

    it('escapes < in JSON-LD serialization to block script-tag breakout XSS', () => {
      const serialized = serializeJsonLd({
        name: '</script><script>alert(1)</script>',
      });
      expect(serialized).not.toContain('</script>');
      expect(serialized).toContain('\\u003c/script>');
    });

    it('generates bilingual sitemap covering home, privacy, and terms without /mrv', () => {
      const entries = sitemap();
      const urls = entries.map((e) => e.url);
      expect(urls).toContain('https://hifeed.co/en');
      expect(urls).toContain('https://hifeed.co/id');
      expect(urls).toContain('https://hifeed.co/en/privacy');
      expect(urls).toContain('https://hifeed.co/id/privacy');
      expect(urls).toContain('https://hifeed.co/en/terms');
      expect(urls).toContain('https://hifeed.co/id/terms');
      expect(urls.some((u) => u.includes('/mrv'))).toBe(false);
      for (const entry of entries) {
        expect(entry.alternates?.languages?.['x-default']).toMatch(/^https:\/\/hifeed\.co\/en/);
      }
    });
  });

  describe('Security, Trade-Secret, & Anti-Bocor', () => {
    it('allows only https:// affiliate redirect URLs and blocks javascript:/http:/data:', () => {
      expect(isSafeAffiliateUrl('https://docs.google.com/forms/d/e/test')).toBe(true);
      expect(isSafeAffiliateUrl('javascript:alert(1)')).toBe(false);
      expect(isSafeAffiliateUrl('http://insecure.example.com')).toBe(false);
      expect(isSafeAffiliateUrl('data:text/html,<script>alert(1)</script>')).toBe(false);
      expect(isSafeAffiliateUrl('not a url')).toBe(false);
    });

    it('sanitizes WhatsApp URLs to wa.me digits only and localizes EN vs ID messages', () => {
      const urlId = buildWhatsappUrl('+62 851-1762-6252', {
        inquiryType: 'buy_sample',
        locale: 'id',
        name: 'Budi',
        whatsapp: '08123456789',
        organization: 'Kandang Jaya',
        location: 'Bandung',
      });
      expect(urlId.startsWith('https://wa.me/6285117626252?text=')).toBe(true);
      expect(decodeURIComponent(urlId)).toContain('Halo Tim HiFeed');

      const urlEn = buildWhatsappUrl('javascript:evil', {
        inquiryType: 'collaboration',
        locale: 'en',
        name: 'Alex',
        whatsapp: '+6591234567',
        email: 'alex@corp.sg',
        organization: 'AgriCorp',
        location: 'Singapore',
        partnershipType: 'carbon_insetting',
      });
      expect(urlEn.startsWith('https://wa.me/6285117626252?text=')).toBe(true);
      expect(decodeURIComponent(urlEn)).toContain('Hello HiFeed Team');
    });

    it('strips all PII fields from analytics parameters', () => {
      const safe = sanitizeAnalyticsParams({
        locale: 'id',
        lead_type: 'buy_sample',
        herd_bucket: '21-100',
        name: 'Rahasia PII',
        whatsapp: '081234567890',
        email: 'secret@farm.id',
        message: 'private note',
      });
      expect(safe).toEqual({
        locale: 'id',
        lead_type: 'buy_sample',
        herd_bucket: '21-100',
      });
    });

    it('contains zero leaked API keys, MRV dummy data, or trade-secret raw ingredient names anywhere in src/ or public/', () => {
      const root = process.cwd();
      expect(fs.existsSync(path.join(root, 'src/app/mrv'))).toBe(false);
      expect(fs.existsSync(path.join(root, 'src/lib/mrv'))).toBe(false);
      expect(fs.existsSync(path.join(root, 'src/components/mrv'))).toBe(false);

      const scanDir = (dir: string): string[] => {
        if (!fs.existsSync(dir)) return [];
        const out: string[] = [];
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
          const full = path.join(dir, entry.name);
          if (entry.isDirectory()) out.push(...scanDir(full));
          else if (/\.(ts|tsx|js|mjs|json|css)$/.test(entry.name)) out.push(full);
        }
        return out;
      };
      const files = [...scanDir(path.join(root, 'src')), ...scanDir(path.join(root, 'public'))];
      for (const file of files) {
        const content = fs.readFileSync(file, 'utf8');
        expect(content, `Secret leak found in ${file}`).not.toMatch(/sk-db-[A-Za-z0-9]{10,}/);
        expect(content, `DATABYTE_API_KEY referenced in ${file}`).not.toContain('DATABYTE_API_KEY');
        expect(content.toLowerCase(), `Trade-secret raw material exposed in ${file}`).not.toMatch(
          /\b(indigofera|pakchong|hybrid napier)\b/,
        );
        expect(content, `MRV dummy reference left in ${file}`).not.toMatch(/\b(213\.3|263\.0|0\.597|\/mrv)\b/);
      }
    });

    it('contains zero em-dashes in EN and ID visible copy dictionaries', () => {
      for (const locale of ['en', 'id'] as const) {
        const allStrings = collectStrings(dictionaries[locale]);
        for (const str of allStrings) {
          expect(str, `Em-dash found in ${locale}: ${str}`).not.toContain('\u2014');
        }
      }
    });
  });
});
