import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { detectLang, texts, type Lang, type SiteText } from './i18n';

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: SiteText };

const LangContext = createContext<Ctx>({ lang: 'ru', setLang: () => {}, t: texts.ru });

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(detectLang);
  const t = texts[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.htmlTitle;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.metaDescription);
    try {
      localStorage.setItem('lang', lang);
    } catch {
      /* ignore */
    }
  }, [lang, t]);

  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
