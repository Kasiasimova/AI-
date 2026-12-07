# Сайт Kasi — «Создаю сайты для бизнеса»

Одностраничный сайт на React + Vite + Tailwind. Работает без API-ключей.

## Как открыть сайт на компьютере

1. Установите [Node.js](https://nodejs.org) (версия 20 или новее).
2. В папке проекта выполните в терминале:
   ```
   npm install
   npm run dev
   ```
3. Откройте в браузере http://localhost:3000

Готовая версия для публикации собирается командой `npm run build` в папку `dist/`.

## Где что менять

| Что | Где |
|---|---|
| Все тексты, WhatsApp, готовое сообщение, Instagram | `src/content.ts` |
| Цены услуг и процент оплаты (100% или предоплата) | `src/content.ts`: поле `price` у услуг и блок `payment` |
| Ссылка на оплату Finik | `src/content.ts`: `payment.finikPaymentUrl` (пока пусто — кнопки ведут в WhatsApp) |
| Работы в портфолио | `src/content.ts`, список `portfolio` (пока пустой — раздел скрыт) |
| Картинки работ | папка `public/portfolio/` |
| Ваше фото | положите в `public/` и впишите путь в `about.photo` в `src/content.ts` |
| Цвета и шрифт | `src/index.css`, блок `@theme` |
| Расположение блоков | `src/App.tsx` |

## Тестовая оплата Stripe (sandbox)

Кнопки «Оплатить» создают тестовую оплату через Stripe Checkout (`api/checkout.ts`).

1. Зарегистрируйтесь на stripe.com и включите тестовый режим (Sandbox / Test mode).
2. В Stripe: Developers → API keys → скопируйте **Secret key** `sk_test_...`.
3. В Vercel: проект → Settings → Environment Variables → добавьте `STRIPE_SECRET_KEY` со значением ключа → Redeploy.
4. Ключ подхватывается только новой сборкой: после добавления сделайте Redeploy или любой новый коммит в main.
4. Для проверки используйте карту `4242 4242 4242 4242`, любой будущий срок и любой CVC.

Функция принимает только тестовые ключи. Чтобы вернуть кнопки в WhatsApp, поставьте `provider: 'whatsapp'` в `src/content.ts`.
