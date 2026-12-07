/*
 * Уведомление об успешной оплате через Resend.
 * Сайт вызывает POST /api/notify { session_id } после возврата со Stripe.
 * Функция сама проверяет в Stripe, что оплата действительно прошла, и отправляет
 * одно письмо (повторно не шлёт: помечает сессию metadata[notified]=1).
 *
 * Переменные окружения в Vercel:
 *   RESEND_API_KEY — ключ Resend (re_...)
 *   NOTIFY_EMAIL   — куда слать уведомление (без своего домена — только почта аккаунта Resend)
 *   RESEND_FROM    — необязательно; отправитель с вашим доменом, например "Kasi <pay@вашдомен>".
 *                    Без своего домена Resend шлёт только с onboarding@resend.dev и только на почту аккаунта.
 */
type Req = { method?: string; body?: unknown };
type Res = {
  status: (code: number) => Res;
  json: (data: unknown) => void;
  setHeader: (name: string, value: string) => void;
};

type Session = {
  id: string;
  payment_status?: string;
  amount_total?: number;
  currency?: string;
  created?: number;
  customer_details?: { email?: string | null; name?: string | null } | null;
  metadata?: Record<string, string>;
  error?: { message?: string };
};

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export default async function handler(req: Req, res: Res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  const stripeKey = process.env.STRIPE_SECRET_KEY;
  if (!stripeKey?.startsWith('sk_test_')) return res.status(500).json({ error: 'Нет тестового ключа Stripe.' });

  const body = (typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body ?? {}) as { session_id?: unknown };
  const sessionId = String(body.session_id ?? '');
  if (!/^cs_test_[A-Za-z0-9]+$/.test(sessionId)) return res.status(400).json({ error: 'Неверный номер оплаты.' });

  const auth = { Authorization: `Bearer ${stripeKey}` };
  const sRes = await fetch(`https://api.stripe.com/v1/checkout/sessions/${sessionId}`, { headers: auth });
  const session = (await sRes.json()) as Session;
  if (!sRes.ok) return res.status(404).json({ error: session.error?.message ?? 'Оплата не найдена.' });
  if (session.payment_status !== 'paid') return res.status(409).json({ error: 'Оплата ещё не завершена.' });

  const service = session.metadata?.service ?? 'услуга';
  const amount = `${((session.amount_total ?? 0) / 100).toLocaleString('en-US')} ${(session.currency ?? '').toUpperCase()}`;
  const shortId = sessionId.slice(-8);
  const info = { ok: true, service, amount, shortId };

  if (session.metadata?.notified === '1') return res.status(200).json({ ...info, emailed: 'already' });

  const resendKey = process.env.RESEND_API_KEY;
  if (!resendKey) {
    console.error('RESEND_API_KEY is not set');
    return res.status(200).json({ ...info, emailed: false });
  }

  const to = process.env.NOTIFY_EMAIL;
  if (!to) {
    console.error('NOTIFY_EMAIL is not set');
    return res.status(200).json({ ...info, emailed: false });
  }

  const customer = session.customer_details;
  const html = `
    <h2>Новая оплата на сайте 🎉</h2>
    <p><b>Услуга:</b> ${esc(service)}<br/>
    <b>Сумма:</b> ${esc(amount)}<br/>
    <b>Клиент:</b> ${esc(customer?.name ?? '—')}, ${esc(customer?.email ?? '—')}<br/>
    <b>Номер оплаты:</b> …${esc(shortId)}</p>
    <p>Режим: тестовый (Stripe sandbox). Подробности — в Stripe → Payments.</p>`;

  const mail = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${resendKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.RESEND_FROM || 'Сайт Kasi <onboarding@resend.dev>',
      to: [to],
      subject: `Оплата: ${service} — ${amount}`,
      html,
      ...(customer?.email ? { reply_to: customer.email } : {}),
    }),
  });
  if (!mail.ok) {
    console.error('Resend error', mail.status, await mail.text());
    return res.status(200).json({ ...info, emailed: false });
  }

  // Помечаем, чтобы при обновлении страницы письмо не ушло второй раз.
  await fetch(`https://api.stripe.com/v1/checkout/sessions/${sessionId}`, {
    method: 'POST',
    headers: { ...auth, 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ 'metadata[notified]': '1' }),
  });

  return res.status(200).json({ ...info, emailed: true });
}
