import { afterEach, describe, expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';

vi.mock('next/cache', () => ({
  revalidateTag: vi.fn(),
}));

import { POST } from '@/app/api/revalidate/route';

describe('POST /api/revalidate (Access Level Security)', () => {
  const original = process.env.SANITY_REVALIDATE_SECRET;

  afterEach(() => {
    process.env.SANITY_REVALIDATE_SECRET = original;
  });

  it('returns 500 when SANITY_REVALIDATE_SECRET is not configured', async () => {
    delete process.env.SANITY_REVALIDATE_SECRET;
    const req = new NextRequest('https://hifeed.co/api/revalidate', {
      method: 'POST',
      body: JSON.stringify({ _type: 'landingPage' }),
    });
    const res = await POST(req);
    expect(res.status).toBe(500);
  });

  it('rejects unsigned or forged webhook requests with 401 Unauthorized', async () => {
    process.env.SANITY_REVALIDATE_SECRET = 'test-hmac-secret-123';
    const req = new NextRequest('https://hifeed.co/api/revalidate', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'sanity-webhook-signature': 't=12345,v1=forged-invalid-signature',
      },
      body: JSON.stringify({ _type: 'landingPage' }),
    });
    const res = await POST(req);
    expect(res.status).toBe(401);
  });
});
