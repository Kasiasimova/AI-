# Сайт Kasi — «Создаю сайты для бизнеса»

Одностраничный сайт с 3D-сценой (Vite + Three.js), документы `/oferta` и `/privacy` на React. Работает без API-ключей.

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
| Переводы на кыргызский и английский | `src/i18n.ts`, короткие подписи 3D-страницы: `build-tools/page.ts`, блок `OWN` |
| Порядок слайдов | `index.html`: `data-f` у раздела говорит, какие 3D-устройства показать |
| 3D-устройства, свет, движение | `src/site/scene.js`, блок «НАСТРОЙКИ» |
| Фото на экранах, фоны и карточки | `public/3d/`: `s` экран, `b` фон, `c` карточки (`_ky`, `_en` на других языках) |
| Цвета и шрифт | `src/site/site.css`, документы: `src/index.css` |
| Оплата и чат-бот | `src/site/pay.ts`, `src/site/chat.ts` |

## Тестовая оплата Stripe (sandbox)

Кнопки «Оплатить» создают тестовую оплату через Stripe Checkout (`api/checkout.ts`).

1. Зарегистрируйтесь на stripe.com и включите тестовый режим (Sandbox / Test mode).
2. В Stripe: Developers → API keys → скопируйте **Secret key** `sk_test_...`.
3. В Vercel: проект → Settings → Environment Variables → добавьте `STRIPE_SECRET_KEY` со значением ключа → Redeploy.
4. Для проверки используйте карту `4242 4242 4242 4242`, любой будущий срок и любой CVC.

Функция принимает только тестовые ключи. Чтобы вернуть кнопки в WhatsApp, поставьте `provider: 'whatsapp'` в `src/content.ts`.

## Уведомление об оплате (Resend)

После успешной оплаты сайт вызывает `/api/notify`: функция проверяет оплату в Stripe и отправляет письмо через Resend.
Клиент также видит кнопку «Сообщить об оплате в WhatsApp» с готовым текстом (услуга, сумма, номер оплаты).

1. Зарегистрируйтесь на https://resend.com, создайте API key (начинается на `re_`).
2. В Vercel → Settings → Environment Variables добавьте:
   - `RESEND_API_KEY` — ключ Resend;
   - `NOTIFY_EMAIL` — почта, куда присылать уведомления. Пока нет своего домена, это должна быть почта, с которой вы зарегистрированы в Resend.
   - `RESEND_FROM` — необязательно, когда подтвердите свой домен в Resend (например `Kasi <pay@ваш-домен>`).
3. Сделайте Redeploy.
