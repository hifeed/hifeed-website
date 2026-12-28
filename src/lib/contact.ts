export type InquiryType = 'buy_sample' | 'collaboration';
export type PartnershipCategory =
  | 'feedlot_supply'
  | 'cooperative_distribution'
  | 'carbon_insetting'
  | 'research_investment'
  | 'other';

export interface ContactPayload {
  inquiryType: InquiryType;
  locale: 'en' | 'id';
  name: string;
  whatsapp: string;
  email?: string;
  organization: string; // farmName for buy_sample, organization for collaboration
  location: string;
  herdSize?: string;
  feedType?: string;
  dailyFeed?: string;
  partnershipType?: PartnershipCategory;
  message?: string;
  simulationSummary?: string;
  /** Hidden honeypot anti-spam field; must remain empty for real users. */
  website?: string;
}

export interface ValidationResult {
  ok: boolean;
  honeypot?: boolean;
  errors: Record<string, string>;
  sanitized?: ContactPayload;
}

export const FIELD_LIMITS = {
  maxBodyBytes: 10_240,
  name: 100,
  whatsapp: 25,
  email: 120,
  organization: 120,
  location: 120,
  herdSize: 12,
  feedType: 120,
  dailyFeed: 12,
  message: 1000,
  simulationSummary: 240,
} as const;

const VALID_PARTNERSHIP: readonly PartnershipCategory[] = [
  'feedlot_supply',
  'cooperative_distribution',
  'carbon_insetting',
  'research_investment',
  'other',
];

/** Strip ASCII control characters except newline/tab, collapse excessive whitespace. */
export function cleanText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string' && typeof value !== 'number') return '';
  const str = String(value)
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim();
  return str.slice(0, maxLen);
}

/**
 * Escape Slack mrkdwn special characters (&, <, >) so untrusted user input
 * cannot trigger <!channel>, <!here>, <!everyone>, or spoofed <url|label> links.
 */
export function escapeSlackMrkdwn(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/[^\d]/g, '');
  return digits.length >= 8 && digits.length <= 16;
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

export function sanitizeWhatsappDigits(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  return digits.length >= 8 && digits.length <= 16 ? digits : '6285117626252';
}

export function buildWhatsappMessageUrl(whatsappNumber: string, message: string): string {
  const digits = sanitizeWhatsappDigits(whatsappNumber);
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function validateContactPayload(raw: unknown): ValidationResult {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { ok: false, errors: { _form: 'Invalid request payload' } };
  }
  const obj = raw as Record<string, unknown>;

  // Honeypot check: bots filling the hidden `website` field get silent 200 without hitting Slack.
  const honeypotVal = cleanText(obj.website, 200);
  if (honeypotVal.length > 0) {
    return { ok: true, honeypot: true, errors: {} };
  }

  const rawType = obj.inquiryType === 'collaboration' ? 'collaboration' : 'buy_sample';
  const locale: 'en' | 'id' = obj.locale === 'en' ? 'en' : 'id';

  const name = cleanText(obj.name, FIELD_LIMITS.name);
  const whatsapp = cleanText(obj.whatsapp, FIELD_LIMITS.whatsapp);
  const email = cleanText(obj.email, FIELD_LIMITS.email);
  // Accept legacy `farmName` field cleanly for backward compatibility
  const organization = cleanText(obj.organization ?? obj.farmName, FIELD_LIMITS.organization);
  const location = cleanText(obj.location, FIELD_LIMITS.location);
  const herdSize = cleanText(obj.herdSize, FIELD_LIMITS.herdSize);
  const feedType = cleanText(obj.feedType, FIELD_LIMITS.feedType);
  const dailyFeed = cleanText(obj.dailyFeed, FIELD_LIMITS.dailyFeed);
  const message = cleanText(obj.message, FIELD_LIMITS.message);
  const simulationSummary = cleanText(obj.simulationSummary, FIELD_LIMITS.simulationSummary);
  const partnershipType: PartnershipCategory = VALID_PARTNERSHIP.includes(
    obj.partnershipType as PartnershipCategory,
  )
    ? (obj.partnershipType as PartnershipCategory)
    : 'other';

  const errors: Record<string, string> = {};
  if (name.length < 2) errors.name = locale === 'id' ? 'Nama wajib diisi (min. 2 karakter).' : 'Name is required (min 2 characters).';
  if (!isValidPhone(whatsapp)) {
    errors.whatsapp =
      locale === 'id'
        ? 'Masukkan nomor WhatsApp yang valid (8-16 digit).'
        : 'Enter a valid WhatsApp number (8-16 digits).';
  }
  if (organization.length < 2) {
    errors.organization =
      rawType === 'collaboration'
        ? locale === 'id'
          ? 'Nama perusahaan atau institusi wajib diisi.'
          : 'Company or organization name is required.'
        : locale === 'id'
          ? 'Nama peternakan wajib diisi.'
          : 'Farm name is required.';
  }
  if (location.length < 2) {
    errors.location = locale === 'id' ? 'Lokasi wajib diisi.' : 'Location is required.';
  }
  if (rawType === 'collaboration' && email && !isValidEmail(email)) {
    errors.email = locale === 'id' ? 'Format email tidak valid.' : 'Invalid email address.';
  }
  if (rawType === 'collaboration' && !email) {
    errors.email = locale === 'id' ? 'Email kerja wajib diisi untuk kolaborasi.' : 'Work email is required for partnership inquiries.';
  }
  if (herdSize && (!/^\d+$/.test(herdSize) || Number(herdSize) < 0 || Number(herdSize) > 100000)) {
    errors.herdSize = locale === 'id' ? 'Populasi ternak harus angka positif.' : 'Herd size must be a positive number.';
  }
  if (dailyFeed && (!/^\d+(\.\d+)?$/.test(dailyFeed) || Number(dailyFeed) < 0 || Number(dailyFeed) > 200)) {
    errors.dailyFeed = locale === 'id' ? 'Konsumsi harian harus angka valid.' : 'Daily intake must be a valid number.';
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    errors: {},
    sanitized: {
      inquiryType: rawType,
      locale,
      name,
      whatsapp,
      email: email || undefined,
      organization,
      location,
      herdSize: herdSize || undefined,
      feedType: feedType || undefined,
      dailyFeed: dailyFeed || undefined,
      partnershipType: rawType === 'collaboration' ? partnershipType : undefined,
      message: message || undefined,
      simulationSummary: simulationSummary || undefined,
    },
  };
}

