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
| Цены услуг и процент предоплаты | `src/content.ts`: поле `price` у услуг и блок `payment` |
| Ссылка на оплату Finik | `src/content.ts`: `payment.finikPaymentUrl` (пока пусто — кнопки ведут в WhatsApp) |
| Работы в портфолио | `src/content.ts`, список `portfolio` (пока пустой — раздел скрыт) |
| Картинки работ | папка `public/portfolio/` |
| Ваше фото | положите в `public/` и впишите путь в `about.photo` в `src/content.ts` |
| Цвета и шрифт | `src/index.css`, блок `@theme` |
| Расположение блоков | `src/App.tsx` |
