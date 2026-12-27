/*
 * Собирает главную страницу: подставляет в index.html тексты и цены из src/content.ts и src/i18n.ts.
 * Русский текст стоит прямо в странице (его видят поисковики), кыргызский и английский лежат рядом и включаются кнопками.
 */
import type { Plugin } from 'vite';
import { about, contacts, payment, projects, services } from '../src/content.ts';
import { priceOf, texts, type Lang } from '../src/i18n.ts';

const LANGS: Lang[] = ['ru', 'ky', 'en'];
// Четыре вида сайтов совпадают с решениями по смыслу и цене, поэтому своих слайдов у них нет: номер решения → номер вида сайта (с нуля)
const SAME: Record<number, number> = { 2: 1, 9: 3, 15: 4, 18: 2 };
const LANDING = 0;

const OWN = {
  ru: { t20: '20 решений для бизнеса', sample: 'Данные на карточках показаны для примера.', ask: 'Обсудить в WhatsApp', book: 'Записаться в WhatsApp', msg: 'Здравствуйте! Интересует «{}». Расскажите, пожалуйста, с чего начать?', of: '{} из 20', nav: ['Решения', 'Оплата'], owner: 'ИП Сарылбек кызы Касиет', alt: 'Kasi, портрет в очках', cr: ['Авторы фото', 'Иссык-Куль', 'Кель-Суу', 'Сумка', 'Платье', 'Дом', 'Снимки обрезаны. Лицензия, если не указано другое:'] },
  ky: { t20: 'Бизнес үчүн 20 чечим', sample: 'Карточкалардагы маалымат мисал катары көрсөтүлгөн.', ask: 'WhatsApp’та талкуулоо', book: 'WhatsApp аркылуу жазылуу', msg: 'Саламатсызбы! «{}» кызыктырат. Эмнеден баштасак болот?', of: '{} / 20', nav: ['Чечимдер', 'Төлөм'], owner: 'ЖИ Сарылбек кызы Касиет', alt: 'Kasi, көз айнекчен портрет', cr: ['Сүрөттөрдүн авторлору', 'Ысык-Көл', 'Көл-Суу', 'Сумка', 'Көйнөк', 'Үй', 'Сүрөттөр кыркылган. Башкасы көрсөтүлбөсө, лицензия:'] },
  en: { t20: '20 solutions for business', sample: 'The data on the cards is for illustration.', ask: 'Discuss on WhatsApp', book: 'Book on WhatsApp', msg: 'Hello! I’m interested in “{}”. Where do we start?', of: '{} of 20', nav: ['Solutions', 'Payment'], owner: 'Sarylbek kyzy Kasiet, sole proprietor', alt: 'Kasi, portrait in glasses', cr: ['Photo credits', 'Issyk-Kul', 'Kel-Suu', 'Bag', 'Dress', 'House', 'Photos are cropped. Licence unless noted otherwise:'] },
};

