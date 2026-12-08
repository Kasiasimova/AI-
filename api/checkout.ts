/*
 * Тестовая оплата услуги через Stripe Checkout (sandbox).
 * Работает на Vercel как серверная функция: POST /api/checkout { service: <номер услуги> }
 * или { service: 'consult-0' } для консультаций из блока «Обо мне».
 * Секретный ключ берётся из переменной окружения STRIPE_SECRET_KEY (Vercel → Settings →
 * Environment Variables). Пока используется только тестовый ключ sk_test_..., живые ключи
 * функция не принимает.
 */
import { about, payment, services } from '../src/content.js';

type Req = { method?: string; body?: unknown; headers: Record<string, string | string[] | undefined> };
type Res = {
  status: (code: number) => Res;
  json: (data: unknown) => void;
  setHeader: (name: string, value: string) => void;
};

export default async function handler(req: Req, res: Res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return res.status(500).json({ error: 'Оплата ещё не настроена: нет ключа Stripe.' });
  if (!key.startsWith('sk_test_')) {
    return res.status(500).json({ error: 'Разрешён только тестовый ключ Stripe (sk_test_...).' });
  }

  const body = (typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body ?? {}) as {
    service?: unknown;
  };
  // Сумма считается на сервере по ценам из content.ts — клиент не может её подменить.
  const consult = typeof body.service === 'string' ? /^consult-(\d)$/.exec(body.service) : null;
  const index = consult ? Number(consult[1]) : Number(body.service);
  const extra = consult ? about.extras[index] : undefined;
  const service = consult
    ? extra && 'price' in extra && extra.price
      ? { title: extra.cta, price: extra.price }
      : undefined
    : Number.isInteger(index)
      ? services[index]
      : undefined;
  if (!service) return res.status(400).json({ error: 'Неизвестная услуга.' });

  // Консультации оплачиваются полностью, услуги — по prepaymentPercent.
  const percent = consult ? 100 : payment.prepaymentPercent;
  const prepay = Math.round((service.price * percent) / 100);

  const host = req.headers['x-forwarded-host'] ?? req.headers.host;
  const proto = req.headers['x-forwarded-proto'] ?? 'https';
  const origin = `${proto}://${host}`;

  const params = new URLSearchParams({
    mode: 'payment',
    locale: 'ru',
    success_url: `${origin}/?payment=success&session_id={CHECKOUT_SESSION_ID}#services`,
    cancel_url: `${origin}/?payment=cancel#services`,
    'line_items[0][quantity]': '1',
    'line_items[0][price_data][currency]': payment.stripeCurrency,
    'line_items[0][price_data][unit_amount]': String(prepay * 100),
    'line_items[0][price_data][product_data][name]': percent >= 100 ? `Оплата: ${service.title}` : `Предоплата ${percent}%: ${service.title}`,
    'metadata[service]': service.title,
    'metadata[service_index]': consult ? `consult-${index}` : String(index),
  });

  const stripeRes = await fetch('https://api.stripe.com/v1/checkout/sessions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: params,
  });
  const data = (await stripeRes.json()) as { url?: string; error?: { message?: string } };

  if (!stripeRes.ok || !data.url) {
    console.error('Stripe error', data.error);
    return res.status(502).json({ error: data.error?.message ?? 'Не удалось создать оплату.' });
  }
  return res.status(200).json({ url: data.url });
}
