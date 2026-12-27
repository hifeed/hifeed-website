'use client';

import React, { useEffect, useState } from 'react';
import { CheckCircle2, Mail, MessageCircle, Package, Handshake, X } from 'lucide-react';
import { useLocale, useSiteSettings, useTranslations } from '../i18n/LocaleProvider';
import {
  buildWhatsappUrl,
  type InquiryType,
  type PartnershipCategory,
  validateContactPayload,
} from '@/lib/contact';
import { getHerdBucket } from '@/lib/calculator';
import { trackEvent } from '@/lib/analytics';
import type { SimulatorTransferDetail } from './Simulator';

interface FormState {
  name: string;
  whatsapp: string;
  email: string;
  organization: string;
  location: string;
  herdSize: string;
  feedType: string;
  dailyFeed: string;
  partnershipType: PartnershipCategory;
  message: string;
  website: string; // hidden honeypot
}

const INITIAL_FORM: FormState = {
  name: '',
  whatsapp: '',
  email: '',
  organization: '',
  location: '',
  herdSize: '',
  feedType: '',
  dailyFeed: '',
  partnershipType: 'feedlot_supply',
  message: '',
  website: '',
};

const Consultation: React.FC = () => {
  const t = useTranslations('consultation');
  const { locale } = useLocale();
  const settings = useSiteSettings();

  const [track, setTrack] = useState<InquiryType>('buy_sample');
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [simulationSummary, setSimulationSummary] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedWaUrl, setSubmittedWaUrl] = useState<string | null>(null);

  // Safely read optional draft cache from browser localStorage (never fails on corrupt JSON)
  useEffect(() => {
    try {
      const cached = localStorage.getItem('hifeed_form_data_v2');
      if (!cached) return;
      const parsed = JSON.parse(cached) as Partial<FormState>;
      if (parsed && typeof parsed === 'object') {
        setForm((prev) => ({
          ...prev,
          name: typeof parsed.name === 'string' ? parsed.name : prev.name,
          whatsapp: typeof parsed.whatsapp === 'string' ? parsed.whatsapp : prev.whatsapp,
          organization: typeof parsed.organization === 'string' ? parsed.organization : prev.organization,
          location: typeof parsed.location === 'string' ? parsed.location : prev.location,
        }));
      }
    } catch {
      // Ignore corrupt cache safely
    }
  }, []);

  // Receive simulator transfer cleanly
  useEffect(() => {
    const handler = (event: Event) => {
      const custom = event as CustomEvent<SimulatorTransferDetail>;
      if (!custom.detail) return;
      setTrack('buy_sample');
      setForm((prev) => ({ ...prev, herdSize: String(custom.detail.herdSize) }));
      setSimulationSummary(custom.detail.summary);
      setSubmittedWaUrl(null);
    };
    window.addEventListener('hifeed:simulator-transfer', handler);
    return () => window.removeEventListener('hifeed:simulator-transfer', handler);
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validateContactPayload({
      ...form,
      inquiryType: track,
      locale,
      simulationSummary: simulationSummary || undefined,
    });

    if (!validation.ok) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    const payload = validation.sanitized;
    const waUrl = payload ? buildWhatsappUrl(settings.whatsappNumber, payload) : null;

    // Best-effort Slack/CRM capture via hardened API; never blocks the user's WhatsApp handoff.
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          inquiryType: track,
          locale,
          simulationSummary: simulationSummary || undefined,
        }),
      });
    } catch {
      // Graceful fallback: user still receives WhatsApp + email confirmation card
    }

    try {
      localStorage.setItem(
        'hifeed_form_data_v2',
        JSON.stringify({
          name: form.name,
          whatsapp: form.whatsapp,
          organization: form.organization,
          location: form.location,
        }),
      );
    } catch {
      // Ignore storage quota errors
    }

    const herdNum = Number(form.herdSize);
    trackEvent('generate_lead', {
      locale,
      lead_type: track,
      herd_bucket: form.herdSize && Number.isFinite(herdNum) ? getHerdBucket(herdNum) : 'unspecified',
    });

    setSubmitting(false);
    setSubmittedWaUrl(waUrl);

    if (waUrl && typeof window !== 'undefined') {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const inputBase =
    'mt-1.5 block w-full rounded-xl border bg-white px-4 py-3 text-sm text-hifeed-ink placeholder:text-hifeed-muted/60 focus:border-hifeed-cta focus:outline-none focus:ring-2 focus:ring-hifeed-cta/25';

  return (
    <section id="consultation" aria-labelledby="consultation-heading" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2
            id="consultation-heading"
            className="font-display text-3xl font-bold tracking-tight text-hifeed-ink sm:text-4xl lg:text-5xl"
          >
            {t('title') as string}
          </h2>
          <p className="mx-auto mt-3 max-w-[58ch] text-base leading-relaxed text-hifeed-muted">
            {t('subtitle') as string}
          </p>
        </div>

        <div className="mt-10 rounded-2xl border border-hifeed-border bg-hifeed-canvas p-6 shadow-mineral-lg sm:p-8 lg:p-10">
          {/* Dual-Track Selector */}
          <div
            role="tablist"
            aria-label={locale === 'id' ? 'Pilih jalur konsultasi' : 'Select inquiry track'}
            className="grid grid-cols-1 gap-2 rounded-2xl bg-white p-1.5 border border-hifeed-border sm:grid-cols-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={track === 'buy_sample'}
              onClick={() => {
                setTrack('buy_sample');
                setErrors({});
                setSubmittedWaUrl(null);
              }}
              className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                track === 'buy_sample'
                  ? 'bg-hifeed-cta text-white shadow-sm'
                  : 'text-hifeed-muted hover:text-hifeed-ink'
              }`}
            >
              <Package className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              <span>{t('tabBuy') as string}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={track === 'collaboration'}
              onClick={() => {
                setTrack('collaboration');
                setErrors({});
                setSubmittedWaUrl(null);
              }}
              className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                track === 'collaboration'
                  ? 'bg-hifeed-cta text-white shadow-sm'
                  : 'text-hifeed-muted hover:text-hifeed-ink'
              }`}
            >
              <Handshake className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              <span>{t('tabCollab') as string}</span>
            </button>
          </div>

          {simulationSummary && track === 'buy_sample' && (
            <div className="mt-5 flex items-center justify-between gap-3 rounded-xl border border-hifeed-cta/30 bg-hifeed-mint-soft/70 px-4 py-3 text-xs font-medium text-hifeed-pine">
              <div>
                <span className="font-bold">{t('simulationAttachedLabel') as string}: </span>
                <span className="font-mono">{simulationSummary}</span>
              </div>
              <button
                type="button"
                onClick={() => setSimulationSummary('')}
                aria-label="Remove simulation estimate"
                className="rounded-lg p-1 text-hifeed-pine hover:bg-white/60"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          {submittedWaUrl ? (
            <div
              role="status"
              className="mt-6 rounded-2xl border border-hifeed-cta/30 bg-white p-6 text-center sm:p-8"
            >
              <CheckCircle2 className="mx-auto h-10 w-10 text-hifeed-cta" strokeWidth={1.75} aria-hidden="true" />
              <h3 className="mt-3 font-display text-xl font-bold text-hifeed-ink">
                {t('successTitle') as string}
              </h3>
              <p className="mx-auto mt-2 max-w-[50ch] text-sm leading-relaxed text-hifeed-muted">
                {t('successDesc') as string}
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={submittedWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-hifeed-cta px-6 py-3 text-sm font-semibold text-white transition hover:bg-hifeed-cta-hover"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  <span>{t('openWhatsappAgain') as string}</span>
                </a>
                <a
                  href={`mailto:${settings.contactEmail}`}
                  className="inline-flex items-center gap-2 rounded-full border border-hifeed-cta px-5 py-3 text-sm font-semibold text-hifeed-cta transition hover:bg-hifeed-mint-soft"
                >
                  <Mail className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  <span>{t('emailFallback') as string}</span>
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              {/* Hidden honeypot field for bot deterrence */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={handleChange}
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-semibold text-hifeed-ink">
                    {t('name') as string} <span className="text-hifeed-cta">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'err-name' : undefined}
                    className={`${inputBase} ${errors.name ? 'border-red-600' : 'border-hifeed-border'}`}
                  />
                  {errors.name && (
                    <p id="err-name" className="mt-1.5 text-xs font-medium text-red-700">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-whatsapp" className="block text-sm font-semibold text-hifeed-ink">
                    {t('whatsapp') as string} <span className="text-hifeed-cta">*</span>
                  </label>
                  <input
                    id="contact-whatsapp"
                    name="whatsapp"
                    type="tel"
                    required
                    value={form.whatsapp}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.whatsapp)}
                    aria-describedby={errors.whatsapp ? 'err-whatsapp' : undefined}
                    placeholder="0812xxxxxxxx"
                    className={`${inputBase} ${errors.whatsapp ? 'border-red-600' : 'border-hifeed-border'}`}
                  />
                  {errors.whatsapp && (
                    <p id="err-whatsapp" className="mt-1.5 text-xs font-medium text-red-700">
                      {errors.whatsapp}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-org" className="block text-sm font-semibold text-hifeed-ink">
                    {(track === 'collaboration' ? t('organization') : t('farmName')) as string}{' '}
                    <span className="text-hifeed-cta">*</span>
                  </label>
                  <input
                    id="contact-org"
                    name="organization"
                    type="text"
                    required
                    value={form.organization}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.organization)}
                    aria-describedby={errors.organization ? 'err-org' : undefined}
                    className={`${inputBase} ${errors.organization ? 'border-red-600' : 'border-hifeed-border'}`}
                  />
                  {errors.organization && (
                    <p id="err-org" className="mt-1.5 text-xs font-medium text-red-700">
                      {errors.organization}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-location" className="block text-sm font-semibold text-hifeed-ink">
                    {t('location') as string} <span className="text-hifeed-cta">*</span>
                  </label>
                  <input
                    id="contact-location"
                    name="location"
                    type="text"
                    required
                    value={form.location}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.location)}
                    aria-describedby={errors.location ? 'err-location' : undefined}
                    className={`${inputBase} ${errors.location ? 'border-red-600' : 'border-hifeed-border'}`}
                  />
                  {errors.location && (
                    <p id="err-location" className="mt-1.5 text-xs font-medium text-red-700">
                      {errors.location}
                    </p>
                  )}
                </div>
              </div>

              {track === 'buy_sample' ? (
                <div className="grid grid-cols-1 items-end gap-5 sm:grid-cols-3">
                  <div>
                    <label htmlFor="contact-herd" className="block text-sm font-semibold text-hifeed-ink">
                      {t('herdSize') as string}
                    </label>
                    <input
                      id="contact-herd"
                      name="herdSize"
                      type="number"
                      min={1}
                      max={100000}
                      value={form.herdSize}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.herdSize)}
                      className={`${inputBase} ${errors.herdSize ? 'border-red-600' : 'border-hifeed-border'}`}
                    />
                    {errors.herdSize && (
                      <p className="mt-1.5 text-xs font-medium text-red-700">{errors.herdSize}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="contact-feed" className="block text-sm font-semibold text-hifeed-ink">
                      {t('feedType') as string}
                    </label>
                    <input
                      id="contact-feed"
                      name="feedType"
                      type="text"
                      value={form.feedType}
                      onChange={handleChange}
                      className={`${inputBase} border-hifeed-border`}
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-daily" className="block text-sm font-semibold text-hifeed-ink">
                      {t('dailyFeed') as string}
                    </label>
                    <input
                      id="contact-daily"
                      name="dailyFeed"
                      type="number"
                      min={0}
                      max={200}
                      step="0.5"
                      value={form.dailyFeed}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.dailyFeed)}
                      className={`${inputBase} ${errors.dailyFeed ? 'border-red-600' : 'border-hifeed-border'}`}
                    />
                    {errors.dailyFeed && (
                      <p className="mt-1.5 text-xs font-medium text-red-700">{errors.dailyFeed}</p>
                    )}
                  </div>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-email" className="block text-sm font-semibold text-hifeed-ink">
                        {t('email') as string} <span className="text-hifeed-cta">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'err-email' : undefined}
                        className={`${inputBase} ${errors.email ? 'border-red-600' : 'border-hifeed-border'}`}
                      />
                      {errors.email && (
                        <p id="err-email" className="mt-1.5 text-xs font-medium text-red-700">
                          {errors.email}
                        </p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="contact-ptype" className="block text-sm font-semibold text-hifeed-ink">
                        {t('partnershipType') as string}
                      </label>
                      <select
                        id="contact-ptype"
                        name="partnershipType"
                        value={form.partnershipType}
                        onChange={handleChange}
                        className={`${inputBase} border-hifeed-border`}
                      >
                        <option value="feedlot_supply">{t('partnershipFeedlot') as string}</option>
                        <option value="cooperative_distribution">{t('partnershipCoop') as string}</option>
                        <option value="carbon_insetting">{t('partnershipCarbon') as string}</option>
                        <option value="research_investment">{t('partnershipInvest') as string}</option>
                        <option value="other">{t('partnershipOther') as string}</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="contact-message" className="block text-sm font-semibold text-hifeed-ink">
                      {t('message') as string}
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={3}
                      value={form.message}
                      onChange={handleChange}
                      className={`${inputBase} border-hifeed-border`}
                    />
                  </div>
                </>
              )}

              {Object.keys(errors).length > 0 && (
                <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-800">
                  {t('requiredAlert') as string}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-hifeed-cta px-6 py-4 text-sm font-semibold text-white shadow-mineral transition hover:bg-hifeed-cta-hover active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                <span>
                  {submitting
                    ? '...'
                    : ((track === 'collaboration' ? t('submitCollab') : t('submit')) as string)}
                </span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Consultation;
