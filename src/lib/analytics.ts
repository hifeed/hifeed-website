export type AnalyticsEventName =
  | 'cta_click'
  | 'calculator_used'
  | 'generate_lead'
  | 'mrv_report_open'
  | 'pellet_layer_explore'
  | 'language_switch';

/**
 * Explicitly allowlisted non-PII analytics attributes.
 * Personal data (name, phone, email, address, free-text message) is NEVER forwarded to GA4/GTM.
 */
export interface SafeAnalyticsParams {
  locale?: 'en' | 'id';
  location?: string;
  track?: 'buy_sample' | 'collaboration' | 'mrv';
  lead_type?: 'buy_sample' | 'collaboration';
  herd_bucket?: '1-20' | '21-100' | '101-500' | '500+' | 'unspecified';
  layer_id?: string;
  target_locale?: 'en' | 'id';
}

const ALLOWED_KEYS = new Set<keyof SafeAnalyticsParams>([
  'locale',
  'location',
  'track',
  'lead_type',
  'herd_bucket',
  'layer_id',
  'target_locale',
]);

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Record<string, unknown>[];
  }
}

export function sanitizeAnalyticsParams(params?: Record<string, unknown>): SafeAnalyticsParams {
  if (!params || typeof params !== 'object') return {};
  const clean: Record<string, string> = {};
  for (const [k, v] of Object.entries(params)) {
    if (!ALLOWED_KEYS.has(k as keyof SafeAnalyticsParams)) continue;
    if (typeof v === 'string' && v.length > 0 && v.length <= 64) {
      clean[k] = v;
    }
  }
  return clean as SafeAnalyticsParams;
}

export function trackEvent(name: AnalyticsEventName, params?: SafeAnalyticsParams): void {
  if (typeof window === 'undefined') return;
  const safe = sanitizeAnalyticsParams(params as Record<string, unknown>);
  try {
    if (typeof window.gtag === 'function') {
      window.gtag('event', name, safe);
    } else if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({ event: name, ...safe });
    }
  } catch {
    // Ignore analytics transport failures; never interrupt user flows.
  }
}
