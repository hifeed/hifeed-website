'use client';

import React, { useEffect, useState } from 'react';
import { CheckCircle2, MessageCircle, Send } from 'lucide-react';
import { useLocale, useSiteSettings, useTranslations } from '../i18n/LocaleProvider';
import {
  buildWhatsappUrl,
  sanitizeWhatsappDigits,
  validateContactPayload,
  type InquiryType,
  type PartnershipCategory,
} from '../lib/contact';
import { trackEvent } from '../lib/analytics';

const PRODUCT_OPTIONS = [
  'Complete Feed Pellet (KOPT 1-1)',
  'Green Concentrate Pellet (Pellet GC)',
  'Fermented Silage (Silase)',
] as const;

const Consultation: React.FC = () => {
  const t = useTranslations('consultation');
  const { locale } = useLocale();
  const { whatsappNumber } = useSiteSettings();

  const [track, setTrack] = useState<InquiryType>('buy_sample');
  const [name, setName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [location, setLocation] = useState('');
  const [feedType, setFeedType] = useState<string>(PRODUCT_OPTIONS[0]);
  const [herdSize, setHerdSize] = useState('');
  const [dailyFeed, setDailyFeed] = useState('');
  const [partnershipType, setPartnershipType] = useState<PartnershipCategory>('feedlot_supply');
  const [message, setMessage] = useState('');
  const [simulationSummary, setSimulationSummary] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedWaUrl, setSubmittedWaUrl] = useState<string | null>(null);

  useEffect(() => {
    const onSelectProduct = (e: Event) => {
      const detail = (e as CustomEvent<{ productName?: string }>).detail;
      if (detail?.productName) {
        setTrack('buy_sample');
        setFeedType(detail.productName);
        setSubmittedWaUrl(null);
      }
    };
    const onApplySimulation = (e: Event) => {
      const detail = (e as CustomEvent<{ herdSize?: string; summary?: string }>).detail;
      if (detail) {
        setTrack('buy_sample');
        if (detail.herdSize) setHerdSize(detail.herdSize);
        if (detail.summary) setSimulationSummary(detail.summary);
        setSubmittedWaUrl(null);
      }
    };
    window.addEventListener('hifeed:select-product', onSelectProduct);
    window.addEventListener('hifeed:apply-simulation', onApplySimulation);
    return () => {
      window.removeEventListener('hifeed:select-product', onSelectProduct);
      window.removeEventListener('hifeed:apply-simulation', onApplySimulation);
    };
  }, []);

  const directWaHref = `https://wa.me/${sanitizeWhatsappDigits(whatsappNumber)}?text=${encodeURIComponent(
    locale === 'id'
      ? `Halo Tim HiFeed, saya ingin tanya info & sample produk ${feedType}.`
      : `Hello HiFeed Team, I would like product info and a sample quote for ${feedType}.`,
  )}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    const payload = {
      inquiryType: track,
      locale,
      name,
      whatsapp,
      email: track === 'collaboration' ? email : undefined,
      organization,
      location,
      feedType: track === 'buy_sample' ? feedType : undefined,
      herdSize: track === 'buy_sample' ? herdSize : undefined,
      dailyFeed: track === 'buy_sample' ? dailyFeed : undefined,
      partnershipType: track === 'collaboration' ? partnershipType : undefined,
      message,
      simulationSummary: track === 'buy_sample' ? simulationSummary : undefined,
      website,
    };

    const validation = validateContactPayload(payload);
    if (!validation.ok) {
      setErrors(validation.errors);
      setFormError(t('requiredAlert') as string);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const body = (await res.json().catch(() => null)) as {
          fields?: Record<string, string>;
          errors?: Record<string, string>;
          error?: string;
          message?: string;
        } | null;
        const fieldErrors = body?.fields ?? body?.errors;
        if (fieldErrors) setErrors(fieldErrors);
        setFormError(body?.error || body?.message || (t('genericError') as string));
        return;
      }

      const waUrl = validation.sanitized
        ? buildWhatsappUrl(whatsappNumber, validation.sanitized)
        : directWaHref;

      trackEvent('generate_lead', { locale, lead_type: track });
      setSubmittedWaUrl(waUrl);
    } catch {
      setFormError(t('genericError') as string);
    } finally {
      setSubmitting(false);
    }
  };

  const resetAll = () => {
    setSubmittedWaUrl(null);
    setName('');
    setWhatsapp('');
    setEmail('');
    setOrganization('');
    setLocation('');
    setHerdSize('');
    setDailyFeed('');
    setMessage('');
    setSimulationSummary('');
    setErrors({});
    setFormError('');
  };

  const inputClass = (hasErr: boolean) =>
    `mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-base text-hifeed-ink placeholder:text-hifeed-muted/70 focus:outline-none focus:ring-2 sm:text-sm ${
      hasErr
        ? 'border-red-600 focus:border-red-600 focus:ring-red-200'
        : 'border-hifeed-border focus:border-hifeed-cta focus:ring-hifeed-cta/20'
    }`;

  return (
    <section
      id="consultation"
      aria-labelledby="consultation-heading"
      className="bg-hifeed-canvas py-16 sm:py-20"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2
            id="consultation-heading"
            className="font-display text-3xl font-bold tracking-[-0.025em] text-hifeed-ink sm:text-4xl lg:text-5xl"
          >
            {t('title') as string}
          </h2>
          <p className="mx-auto mt-2.5 max-w-xl text-base text-hifeed-muted sm:text-lg">
            {t('subtitle') as string}
          </p>
        </div>

        {/* Track Switcher */}
        <div
          role="tablist"
          aria-label="Inquiry track"
          className="mx-auto mt-8 grid max-w-md grid-cols-2 rounded-full border border-hifeed-border bg-white p-1"
        >
          {(['buy_sample', 'collaboration'] as const).map((tab) => {
            const active = track === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setTrack(tab);
                  setErrors({});
                  setFormError('');
                  setSubmittedWaUrl(null);
                }}
                className={`min-h-[44px] whitespace-nowrap rounded-full px-3 py-2.5 text-xs font-semibold transition-colors sm:px-4 sm:text-sm ${
                  active
                    ? 'bg-hifeed-forest text-white'
                    : 'text-hifeed-muted hover:text-hifeed-ink'
                }`}
              >
                {tab === 'buy_sample' ? (t('tabBuy') as string) : (t('tabCollaborate') as string)}
              </button>
            );
          })}
        </div>

        <div className="mt-6 rounded-2xl border border-hifeed-border bg-white p-6 shadow-mineral sm:p-8">
          {submittedWaUrl ? (
            <div className="py-6 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-hifeed-cta" strokeWidth={1.8} />
              <h3 className="mt-4 font-display text-2xl font-bold text-hifeed-ink">
                {t('successTitle') as string}
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-hifeed-muted">
                {t('successDesc') as string}
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={submittedWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-hifeed-cta px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-hifeed-forest"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={2} />
                  <span>{t('openWhatsapp') as string}</span>
                </a>
                <button
                  type="button"
                  onClick={resetAll}
                  className="rounded-full border border-hifeed-border px-6 py-3 text-sm font-semibold text-hifeed-ink hover:bg-hifeed-canvas"
                >
                  {t('resetForm') as string}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Honeypot anti-spam field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              {simulationSummary && track === 'buy_sample' && (
                <div className="rounded-xl border border-hifeed-cta/25 bg-hifeed-canvas px-4 py-3 text-xs font-medium text-hifeed-forest">
                  {simulationSummary}
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-hifeed-ink">
                    {t('name') as string} *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={inputClass(Boolean(errors.name))}
                  />
                  {errors.name && <p className="mt-1 text-xs text-red-700">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="contact-wa" className="block text-xs font-semibold text-hifeed-ink">
                    {t('whatsapp') as string} *
                  </label>
                  <input
                    id="contact-wa"
                    type="tel"
                    required
                    placeholder="08xxxxxxxxxx"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    className={inputClass(Boolean(errors.whatsapp))}
                  />
                  {errors.whatsapp && <p className="mt-1 text-xs text-red-700">{errors.whatsapp}</p>}
                </div>

                <div>
                  <label htmlFor="contact-org" className="block text-xs font-semibold text-hifeed-ink">
                    {track === 'collaboration' ? (t('organization') as string) : (t('farmName') as string)} *
                  </label>
                  <input
                    id="contact-org"
                    type="text"
                    required
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    className={inputClass(Boolean(errors.organization))}
                  />
                  {errors.organization && <p className="mt-1 text-xs text-red-700">{errors.organization}</p>}
                </div>

                <div>
                  <label htmlFor="contact-loc" className="block text-xs font-semibold text-hifeed-ink">
                    {t('location') as string} *
                  </label>
                  <input
                    id="contact-loc"
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className={inputClass(Boolean(errors.location))}
                  />
                  {errors.location && <p className="mt-1 text-xs text-red-700">{errors.location}</p>}
                </div>
              </div>

              {track === 'buy_sample' ? (
                <div className="grid grid-cols-1 items-end gap-4 sm:grid-cols-3">
                  <div>
                    <label htmlFor="contact-product" className="block text-xs font-semibold text-hifeed-ink">
                      {t('productInterest') as string}
                    </label>
                    <select
                      id="contact-product"
                      value={feedType}
                      onChange={(e) => setFeedType(e.target.value)}
                      className={inputClass(false)}
                    >
                      {PRODUCT_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-herd" className="block text-xs font-semibold text-hifeed-ink">
                      {t('herdSize') as string}
                    </label>
                    <input
                      id="contact-herd"
                      type="number"
                      min={0}
                      max={100000}
                      value={herdSize}
                      onChange={(e) => setHerdSize(e.target.value)}
                      className={inputClass(Boolean(errors.herdSize))}
                    />
                    {errors.herdSize && <p className="mt-1 text-xs text-red-700">{errors.herdSize}</p>}
                  </div>

                  <div>
                    <label htmlFor="contact-daily" className="block text-xs font-semibold text-hifeed-ink">
                      {t('dailyFeed') as string}
                    </label>
                    <input
                      id="contact-daily"
                      type="number"
                      step="0.5"
                      min={0}
                      max={200}
                      value={dailyFeed}
                      onChange={(e) => setDailyFeed(e.target.value)}
                      className={inputClass(Boolean(errors.dailyFeed))}
                    />
                    {errors.dailyFeed && <p className="mt-1 text-xs text-red-700">{errors.dailyFeed}</p>}
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-hifeed-ink">
                      {t('email') as string} *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={inputClass(Boolean(errors.email))}
                    />
                    {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="contact-ptype" className="block text-xs font-semibold text-hifeed-ink">
                      {t('partnershipType') as string}
                    </label>
                    <select
                      id="contact-ptype"
                      value={partnershipType}
                      onChange={(e) => setPartnershipType(e.target.value as PartnershipCategory)}
                      className={inputClass(false)}
                    >
                      <option value="feedlot_supply">{t('partnershipFeedlot') as string}</option>
                      <option value="cooperative_distribution">{t('partnershipCooperative') as string}</option>
                      <option value="carbon_insetting">{t('partnershipSustainability') as string}</option>
                      <option value="research_investment">{t('partnershipResearch') as string}</option>
                      <option value="other">{t('partnershipOther') as string}</option>
                    </select>
                  </div>
                </div>
              )}

              <div>
                <label htmlFor="contact-msg" className="block text-xs font-semibold text-hifeed-ink">
                  {t('message') as string}
                </label>
                <textarea
                  id="contact-msg"
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className={inputClass(false)}
                />
              </div>

              {formError && (
                <p role="alert" className="rounded-xl bg-red-50 px-4 py-2.5 text-xs font-medium text-red-800">
                  {formError}
                </p>
              )}

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-hifeed-cta px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-hifeed-forest active:scale-[0.98] disabled:opacity-60 sm:w-auto"
                >
                  <Send className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  <span>
                    {submitting
                      ? (t('submitting') as string)
                      : track === 'buy_sample'
                        ? (t('submitBuy') as string)
                        : (t('submitCollaborate') as string)}
                  </span>
                </button>

                <a
                  href={directWaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('direct_wa_click', { locale, track })}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border border-hifeed-forest/25 px-6 py-3.5 text-sm font-semibold text-hifeed-forest transition-colors hover:border-hifeed-forest hover:bg-hifeed-canvas sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  <span>{t('directWaLabel') as string}</span>
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Consultation;
