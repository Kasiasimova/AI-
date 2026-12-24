import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { LegalPage, legalKindFromPath } from './Legal.tsx';
import './index.css';

// Страницы /oferta и /privacy. Главная страница: index.html и src/site/.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LegalPage kind={legalKindFromPath(window.location.pathname) ?? 'oferta'} />
  </StrictMode>,
);
