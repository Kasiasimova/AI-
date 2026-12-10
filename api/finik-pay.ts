/*
 * Оплата через Finik (Web SDK): POST /api/finik-pay { service, lang }
 *   service — номер услуги (0, 1, …), 'system-N' для систем под ключ или 'consult-N' для консультаций.
 * Сумма считается на сервере по ценам из content.ts (в сомах) — клиент не может её подменить.
 * Функция подписывает запрос приватным ключом и возвращает { url } страницы оплаты Finik.
 *
 * Переменные окружения в Vercel (Settings → Environment Variables), вставляет владелец сайта:
 *   FINIK_API_KEY     — API-ключ из личного кабинета Finik (раздел «Ключи»)
 *   FINIK_PRIVATE_KEY — приватный ключ (весь текст finik_private.pem, вместе с BEGIN/END)
 *   FINIK_ACCOUNT_ID  — номер счёта Finik (accountId)
 *   FINIK_ENV         — 'prod' (по умолчанию) или 'beta' для тестов
 * Документация: https://www.finik.kg/documentation/web-sdk/integration/
 */
import { createPrivateKey, createPublicKey, randomUUID } from 'node:crypto';
import { canonical, sign } from './_finik-sign.js';
import { about, payment, projects, services } from '../src/content.js';

type Req = { method?: string; body?: unknown; headers: Record<string, string | string[] | undefined> };
type Res = {
  status: (code: number) => Res;
  json: (data: unknown) => void;
  setHeader: (name: string, value: string) => void;
};

function pickItem(raw: unknown): { title: string; som: number; full: boolean } | undefined {
  if (typeof raw === 'number' || (typeof raw === 'string' && /^\d+$/.test(raw))) {
    const s = services[Number(raw)];
    return s?.priceSom ? { title: s.title, som: s.priceSom, full: false } : undefined;
  }
  if (typeof raw !== 'string') return undefined;
  const sys = /^system-(\d+)$/.exec(raw);
  if (sys) {
    const p = projects[Number(sys[1])];
    return p ? { title: `System #${Number(sys[1]) + 1}`, som: p.priceSom, full: false } : undefined;
  }
  const c = /^consult-(\d)$/.exec(raw);
  if (c) {
    const e = about.extras[Number(c[1])] as { cta?: string; priceSom?: number } | undefined;
    return e?.priceSom ? { title: e.cta ?? 'Consultation', som: e.priceSom, full: true } : undefined;
  }
  return undefined;
}

export default async function handler(req: Req, res: Res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // trim(): при вставке в Vercel часто попадает лишний перенос строки, и подпись не сходится.
  const apiKey = process.env.FINIK_API_KEY?.trim();
  const privateKey = process.env.FINIK_PRIVATE_KEY?.replace(/\\n/g, '\n').trim();
  const accountId = process.env.FINIK_ACCOUNT_ID?.trim();
  if (!apiKey || !privateKey || !accountId) {
    return res.status(503).json({ error: 'not-configured' });
  }

  const body = (typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body ?? {}) as {
    service?: unknown;
    lang?: unknown;
  };
  const item = pickItem(body.service);
  if (!item) return res.status(400).json({ error: 'Неизвестная услуга.' });
  const lang = body.lang === 'ky' || body.lang === 'en' ? body.lang : 'ru';
  const percent = item.full ? 100 : payment.prepaymentPercent;
  const amount = Math.round((item.som * percent) / 100);

  const host = req.headers['x-forwarded-host'] ?? req.headers.host;
  const proto = req.headers['x-forwarded-proto'] ?? 'https';
  const origin = `${proto}://${host}`;

  const apiHost = process.env.FINIK_ENV?.trim() === 'beta' ? 'beta.api.acquiring.averspay.kg' : 'api.acquiring.averspay.kg';
  const paymentId = randomUUID();
  const payload = {
    Amount: amount,
    CardType: 'FINIK_QR',
    PaymentId: paymentId,
    RedirectUrl: `${origin}/?payment=finik&pid=${paymentId}#systems`,
    Lang: lang,
    Data: {
      accountId,
      name_en: 'kasi_sarlbk',
      description: item.title.slice(0, 120),
      webhookUrl: `${origin}/api/finik-webhook`,
    },
  };

  const timestamp = Date.now().toString();
  const headers = { 'x-api-key': apiKey, 'x-api-timestamp': timestamp };
  let signature: string;
  try {
    signature = sign({ method: 'POST', path: '/v1/payment', host: apiHost, headers, body: payload }, privateKey);
  } catch {
    console.error('Finik sign error: проверьте FINIK_PRIVATE_KEY');
    return res.status(500).json({ error: 'sign-failed' });
  }

  const r = await fetch(`https://${apiHost}/v1/payment`, {
    method: 'POST',
    redirect: 'manual',
    headers: {
      'content-type': 'application/json',
      'x-api-key': apiKey,
      'x-api-timestamp': timestamp,
      signature,
    },
    body: JSON.stringify(payload),
  });
  const url = r.headers.get('location');
  if ((r.status === 302 || r.status === 301 || r.status === 303) && url) {
    console.log('Finik payment created', { paymentId, amount, item: item.title });
    return res.status(200).json({ url, paymentId });
  }
  const text = await r.text().catch(() => '');
  console.error('Finik error', r.status, text.slice(0, 500));
  // Текст ошибки Finik (без ключей) — чтобы при проверке было видно причину в консоли браузера.
  // keyTail — конец ПУБЛИЧНОГО ключа, который соответствует приватному в Vercel (не секрет).
  // Сравнивается с концом файла finik_public.pem, отправленного в Finik.
  let keyTail = '';
  try {
    const pem = createPublicKey(createPrivateKey(privateKey)).export({ type: 'spki', format: 'pem' }).toString();
    keyTail = pem.trim().split('\n').slice(-3, -1).join(' / ');
  } catch {
    /* не важно */
  }
  // Для поддержки Finik: строка подписи и заголовки, API-ключ замаскирован.
  const mask = (v: string) => v.replaceAll(apiKey, `${apiKey.slice(0, 4)}…${apiKey.slice(-2)}`);
  const signed = mask(canonical({ method: 'POST', path: '/v1/payment', host: apiHost, headers, body: payload }));
  const sentHeaders = { 'content-type': 'application/json', 'x-api-key': mask(apiKey), 'x-api-timestamp': timestamp };
  return res
    .status(502)
    .json({ error: 'finik-error', status: r.status, detail: text.slice(0, 300), env: apiHost, keyTail, signed, sentHeaders, sentBody: JSON.stringify(payload) });
}

