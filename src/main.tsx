import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Просмотр вариантов оформления: ?theme=burgundy | green | dark | light | warm | lavender | mono | ocean | blush
const themeParam = new URLSearchParams(window.location.search).get('theme');
if (themeParam) document.documentElement.dataset.theme = themeParam;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
