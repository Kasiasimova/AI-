/*
 * Подпись запросов Finik — та же схема, что в их библиотеке @mancho.devs/authorizer
 * (RSA-SHA256, Base64), но без вывода ключей и данных в логи.
 * Строка для подписи: метод \n путь \n host:… & x-api-…(по алфавиту) [\n query] \n JSON тела (ключи верхнего уровня по алфавиту).
 */
import { createPrivateKey, createPublicKey, createSign, createVerify } from 'node:crypto';

export type SignInput = {
  method: string;
  path: string;
  host: string;
  headers: Record<string, string | undefined>;
  query?: Record<string, string | undefined> | null;
  body?: Record<string, unknown> | null;
};

export function sortedBody(body: Record<string, unknown> | null | undefined): string {
  if (!body) return '';
  const sorted = Object.entries(body)
    .sort((a, b) => a[0].localeCompare(b[0]))
    .reduce<Record<string, unknown>>((acc, [k, v]) => ((acc[k] = v), acc), {});
  return JSON.stringify(sorted);
}

export function canonical({ method, path, host, headers, query, body }: SignInput): string {
  const apiHeaders = Object.keys(headers)
    .filter((k) => k.toLowerCase().startsWith('x-api-'))
    .sort()
    .map((k) => `${k.toLowerCase()}:${headers[k] ?? ''}`);
  const q = query ?? {};
  const qs = Object.keys(q)
    .sort()
    .map((k) => `${encodeURI(decodeURI(k))}=${encodeURI(decodeURI(q[k] ?? ''))}`)
    .join('&');
  const parts = [method.toLowerCase(), decodeURI(path), [`host:${host}`, ...apiHeaders].join('&')];
  if (qs) parts.push(qs);
  parts.push(sortedBody(body));
  return parts.join('\n');
}

/**
 * Приводит PEM в порядок: при вставке в Vercel переносы строк иногда теряются
 * или превращаются в пробелы. Достаём base64 между BEGIN/END и собираем заново.
 */
export function normalizePem(raw: string): string {
  const text = raw.replace(/\\n/g, '\n').trim();
  const m = /-----BEGIN ([A-Z ]+)-----([\s\S]*?)-----END \1-----/.exec(text);
  if (!m) return text;
  const body = m[2].replace(/[^A-Za-z0-9+/=]/g, '');
  return `-----BEGIN ${m[1]}-----\n${body.match(/.{1,64}/g)?.join('\n') ?? ''}\n-----END ${m[1]}-----\n`;
}

/** Что за ключ вставлен (без самого ключа) — для подсказки при ошибке. */
export function pemKind(raw: string): string {
  const m = /-----BEGIN ([A-Z ]+)-----/.exec(raw);
  return m ? m[1] : 'нет строки BEGIN';
}

export function sign(input: SignInput, privatePem: string): string {
  const s = createSign('SHA256');
  s.update(canonical(input));
  return s.sign(createPrivateKey(normalizePem(privatePem)), 'base64');
}

export function verify(input: SignInput, publicPem: string, signature: string): boolean {
  const v = createVerify('SHA256');
  v.update(canonical(input));
  return v.verify(createPublicKey(normalizePem(publicPem)), signature, 'base64');
}

/** Публичные ключи Finik для проверки вебхуков (https://www.finik.kg/documentation/web-sdk/reference/). */
export const FINIK_PUBLIC_KEYS = {
  prod: `-----BEGIN PUBLIC KEY-----
MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAuF/PUmhMPPidcMxhZBPb
BSGJoSphmCI+h6ru8fG8guAlcPMVlhs+ThTjw2LHABvciwtpj51ebJ4EqhlySPyT
hqSfXI6Jp5dPGJNDguxfocohaz98wvT+WAF86DEglZ8dEsfoumojFUy5sTOBdHEu
g94B4BbrJvjmBa1YIx9Azse4HFlWhzZoYPgyQpArhokeHOHIN2QFzJqeriANO+wV
aUMta2AhRVZHbfyJ36XPhGO6A5FYQWgjzkI65cxZs5LaNFmRx6pjnhjIeVKKgF99
4OoYCzhuR9QmWkPl7tL4Kd68qa/xHLz0Psnuhm0CStWOYUu3J7ZpzRK8GoEXRcr8
tQIDAQAB
-----END PUBLIC KEY-----`,
  beta: `-----BEGIN PUBLIC KEY-----
MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAwlrlKz/8gLWd1ARWGA/8
o3a3Qy8G+hPifyqiPosiTY6nCHovANMIJXk6DH4qAqqZeLu8pLGxudkPbv8dSyG7
F9PZEAryMPzjoB/9P/F6g0W46K/FHDtwTM3YIVvstbEbL19m8yddv/xCT9JPPJTb
LsSTVZq5zCqvKzpupwlGS3Q3oPyLAYe+ZUn4Bx2J1WQrBu3b08fNaR3E8pAkCK27
JqFnP0eFfa817VCtyVKcFHb5ij/D0eUP519Qr/pgn+gsoG63W4pPHN/pKwQUUiAy
uLSHqL5S2yu1dffyMcMVi9E/Q2HCTcez5OvOllgOtkNYHSv9pnrMRuws3u87+hNT
ZwIDAQAB
-----END PUBLIC KEY-----`,
};
