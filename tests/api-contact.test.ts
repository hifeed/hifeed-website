import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { POST } from '@/app/api/contact/route';
import { resetContactRateLimiter } from '@/lib/contact';

function makeJsonRequest(body: unknown, headers: Record<string, string> = {}) {
  return new Request('https://hifeed.co/api/contact', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-forwarded-for': '203.0.113.10',
      ...headers,
    },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
}

describe('POST /api/contact (Route Handler Integration)', () => {
  const originalEnv = process.env.SLACK_WEBHOOK_URL;

  beforeEach(() => {
    resetContactRateLimiter();
    process.env.SLACK_WEBHOOK_URL = 'https://hooks.slack.com/services/T000/B000/SECRET_TEST';
    vi.restoreAllMocks();
  });

  afterEach(() => {
    process.env.SLACK_WEBHOOK_URL = originalEnv;
  });

  describe('Positive cases', () => {
    it('accepts a valid farmer buy_sample request and forwards sanitized WIB payload to Slack', async () => {
      const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('ok', { status: 200 }));

      const res = await POST(
        makeJsonRequest({
          inquiryType: 'buy_sample',
          locale: 'id',
          name: 'Pak Budi',
          whatsapp: '081234567890',
          organization: 'Ternak Maju',
          location: 'Bandung',
          herdSize: '30',
          simulationSummary: '30 ekor | Est. hemat Rp 9.450.000/bln',
        }),
      );

      expect(res.status).toBe(200);
      expect(await res.json()).toEqual({ success: true });
      expect(fetchSpy).toHaveBeenCalledTimes(1);
      const sentBody = JSON.parse(String(fetchSpy.mock.calls[0]?.[1]?.body));
      const serialized = JSON.stringify(sentBody);
      expect(serialized).toContain('Pak Budi');
      expect(serialized).toContain('Ternak Maju');
      expect(serialized).toContain('WIB');
    });

    it('accepts a valid collaboration request with work email and partnership category', async () => {
      const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('ok', { status: 200 }));

      const res = await POST(
        makeJsonRequest({
          inquiryType: 'collaboration',
          locale: 'en',
          name: 'Sarah Tan',
          whatsapp: '+6591234567',
          email: 'sarah@climatefund.sg',
          organization: 'Green Ventures SG',
          location: 'Singapore',
          partnershipType: 'carbon_insetting',
          message: 'Interested in Scope 3 cattle insetting.',
        }),
      );

      expect(res.status).toBe(200);
      const sentBody = JSON.parse(String(fetchSpy.mock.calls[0]?.[1]?.body));
      expect(JSON.stringify(sentBody)).toContain('carbon_insetting');
      expect(JSON.stringify(sentBody)).toContain('sarah@climatefund.sg');
    });
  });

  describe('Negative cases', () => {
    it('rejects non-JSON Content-Type with 415', async () => {
      const req = new Request('https://hifeed.co/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'text/plain' },
        body: 'hello',
      });
      const res = await POST(req);
      expect(res.status).toBe(415);
    });

    it('rejects malformed JSON with 400', async () => {
      const res = await POST(makeJsonRequest('{broken-json'));
      expect(res.status).toBe(400);
    });

    it('rejects missing required fields and invalid email with 400 field map', async () => {
      const res = await POST(
        makeJsonRequest({
          inquiryType: 'collaboration',
          locale: 'en',
          name: 'A',
          whatsapp: '123',
          email: 'not-an-email',
          organization: '',
          location: '',
        }),
      );
      expect(res.status).toBe(400);
      const body = await res.json();
      expect(body.fields.name).toBeTruthy();
      expect(body.fields.whatsapp).toBeTruthy();
      expect(body.fields.email).toBeTruthy();
      expect(body.fields.organization).toBeTruthy();
      expect(body.fields.location).toBeTruthy();
    });

    it('handles upstream webhook 500 gracefully with 502', async () => {
      vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('error', { status: 500 }));
      const res = await POST(
        makeJsonRequest({
          name: 'Pak Agus',
          whatsapp: '081234567890',
          organization: 'Kandang Jaya',
          location: 'Garut',
        }),
      );
      expect(res.status).toBe(502);
    });
  });

  describe('Security & Anti-Bocor cases', () => {
    it('escapes Slack mrkdwn injection (<!channel>, <!everyone>, <url|spoof>)', async () => {
      const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('ok', { status: 200 }));

      const res = await POST(
        makeJsonRequest({
          name: '<!channel> Attacker',
          whatsapp: '081234567890',
          organization: '<https://evil.test|Click Here> & <!everyone>',
          location: 'Jakarta',
        }),
      );

      expect(res.status).toBe(200);
      const sentStr = String(fetchSpy.mock.calls[0]?.[1]?.body);
      expect(sentStr).not.toContain('<!channel>');
      expect(sentStr).not.toContain('<!everyone>');
      expect(sentStr).not.toContain('<https://evil.test|Click Here>');
      expect(sentStr).toContain('&lt;!channel&gt;');
      expect(sentStr).toContain('&lt;https://evil.test|Click Here&gt;');
    });

    it('traps bots via hidden honeypot without invoking Slack webhook', async () => {
      const fetchSpy = vi.spyOn(globalThis, 'fetch');
      const res = await POST(
        makeJsonRequest({
          name: 'Bot',
          whatsapp: '081234567890',
          organization: 'Spam LLC',
          location: 'Nowhere',
          website: 'https://spam-bot.example',
        }),
      );
      expect(res.status).toBe(200);
      expect(fetchSpy).not.toHaveBeenCalled();
    });

    it('rejects oversized payloads (>10KB) with 413', async () => {
      const huge = 'x'.repeat(12_000);
      const res = await POST(
        makeJsonRequest({
          name: 'Test',
          whatsapp: '081234567890',
          organization: 'Test Farm',
          location: 'Bandung',
          message: huge,
        }),
      );
      expect(res.status).toBe(413);
    });

    it('enforces sliding-window IP rate limit (429 on 6th request)', async () => {
      vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('ok', { status: 200 }));
      const payload = {
        name: 'Pak Dedi',
        whatsapp: '081234567890',
        organization: 'Farm Dedi',
        location: 'Bogor',
      };

      for (let i = 0; i < 5; i++) {
        const res = await POST(makeJsonRequest(payload, { 'x-forwarded-for': '198.51.100.7' }));
        expect(res.status).toBe(200);
      }

      const sixth = await POST(makeJsonRequest(payload, { 'x-forwarded-for': '198.51.100.7' }));
      expect(sixth.status).toBe(429);
    });

    it('never leaks Slack webhook or internal configuration details when env var is missing', async () => {
      delete process.env.SLACK_WEBHOOK_URL;
      const res = await POST(
        makeJsonRequest({
          name: 'Pak Dedi',
          whatsapp: '081234567890',
          organization: 'Farm Dedi',
          location: 'Bogor',
        }),
      );
      expect(res.status).toBe(503);
      const text = JSON.stringify(await res.json());
      expect(text.toLowerCase()).not.toContain('slack');
      expect(text.toLowerCase()).not.toContain('webhook');
      expect(text.toLowerCase()).not.toContain('secret');
    });
  });

  describe('Edge cases', () => {
    it('accepts legacy farmName field and truncates overly long unicode inputs safely', async () => {
      const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('ok', { status: 200 }));
      const res = await POST(
        makeJsonRequest({
          name: 'Siti 🌿 ' + 'a'.repeat(200),
          whatsapp: '+62 812-3456-7890',
          farmName: 'Kandang Sejahtera',
          location: 'Subang',
        }),
      );
      expect(res.status).toBe(200);
      const sent = JSON.parse(String(fetchSpy.mock.calls[0]?.[1]?.body));
      const nameField = sent.blocks[1].fields[0].text as string;
      expect(nameField.length).toBeLessThanOrEqual(115);
    });
  });
});
