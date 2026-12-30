import React from 'react';
import { describe, expect, it, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { LocaleProvider } from '@/i18n/LocaleProvider';
import { dictionaries, type Locale } from '@/i18n/dictionaries';
import { DEFAULT_MEDIA } from '@/sanity/content';
import { DEFAULT_SETTINGS } from '@/sanity/siteDefaults';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import ProductHighlights from '@/components/ProductHighlights';
import Products from '@/components/Products';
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

describe('HiFeed Product-First UI Components (Positive, Negative, A11y, & Anti-Bocor)', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
  });

  it('Header and Hero render cleanly with product-first copy, LCP poster, zero MRV links, and zero iframes', () => {
    const { container } = renderWithLocale(
      <>
        <Header />
        <Hero />
      </>,
      'id',
    );
    expect(container.querySelector('iframe')).toBeNull();
    expect(container.querySelector('a[href*="/mrv"]')).toBeNull();
    expect(container.textContent).not.toMatch(/MRV/i);
    const poster = container.querySelector('img[src="/images/hero-product-poster.webp"]');
    expect(poster).not.toBeNull();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Pakan sapi lengkap, tanpa ngarit/i);
  });

  it('ProductHighlights renders scoop anatomy image with 4 crisp callouts and zero raw-ingredient trade secrets', () => {
    const { container } = renderWithLocale(<ProductHighlights />, 'id');
    expect(container.querySelector('img[src="/images/product-scoop-callout.webp"]')).not.toBeNull();
    expect(screen.getByText(/Siap saji/i)).toBeInTheDocument();
    expect(screen.getByText(/Hemat biaya/i)).toBeInTheDocument();
    expect(screen.getByText(/Emisi metana/i)).toBeInTheDocument();
    expect(screen.getAllByText(/Aroma segar/i).length).toBeGreaterThanOrEqual(1);
    expect(container.textContent?.toLowerCase()).not.toContain('indigofera');
  });

  it('Products renders all 3 HiFeed SKUs (Complete Feed Pellet, Green Concentrate, Silage) and dispatches selection', () => {
    const dispatchSpy = vi.spyOn(window, 'dispatchEvent');
    const scrollIntoViewMock = vi.fn();
    Element.prototype.scrollIntoView = scrollIntoViewMock;

    renderWithLocale(<Products />, 'id');
    expect(screen.getByText('Complete Feed Pellet')).toBeInTheDocument();
    expect(screen.getByText('Green Concentrate Pellet')).toBeInTheDocument();
    expect(screen.getByText('Fermented Silage')).toBeInTheDocument();

    const orderButtons = screen.getAllByRole('button', { name: /Pesan Sample/i });
    expect(orderButtons).toHaveLength(3);
    fireEvent.click(orderButtons[1]);

    const selectEvent = dispatchSpy.mock.calls.find(
      (c) => (c[0] as Event).type === 'hifeed:select-product',
    );
    expect(selectEvent).toBeDefined();
  });

  it('Palatability renders self-hosted MP4 video player and zero Google Drive iframe', () => {
    const { container } = renderWithLocale(<Palatability />, 'en');
    expect(container.querySelector('iframe')).toBeNull();
    const video = container.querySelector('video');
    expect(video).not.toBeNull();
    expect(video?.getAttribute('src')).toBe('/videos/palatability.mp4');
    expect(video?.getAttribute('poster')).toBe('/images/palatability-poster.webp');
  });

  it('Simulator updates live IDR savings & 50 kg sacks without MRV carbon claims and dispatches event', () => {
    const dispatchSpy = vi.spyOn(window, 'dispatchEvent');
    const { container } = renderWithLocale(<Simulator />, 'id');

    const herdSlider = screen.getByLabelText(/Populasi Ternak/i);
    fireEvent.change(herdSlider, { target: { value: '100' } });

    expect(container.textContent).toContain('31.500.000');
    expect(container.textContent).toContain('180');
    expect(container.textContent).not.toMatch(/tCO2e|MRV/i);

    fireEvent.click(screen.getByRole('button', { name: /Kirim Estimasi/i }));
    const customCall = dispatchSpy.mock.calls.find(
      (c) => (c[0] as Event).type === 'hifeed:apply-simulation',
    );
    expect(customCall).toBeDefined();
  });

  it('Consultation validates inline (no alert), switches tracks, shows confirmation & WA link, and strips PII from GA4', async () => {
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});
    const gtagSpy = vi.fn();
    window.gtag = gtagSpy;
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ success: true }), { status: 200 }),
    );

    renderWithLocale(<Consultation />, 'en');

    // Negative: empty submit shows inline error alert without window.alert
    fireEvent.click(screen.getByRole('button', { name: /Send & Chat on WhatsApp/i }));
    expect(alertSpy).not.toHaveBeenCalled();
    expect(screen.getByRole('alert')).toBeInTheDocument();

    // Switch to Collaboration tab
    fireEvent.click(screen.getByRole('tab', { name: /Partner & Collaborate/i }));
    fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: 'Elena Lim' } });
    fireEvent.change(screen.getByLabelText(/WhatsApp Number/i), { target: { value: '+6591234567' } });
    fireEvent.change(screen.getByLabelText(/Company \/ Cooperative/i), {
      target: { value: 'Asia Agri Partners' },
    });
    fireEvent.change(screen.getByLabelText(/City \/ Region/i), { target: { value: 'Singapore' } });
    fireEvent.change(screen.getByLabelText(/Work Email/i), {
      target: { value: 'elena@asiaagri.sg' },
    });

    fireEvent.click(screen.getByRole('button', { name: /Request Partnership Call/i }));

    await waitFor(() => {
      expect(screen.getByText(/Inquiry Received/i)).toBeInTheDocument();
    });

    const waLink = screen.getByRole('link', { name: /Open WhatsApp Chat/i });
    const href = waLink.getAttribute('href') || '';
    expect(href.startsWith('https://wa.me/6285117626252?text=')).toBe(true);
    expect(decodeURIComponent(href)).toContain('Hello HiFeed Team');

    // Anti-Bocor: GA4 event contains zero PII
    const leadCall = gtagSpy.mock.calls.find((c) => c[1] === 'generate_lead');
    expect(leadCall).toBeDefined();
    expect(JSON.stringify(leadCall?.[2])).not.toContain('Elena');
    expect(JSON.stringify(leadCall?.[2])).not.toContain('elena@asiaagri.sg');
  });

  it('Stories renders real Pak Karim portrait, Faq renders 3 compact items, and Footer has real legal links & zero MRV links', () => {
    const { container } = renderWithLocale(
      <>
        <Stories />
        <Faq />
        <Footer />
      </>,
      'id',
    );
    expect(container.textContent).not.toContain('🤠');
    const avatar = screen.getByAltText('Pak Karim');
    expect(avatar.getAttribute('src')).toBe('/images/pak-karim-avatar.webp');
    expect(document.querySelectorAll('details')).toHaveLength(3);
    expect(screen.getByRole('link', { name: 'Kebijakan Privasi' }).getAttribute('href')).toBe('/id/privacy');
    expect(screen.getByRole('link', { name: 'Syarat Layanan' }).getAttribute('href')).toBe('/id/terms');
    expect(document.querySelector('footer a[href="#"]')).toBeNull();
    expect(document.querySelector('footer a[href*="/mrv"]')).toBeNull();
  });
});
