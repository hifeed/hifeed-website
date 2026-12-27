import React from 'react';
import { describe, expect, it, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { LocaleProvider } from '@/i18n/LocaleProvider';
import { dictionaries, type Locale } from '@/i18n/dictionaries';
import { DEFAULT_MEDIA } from '@/sanity/content';
import { DEFAULT_SETTINGS } from '@/sanity/siteDefaults';
import Hero from '@/components/Hero';
import Palatability from '@/components/Palatability';
import Simulator from '@/components/Simulator';
import Stories from '@/components/Stories';
import Faq from '@/components/Faq';
import Consultation from '@/components/Consultation';
import Footer from '@/components/Footer';

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn() }),
}));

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

describe('HiFeed UI Components (Positive, Negative, A11y, & Regression)', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
  });

  it('Hero renders LCP poster, interactive 3-layer formula tabs, and zero Google Drive iframe', () => {
    const { container } = renderWithLocale(<Hero />, 'id');
    expect(container.querySelector('iframe')).toBeNull();
    const tabs = screen.getAllByRole('tab');
    expect(tabs).toHaveLength(3);
    fireEvent.click(tabs[2]);
    expect(tabs[2]).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText(/0,597 tCO2e/)).toBeInTheDocument();
  });

  it('Palatability renders self-hosted MP4 video player and zero Google Drive iframe', () => {
    const { container } = renderWithLocale(<Palatability />, 'en');
    expect(container.querySelector('iframe')).toBeNull();
    const video = container.querySelector('video');
    expect(video).not.toBeNull();
    expect(video?.getAttribute('src')).toBe('/videos/palatability.mp4');
    expect(video?.getAttribute('poster')).toBe('/images/palatability-poster.webp');
  });

  it('Simulator updates live estimates on slider input and dispatches transfer event', () => {
    const dispatchSpy = vi.spyOn(window, 'dispatchEvent');
    renderWithLocale(<Simulator />, 'id');

    const herdSlider = screen.getByLabelText(/Populasi Ternak/i);
    fireEvent.change(herdSlider, { target: { value: '100' } });

    expect(screen.getByTestId('sim-monthly-savings').textContent).toContain('31.500.000');
    expect(screen.getByTestId('sim-methane-avoided').textContent).toContain('41.3');

    fireEvent.click(screen.getByRole('button', { name: /Kirim Simulasi/i }));
    const customCall = dispatchSpy.mock.calls.find((c) => (c[0] as Event).type === 'hifeed:simulator-transfer');
    expect(customCall).toBeDefined();
  });

  it('Consultation validates inline (no alert), switches to Collaboration track, and opens localized WA', async () => {
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});
    const openSpy = vi.spyOn(window, 'open').mockImplementation(() => null);
    const gtagSpy = vi.fn();
    window.gtag = gtagSpy;
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(JSON.stringify({ success: true }), { status: 200 }));

    renderWithLocale(<Consultation />, 'en');

    // Negative: empty submit shows inline error alert without window.alert
    fireEvent.click(screen.getByRole('button', { name: /Request Sample via WhatsApp/i }));
    expect(alertSpy).not.toHaveBeenCalled();
    expect(screen.getByRole('alert')).toBeInTheDocument();

    // Switch to Collaboration tab
    fireEvent.click(screen.getByRole('tab', { name: /Collaborate & ESG Partner/i }));
    fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: 'Elena Lim' } });
    fireEvent.change(screen.getByLabelText(/WhatsApp Number/i), { target: { value: '+6591234567' } });
    fireEvent.change(screen.getByLabelText(/Company, Cooperative, or Institution/i), {
      target: { value: 'Asia Climate Partners' },
    });
    fireEvent.change(screen.getByLabelText(/City \/ Regency/i), { target: { value: 'Singapore' } });
    fireEvent.change(screen.getByLabelText(/Work Email/i), { target: { value: 'elena@asiaclimate.sg' } });

    fireEvent.click(screen.getByRole('button', { name: /Submit Partnership Inquiry/i }));

    await waitFor(() => {
      expect(screen.getByRole('status')).toBeInTheDocument();
    });
    expect(openSpy).toHaveBeenCalledTimes(1);
    const waUrl = String(openSpy.mock.calls[0]?.[0]);
    expect(waUrl.startsWith('https://wa.me/6285117626252?text=')).toBe(true);
    expect(decodeURIComponent(waUrl)).toContain('Hello HiFeed Team');

    // Anti-Bocor: GA4 event contains zero PII
    const leadCall = gtagSpy.mock.calls.find((c) => c[1] === 'generate_lead');
    expect(leadCall).toBeDefined();
    expect(JSON.stringify(leadCall?.[2])).not.toContain('Elena');
    expect(JSON.stringify(leadCall?.[2])).not.toContain('elena@asiaclimate.sg');
  });

  it('Stories renders real Pak Karim avatar instead of cowboy emoji', () => {
    const { container } = renderWithLocale(<Stories />, 'id');
    expect(container.textContent).not.toContain('🤠');
    const avatar = screen.getByAltText('Pak Karim');
    expect(avatar.getAttribute('src')).toBe('/images/pak-karim-avatar.webp');
  });

  it('Faq renders all 6 localized questions and Footer links to real legal routes (zero # links)', () => {
    renderWithLocale(
      <>
        <Faq />
        <Footer />
      </>,
      'id',
    );
    expect(document.querySelectorAll('details')).toHaveLength(6);
    const privacyLink = screen.getByRole('link', { name: 'Kebijakan Privasi' });
    const termsLink = screen.getByRole('link', { name: 'Syarat Layanan' });
    expect(privacyLink.getAttribute('href')).toBe('/id/privacy');
    expect(termsLink.getAttribute('href')).toBe('/id/terms');
    expect(document.querySelector('footer a[href="#"]')).toBeNull();
  });
});
