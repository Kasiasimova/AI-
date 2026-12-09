import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { LangProvider } from './lang.tsx';
import { LegalPage, legalKindFromPath } from './Legal.tsx';
import './index.css';

// Просмотр вариантов оформления: ?theme=sunset | burgundy | green | dark | light | warm | lavender | mono | ocean | blush
const themeParam = new URLSearchParams(window.location.search).get('theme');
if (themeParam) document.documentElement.dataset.theme = themeParam;

// Светлая/тёмная тема: сохранённый выбор посетителя или настройка телефона
try {
  const saved = localStorage.getItem('mode');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.dataset.mode = saved ?? (prefersDark ? 'dark' : 'light');
} catch {
  document.documentElement.dataset.mode = 'light';
}

const legalKind = legalKindFromPath(window.location.pathname);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {legalKind ? (
      <LegalPage kind={legalKind} />
    ) : (
      <LangProvider>
        <App />
      </LangProvider>
    )}
  </StrictMode>
);