const e = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const attr = (s: string) => e(s).replace(/"/g, '&quot;');
const wa = (text: string) => `https://wa.me/${contacts.whatsappNumber}?text=${encodeURIComponent(text)}`;
const waLink = (cls: string, text: string, label: string) => `<a class="${cls}" href="${wa(text)}" target="_blank" rel="noopener noreferrer">${label}</a>`;
type Price = { price: number; priceSom: number };

function values(l: Lang): Record<string, string> {
  const t = texts[l], o = OWN[l], ui = t.ui, n = ui.nav;
  const nb = (s: string) => s.replace(/ /g, '\u00a0');
  const main = (p: Price) => nb(priceOf(p, l));
  const usd = (p: Price) => `$${p.price}`;

  // Кнопка оплаты. На английском оплата в сомах не работает, поэтому кнопка ведёт в WhatsApp
  const pay = (id: string, title: string, p: Price, full = false) => {
    const label = full || payment.prepaymentPercent >= 100 ? ui.pay : ui.prepay(payment.prepaymentPercent);
    return l === 'en'
      ? waLink('ghost', ui.orderMessage(title, ui.from(priceOf(p, l))), e(label))
      : `<button class="ghost" type="button" data-pay="${id}" data-title="${attr(title)}" data-price="${attr(priceOf(p, l))}">${e(label)}</button>`;
  };
  const who = (i: number) => `<p class="who"><b>${ui.forWhom}.</b> ${e(t.services[i].forWhom)}</p>`;

  const systems = t.projects.map((x, i) => {
    const p = projects[i] as Price;
    const cost = l === 'en' ? `<b>${ui.from(usd(p))}</b>` : `<b>${ui.from(main(p))}</b>`;
    return `<section class="sys" id="s${i + 1}" data-f="solo:${i}"><div class="text item"><!--l--><h2>${e(x.title)}</h2><p>${e(x.text)}</p>${i in SAME ? who(SAME[i]) : ''}<ul class="inc">${x.includes.map((y) => `<li>${e(y)}</li>`).join('')}</ul><p class="cost">${cost}</p><p class="term">${ui.term}: ${e(x.term)}</p><div class="go">${waLink('btn', o.msg.replace('{}', x.title), o.ask)}${pay(`system-${i}`, x.title, p)}<span class="count">${o.of.replace('{}', String(i + 1))}</span></div><!--/l--></div></section>`;
  }).join('\n');

  const s = t.services[LANDING], sp = services[LANDING] as Price;
  const landing = `<section class="fm" id="landing" data-f="sites"><div class="text item fmt"><!--l--><h2>${e(s.title)}</h2><p><b>${ui.forWhom}.</b> ${e(s.forWhom)}</p><p><b>${ui.task}.</b> ${e(s.task)}</p><p class="cost"><b>${ui.from(priceOf(sp, l)).replace(/ /g, '\u00a0')}</b></p><div class="go">${waLink('btn', o.msg.replace('{}', s.title), o.ask)}${pay(String(LANDING), s.title, sp)}</div><!--/l--></div></section>`;

  const extra = t.about.extras.map((x, i) => {
    const p = about.extras[i] as Price;
    return `<li><div><h3>${e(x.cta)}</h3><p>${e(x.text)}</p><div class="go">${waLink('btn', x.message, o.book)}${pay(`consult-${i}`, x.cta, p, true)}</div></div><p class="sum">${main(p)}</p></li>`;
  }).join('');

  const nav: [string, string][] = [['systems', o.nav[0]], ['pay', o.nav[1]], ['process', n.process], ['about', n.about], ['contacts', n.contacts]];
  return {
    WA: wa(t.whatsappMessage), NAV: nav.map(([h, x]) => `<a href="#${h}">${x}</a>`).join(''),
    H1: e(t.hero.title), HERO: e(t.hero.text), CTA: e(t.ctaLabel), T20: o.t20, T20P: e(ui.projectsText), SAMPLE: o.sample, SYSTEMS: systems, LANDING: landing,
    PAYT: t.paymentTitle, PAY: t.paymentPoints.map((x) => `<li>${e(x)}</li>`).join(''), PAYN: e(ui.priceNote),
    STEPST: e(ui.processTitle), STEPS: t.steps.map((x) => `<li><h3>${e(x.title)}</h3><p>${e(x.text)}</p></li>`).join(''),
    ABOUTT: e(ui.aboutTitle), ABOUT: t.about.paragraphs.map((x) => `<p>${e(x)}</p>`).join(''), EXTRA: extra, CONT: e(t.contactSection.title), CONTP: e(t.contactSection.text),
    OWNER: o.owner, OFFER: ui.offer, PRIV: ui.privacy, CR: o.cr[0], ...Object.fromEntries([1, 2, 3, 4, 5, 6].map((i) => [`C${i}`, o.cr[i]])), ALT: o.alt,
  };
}

const parts = (html: string) => [...html.matchAll(/<!--l-->([\s\S]*?)<!--\/l-->/g)].map((m) => m[1]);

export function renderPage(template: string): string {
  if (texts.ru.projects.length !== 20) throw new Error('Ожидалось 20 решений: сцена рассчитана на 20 устройств');
  for (const [p, s] of Object.entries(SAME))
    if ((projects[Number(p)] as Price).priceSom !== services[s].priceSom) throw new Error(`Цены решения ${Number(p) + 1} и вида сайта ${s + 1} разошлись: проверьте src/content.ts`);
  // Один проход по шаблону: вставленный текст повторно не сканируется. Иначе ссылка WhatsApp
  // с «…» (в ссылке это %C2%AB) совпадала с меткой %C2% и портилась.
  const fill = (l: Lang) => {
    const v = values(l);
    return template.replace(/%([A-Z0-9]+)%/g, (m, k: string) => (k in v ? v[k] : m));
  };
  const data = Object.fromEntries(LANGS.map((l) => {
    const t = texts[l];
    return [l, { title: t.htmlTitle, desc: t.metaDescription, wa: wa(t.whatsappMessage), alt: OWN[l].alt, html: l === 'ru' ? undefined : parts(fill(l)) }];
  }));
  return fill('ru').replace('%I18N%', () => JSON.stringify(data).replace(/</g, '\\u003c'));
}

export const page = (): Plugin => ({
  name: 'kasi-page',
  transformIndexHtml: { order: 'pre', handler: (html, ctx) => (ctx.path.endsWith('/index.html') ? renderPage(html) : html) },
});
