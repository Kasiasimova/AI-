import { about, services, whatsappWith } from '../content.ts';
import { chatKeywords, priceOf, texts, type ChatTopic } from '../i18n.ts';
import { h, icon, outLink } from './dom.ts';
import { currentLang } from './lang.ts';

/*
 * Чат-бот: отвечает на частые вопросы на трёх языках. Ответы берутся из текстов сайта,
 * поэтому всегда совпадают с ними. Незнакомый вопрос предлагает отправить Kasi в WhatsApp.
 */
type Link = [label: string, href: string];
type Answer = { lines: string[]; links?: Link[] };
const TOPICS: ChatTopic[] = ['prices', 'which', 'payment', 'timeline', 'needs', 'consult', 'human'];

function answer(topic: ChatTopic): Answer {
  const lang = currentLang(), t = texts[lang], c = t.chat;
  const kasi: Link[] = [[c.writeKasi, whatsappWith(t.whatsappMessage)]];
  switch (topic) {
    case 'prices':
      return { lines: [c.pricesIntro, ...services.map((s, i) => `• ${t.services[i].title}: ${t.ui.from(priceOf(s, lang))}`), c.pricesOutro], links: kasi };
    case 'which':
      return { lines: [c.which], links: kasi };
    case 'payment':
      return { lines: t.paymentPoints.map((p, i) => `${i + 1}. ${p}`) };
    case 'timeline':
      return { lines: [c.timeline], links: kasi };
    case 'needs':
      return { lines: [t.steps[1].text] };
    case 'consult':
      return {
        lines: [c.consult, ...t.about.extras.map((e, i) => `• ${e.cta}: ${t.ui.perHour(priceOf(about.extras[i], lang))}`)],
        links: t.about.extras.map((e, i) => [e.cta, whatsappWith(e.message || about.extras[i].message)]),
      };
    case 'human':
      return { lines: [c.human], links: kasi };
  }
}

/** Ищет тему вопроса по ключевым словам на всех трёх языках */
function detectTopic(text: string): ChatTopic | null {
  const q = text.toLowerCase(), words = q.split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  for (const [topic, keys] of chatKeywords)
    if (keys.some((k) => (k.length <= 2 ? words.includes(k) : k.length === 3 ? words.some((w) => w.startsWith(k)) : q.includes(k)))) return topic;
  return null;
}

const label = h('span');
const launcher = h('button', { type: 'button', class: 'chat-open', 'aria-expanded': 'false' }, icon('<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01"/>'), label);
const title = h('b'), subtitle = h('small'), close = h('button', { type: 'button', class: 'x' }, '×');
const log = h('div', { class: 'chat-log', 'aria-live': 'polite' }), topics = h('div', { class: 'chat-topics' });
const input = h('input', { maxlength: '300' }), send = h('button', { type: 'submit' }, icon('<path d="M3.4 20.4 21 12 3.4 3.6l-.01 6.53L15 12 3.39 13.87z"/>', true));
const form = h('form', {}, input, send);
const panel = h('div', { class: 'chat', role: 'dialog' }, h('div', { class: 'chat-head' }, h('div', {}, title, subtitle), close), log, topics, form);
panel.hidden = true;

function say({ lines, links = [] }: Answer, mine = false) {
  log.append(h('div', { class: mine ? 'msg me' : 'msg' }, ...lines.map((x) => h('p', {}, x)), ...links.map(([text, href]) => outLink('btn', href, text))));
  log.scrollTo({ top: log.scrollHeight, behavior: 'smooth' });
}

function toggle(open: boolean) {
  panel.hidden = !open;
  launcher.setAttribute('aria-expanded', String(open));
  if (open) input.focus({ preventScroll: true });
  else launcher.focus({ preventScroll: true });
}

/** При смене языка разговор начинается заново */
function translate() {
  const c = texts[currentLang()].chat;
  label.textContent = title.textContent = c.title;
  subtitle.textContent = c.subtitle;
  input.placeholder = c.placeholder;
  launcher.setAttribute('aria-label', c.open);
  panel.setAttribute('aria-label', c.title);
  close.setAttribute('aria-label', c.close);
  input.setAttribute('aria-label', c.placeholder);
  send.setAttribute('aria-label', c.send);
  log.replaceChildren();
  say({ lines: [c.greeting] });
  topics.replaceChildren(...TOPICS.map((topic) => {
    const b = h('button', { type: 'button' }, c.topics[topic]);
    b.onclick = () => {
      say({ lines: [c.topics[topic]] }, true);
      say(answer(topic));
    };
    return b;
  }));
}

launcher.onclick = () => toggle(panel.hidden === true);
close.onclick = () => toggle(false);
addEventListener('keydown', (e) => e.key === 'Escape' && !panel.hidden && toggle(false));
form.onsubmit = (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  input.value = '';
  const topic = detectTopic(text), c = texts[currentLang()].chat;
  say({ lines: [text] }, true);
  say(topic ? answer(topic) : { lines: [c.fallback], links: [[c.askInWhatsapp, whatsappWith(text)]] });
};
addEventListener('sitelang', translate);
translate();
document.body.append(launcher, panel);
