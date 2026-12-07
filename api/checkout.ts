/*
 * Тестовая оплата услуги через Stripe Checkout (sandbox).
 * Работает на Vercel как серверная функция: POST /api/checkout { service: <номер услуги> }.
 * Секретный ключ берётся из переменной окружения STRIPE_SECRET_KEY (Vercel → Settings →
 * Environment Variables). Пока используется только тестовый ключ sk_test_..., живые ключи
 * функция не принимает.
 */
import { payment, services } from '../src/content.js';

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
  const index = Number(body.service);
  const service = Number.isInteger(index) ? services[index] : undefined;
  if (!service) return res.status(400).json({ error: 'Неизвестная услуга.' });

  // Сумма считается на сервере по ценам из content.ts — клиент не может её подменить.
  const prepay = Math.round((service.price * payment.prepaymentPercent) / 100);

  const host = req.headers['x-forwarded-host'] ?? req.headers.host;
  const proto = req.headers['x-forwarded-proto'] ?? 'https';
  const origin = `${proto}://${host}`;

  const params = new URLSearchParams({
    mode: 'payment',
    locale: 'ru',
    success_url: `${origin}/?payment=success#services`,
    cancel_url: `${origin}/?payment=cancel#services`,
    'line_items[0][quantity]': '1',
    'line_items[0][price_data][currency]': payment.stripeCurrency,
    'line_items[0][price_data][unit_amount]': String(Math.round((prepay / payment.somPerUsd) * 100)),
    'line_items[0][price_data][product_data][name]': payment.prepaymentPercent >= 100 ? `Оплата: ${service.title}` : `Предоплата ${payment.prepaymentPercent}%: ${service.title}`,
    'line_items[0][price_data][product_data][description]': `${prepay} ${payment.currency} по курсу ${payment.somPerUsd} сом за $1.`,
    'metadata[service]': service.title,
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
