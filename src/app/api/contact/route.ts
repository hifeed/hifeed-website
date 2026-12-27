import { NextResponse } from 'next/server';
import {
  checkContactRateLimit,
  escapeSlackMrkdwn,
  FIELD_LIMITS,
  validateContactPayload,
} from '@/lib/contact';

function getClientIp(request: Request): string {
  const xff = request.headers.get('x-forwarded-for');
  if (xff) return xff.split(',')[0].trim().slice(0, 64) || 'unknown';
  return (request.headers.get('x-real-ip') || 'unknown').trim().slice(0, 64);
}

export async function POST(request: Request) {
  const contentType = request.headers.get('content-type') || '';
  if (!contentType.toLowerCase().includes('application/json')) {
    return NextResponse.json({ error: 'Invalid content type' }, { status: 415 });
  }

  const contentLength = Number(request.headers.get('content-length') || '0');
  if (Number.isFinite(contentLength) && contentLength > FIELD_LIMITS.maxBodyBytes) {
    return NextResponse.json({ error: 'Payload too large' }, { status: 413 });
  }

  const ip = getClientIp(request);
  if (checkContactRateLimit(ip)) {
    return NextResponse.json(
      { error: 'Too many requests. Please try again later.' },
      { status: 429 },
    );
  }

  let rawText = '';
  try {
    rawText = await request.text();
  } catch {
    return NextResponse.json({ error: 'Unable to read request body' }, { status: 400 });
  }

  if (Buffer.byteLength(rawText, 'utf8') > FIELD_LIMITS.maxBodyBytes) {
    return NextResponse.json({ error: 'Payload too large' }, { status: 413 });
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return NextResponse.json({ error: 'Malformed JSON payload' }, { status: 400 });
  }

  const validation = validateContactPayload(parsed);
  if (validation.honeypot) {
    // Silent success for bot submissions without invoking upstream webhook
    return NextResponse.json({ success: true });
  }
  if (!validation.ok || !validation.sanitized) {
    return NextResponse.json(
      { error: 'Please complete all required fields.', fields: validation.errors },
      { status: 400 },
    );
  }

  const data = validation.sanitized;
  const webhookUrl = process.env.SLACK_WEBHOOK_URL;
  if (!webhookUrl) {
    // Generic message: never disclose internal Slack configuration to public callers
    return NextResponse.json(
      { error: 'Unable to record request automatically right now. Please continue via WhatsApp.' },
      { status: 503 },
    );
  }

  const headerText =
    data.inquiryType === 'collaboration'
      ? 'Kolaborasi / Kemitraan Baru dari hifeed.co'
      : 'Konsultasi & Sample Baru dari hifeed.co';

  const timestampWib = new Date().toLocaleString('id-ID', {
    timeZone: 'Asia/Jakarta',
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const extraFields: Array<{ type: 'mrkdwn'; text: string }> = [];
  if (data.email) extraFields.push({ type: 'mrkdwn', text: `*Email:*\n${escapeSlackMrkdwn(data.email)}` });
  if (data.partnershipType) {
    extraFields.push({ type: 'mrkdwn', text: `*Fokus Kolaborasi:*\n${escapeSlackMrkdwn(data.partnershipType)}` });
  }
  if (data.herdSize) extraFields.push({ type: 'mrkdwn', text: `*Populasi Ternak:*\n${escapeSlackMrkdwn(data.herdSize)} ekor` });
  if (data.feedType) extraFields.push({ type: 'mrkdwn', text: `*Pakan Saat Ini:*\n${escapeSlackMrkdwn(data.feedType)}` });
  if (data.dailyFeed) {
    extraFields.push({ type: 'mrkdwn', text: `*Konsumsi/Sapi/Hari:*\n${escapeSlackMrkdwn(data.dailyFeed)} kg` });
  }
  if (data.simulationSummary) {
    extraFields.push({ type: 'mrkdwn', text: `*Simulasi:*\n${escapeSlackMrkdwn(data.simulationSummary)}` });
  }
  if (data.message) extraFields.push({ type: 'mrkdwn', text: `*Catatan:*\n${escapeSlackMrkdwn(data.message)}` });

  const slackMessage = {
    text: `${headerText} (${data.locale.toUpperCase()})`,
    blocks: [
      {
        type: 'header',
        text: { type: 'plain_text', text: headerText },
      },
      {
        type: 'section',
        fields: [
          { type: 'mrkdwn', text: `*Nama:*\n${escapeSlackMrkdwn(data.name)}` },
          { type: 'mrkdwn', text: `*WhatsApp:*\n${escapeSlackMrkdwn(data.whatsapp)}` },
        ],
      },
      {
        type: 'section',
        fields: [
          {
            type: 'mrkdwn',
            text: `*${data.inquiryType === 'collaboration' ? 'Institusi' : 'Peternakan'}:*\n${escapeSlackMrkdwn(data.organization)}`,
          },
          { type: 'mrkdwn', text: `*Lokasi:*\n${escapeSlackMrkdwn(data.location)}` },
        ],
      },
      ...(extraFields.length > 0 ? [{ type: 'section' as const, fields: extraFields.slice(0, 10) }] : []),
      { type: 'divider' },
      {
        type: 'context',
        elements: [
          {
            type: 'mrkdwn',
            text: `Jalur: *${escapeSlackMrkdwn(data.inquiryType)}* | Bahasa: *${data.locale.toUpperCase()}* | Dikirim: ${timestampWib} WIB`,
          },
        ],
      },
    ],
  };

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);

  try {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(slackMessage),
      signal: controller.signal,
    });
    clearTimeout(timeout);

    if (!res.ok) {
      return NextResponse.json(
        { error: 'Unable to record request automatically right now. Please continue via WhatsApp.' },
        { status: 502 },
      );
    }

    return NextResponse.json({ success: true });
  } catch {
    clearTimeout(timeout);
    return NextResponse.json(
      { error: 'Unable to record request automatically right now. Please continue via WhatsApp.' },
      { status: 504 },
    );
  }
}
