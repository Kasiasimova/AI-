import { detectLang, type Lang } from '../i18n.ts';

/*
 * Языки: русский стоит в самой странице, кыргызский и английский подставляются из блока #i18n.
 * Выбор: ?lang=ru|kg|en, потом сохранённый, потом язык браузера.
 */
type Page = { title: string; desc: string; wa: string; alt: string; html: string[] };
const pages = JSON.parse(document.getElementById('i18n')!.textContent!) as Record<Lang, Page>;

const blocks: HTMLElement[] = [];
const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_COMMENT);
while (walker.nextNode()) if ((walker.currentNode as Comment).data === 'l') blocks.push(walker.currentNode.parentElement!);
pages.ru.html = blocks.map((x) => x.innerHTML);

export const currentLang = () => document.documentElement.lang as Lang;

function apply(l: Lang) {
  if (l === currentLang()) return;
  // посетитель остаётся на том же слайде, даже если текст стал длиннее
  const at = [...document.querySelectorAll('main section,#about')].filter((x) => x.getBoundingClientRect().top <= 80).pop();
  const y = at?.getBoundingClientRect().top ?? 0;
  const t = pages[l];
  document.documentElement.lang = l;
  blocks.forEach((x, i) => (x.innerHTML = t.html[i]));
  document.title = t.title;
  document.querySelector<HTMLMetaElement>('meta[name=description]')!.content = t.desc;
  document.querySelector<HTMLAnchorElement>('#wa')!.href = t.wa;
  document.querySelector<HTMLImageElement>('#me')!.alt = t.alt;
  document.querySelectorAll<HTMLElement>('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
  if (at && scrollY > 0) scrollBy({ top: at.getBoundingClientRect().top - y, behavior: 'instant' });
  dispatchEvent(new Event('sitelang'));
}

document.querySelectorAll<HTMLElement>('[data-lang]').forEach((b) => {
  b.onclick = () => {
    try {
      localStorage.setItem('lang', b.dataset.lang!);
    } catch {
      /* ignore */
    }
    apply(b.dataset.lang as Lang);
  };
});
apply(detectLang());
