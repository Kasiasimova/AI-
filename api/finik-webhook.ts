/*
 * Уведомление Finik об успешной оплате: Finik шлёт POST сюда (webhookUrl из /api/finik-pay).
 * Проверяем подпись публичным ключом Finik, номер счёта и статус, отвечаем 200.
 * Документация: https://www.finik.kg/documentation/web-sdk/webhooks/
 *
 * Переменные окружения (необязательные, кроме FINIK_ACCOUNT_ID):
 *   FINIK_PUBLIC_KEY — публичный ключ Finik, если они его поменяют (по умолчанию — из документации)
 *   RESEND_API_KEY, NOTIFY_EMAIL — если заданы, придёт письмо об оплате (как после Stripe)
 */
import { FINIK_PUBLIC_KEYS, verify } from './_finik-sign.js';

type Req = { method?: string; url?: string; body?: unknown; headers: Record<string, string | string[] | undefined> };
type Res = { status: (code: number) => Res; json: (data: unknown) => void; setHeader: (n: string, v: string) => void };

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default async function handler(req: Req, res: Res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const body = (typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body ?? {}) as Record<string, unknown>;
  const signature = one(req.headers.signature);
  const host = one(req.headers.host) ?? '';
  const apiHeaders: Record<string, string> = {};
  for (const [k, v] of Object.entries(req.headers)) {
    if (k.toLowerCase().startsWith('x-api-') && one(v) !== undefined) apiHeaders[k.toLowerCase()] = one(v)!;
  }
  const publicKey =
    process.env.FINIK_PUBLIC_KEY?.replace(/\\n/g, '\n') ??
    (process.env.FINIK_ENV?.trim() === 'beta' ? FINIK_PUBLIC_KEYS.beta : FINIK_PUBLIC_KEYS.prod);
  const path = (req.url ?? '/api/finik-webhook').split('?')[0];

  let ok = false;
  try {
    ok = !!signature && verify({ method: 'POST', path, host, headers: apiHeaders, body }, publicKey, signature);
  } catch {
    ok = false;
  }
  if (!ok) {
    console.warn('Finik webhook: подпись не прошла проверку');
    return res.status(401).json({ error: 'bad-signature' });
  }

  const data = (body.data ?? {}) as Record<string, unknown>;
  const fields = (body.fields ?? {}) as Record<string, unknown>;
  const accountId = body.accountId ?? data.accountId ?? fields.accountId;
  if (process.env.FINIK_ACCOUNT_ID && accountId && accountId !== process.env.FINIK_ACCOUNT_ID.trim()) {
    console.warn('Finik webhook: чужой счёт');
    return res.status(200).json({ ok: true, ignored: 'other-account' });
  }

  const status = String(body.status ?? '').toLowerCase();
  const info = {
    transactionId: body.transactionId,
    paymentId: fields.paymentId ?? body.paymentId,
    amount: body.amount,
    status,
    date: body.transactionDate ?? body.requestDate,
  };
  console.log('Finik webhook', info);

  if (status === 'succeeded') {
    const key = process.env.RESEND_API_KEY;
    const to = process.env.NOTIFY_EMAIL;
    if (key && to) {
      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${key}`, 'content-type': 'application/json' },
        body: JSON.stringify({
          from: process.env.RESEND_FROM || 'Сайт <onboarding@resend.dev>',
          to,
          subject: `Оплата Finik: ${info.amount} сом`,
          text: `Пришла оплата через Finik.\nСумма: ${info.amount} сом\nПлатёж: ${info.paymentId}\nТранзакция: ${info.transactionId}\nДата: ${info.date}`,
        }),
      }).catch(() => undefined);
    }
  }
  return res.status(200).json({ ok: true });
}
