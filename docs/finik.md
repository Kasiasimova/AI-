# Оплата Finik

Кнопка «Оплатить» вызывает `api/finik-pay.ts`. Сервер берёт цену услуги из `src/content.ts` и создаёт платёж в Finik (Web SDK). Если Finik недоступен, кнопка показывает QR.

Переменные в Vercel (Settings → Environment Variables):

| Переменная | Production | Preview (тест) |
|---|---|---|
| `FINIK_API_KEY` | боевой API-ключ | тестовый API-ключ |
| `FINIK_ACCOUNT_ID` | боевой Account ID | тестовый Account ID |
| `FINIK_PRIVATE_KEY` | текст `finik_prod_private.pem` | текст `finik_private.pem` |
| `FINIK_ENV` | не задаётся | `beta` |

После изменения переменных нужен Redeploy: Vercel → Deployments → верхняя строка Production → ⋯ → Redeploy. Если Vercel пишет, что есть более свежее развертывание, выберите в списке самое новое.

Ключи создаются на странице `/finik-keys.html` (тест) или `/finik-keys.html?prod` (боевые). Публичный ключ отправляется в Finik, приватный вставляется только в Vercel.

## Частые ошибки

- `An invalid signature is provided`: приватный ключ в Vercel не из той пары, что публичный ключ, отправленный в Finik.
- `sign-failed` с `keyType: PUBLIC KEY`: в `FINIK_PRIVATE_KEY` вставлен публичный ключ. Нужен текст из файла `*_private.pem`.