export function buildWhatsappUrl(whatsappNumber: string, data: ContactPayload): string {
  const digits = sanitizeWhatsappDigits(whatsappNumber);
  const lines: string[] = [];

  if (data.locale === 'id') {
    if (data.inquiryType === 'collaboration') {
      lines.push('Halo Tim HiFeed,', '');
      lines.push('Saya ingin berdiskusi mengenai kolaborasi / kemitraan.');
      lines.push(`Nama: ${data.name}`);
      lines.push(`Perusahaan/Institusi: ${data.organization}`);
      if (data.email) lines.push(`Email: ${data.email}`);
      lines.push(`Lokasi: ${data.location}`);
      if (data.partnershipType) lines.push(`Bidang Kolaborasi: ${data.partnershipType}`);
      if (data.message) lines.push(`Catatan: ${data.message}`);
    } else {
      lines.push('Halo Tim HiFeed,', '');
      lines.push('Saya ingin konsultasi & pesan sample pelet pakan sapi HiFeed.');
      lines.push(`Nama: ${data.name}`);
      lines.push(`Peternakan: ${data.organization}`);
      lines.push(`Lokasi: ${data.location}`);
      if (data.herdSize) lines.push(`Populasi Ternak: ${data.herdSize} ekor`);
      if (data.feedType) lines.push(`Pakan Saat Ini: ${data.feedType}`);
      if (data.dailyFeed) lines.push(`Konsumsi/Sapi/Hari: ${data.dailyFeed} kg`);
      if (data.simulationSummary) lines.push(`Ringkasan Simulasi: ${data.simulationSummary}`);
    }
  } else {
    if (data.inquiryType === 'collaboration') {
      lines.push('Hello HiFeed Team,', '');
      lines.push('I would like to explore a partnership or collaboration with HiFeed.');
      lines.push(`Name: ${data.name}`);
      lines.push(`Organization: ${data.organization}`);
      if (data.email) lines.push(`Work Email: ${data.email}`);
      lines.push(`Location: ${data.location}`);
      if (data.partnershipType) lines.push(`Collaboration Focus: ${data.partnershipType}`);
      if (data.message) lines.push(`Notes: ${data.message}`);
    } else {
      lines.push('Hello HiFeed Team,', '');
      lines.push('I would like a free consultation and sample quote for HiFeed Complete Feed Pellets.');
      lines.push(`Name: ${data.name}`);
      lines.push(`Farm Name: ${data.organization}`);
      lines.push(`Location: ${data.location}`);
      if (data.herdSize) lines.push(`Herd Size: ${data.herdSize} cattle`);
      if (data.feedType) lines.push(`Current Feed: ${data.feedType}`);
      if (data.dailyFeed) lines.push(`Daily Intake/Cow: ${data.dailyFeed} kg`);
      if (data.simulationSummary) lines.push(`Simulator Estimate: ${data.simulationSummary}`);
    }
  }

  return `https://wa.me/${digits}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function isSafeAffiliateUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

const RATE_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_MAX_REQUESTS = 5;
const rateBuckets = new Map<string, number[]>();

export function resetContactRateLimiter(): void {
  rateBuckets.clear();
}

export function checkContactRateLimit(ip: string, now = Date.now()): boolean {
  const existing = rateBuckets.get(ip) ?? [];
  const recent = existing.filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX_REQUESTS) {
    rateBuckets.set(ip, recent);
    return true;
  }
  recent.push(now);
  rateBuckets.set(ip, recent);
  if (rateBuckets.size > 2000) {
    for (const [key, stamps] of rateBuckets) {
      if (stamps.every((ts) => now - ts >= RATE_WINDOW_MS)) rateBuckets.delete(key);
    }
  }
  return false;
}
