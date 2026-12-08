import { useEffect, useRef, useState, type FormEvent } from 'react';
import { about, services, whatsappWith } from './content';
import { chatKeywords, priceOf, type ChatTopic, type Lang, type SiteText } from './i18n';
import { useLang } from './lang';

/*
 * Чат-бот на сайте: отвечает на частые вопросы на русском, кыргызском и английском.
 * Ответы берутся из текстов сайта (цены, шаги, оплата), поэтому всегда совпадают с ними.
 * На вопросы, которых бот не знает, он предлагает отправить их Kasi в WhatsApp.
 */

type Link = { label: string; href: string };
type Msg = { from: 'bot' | 'user'; lines: string[]; links?: Link[] };

const TOPICS: ChatTopic[] = ['prices', 'which', 'payment', 'timeline', 'needs', 'consult', 'human'];

function answer(topic: ChatTopic, t: SiteText, lang: Lang): Msg {
  const c = t.chat;
  const kasi: Link = { label: c.writeKasi, href: whatsappWith(t.whatsappMessage) };
  switch (topic) {
    case 'prices':
      return {
        from: 'bot',
        lines: [
          c.pricesIntro,
          ...services.map((s, i) => `• ${t.services[i].title} — ${t.ui.from(priceOf(s, lang))}`),
          c.pricesOutro,
        ],
        links: [kasi],
      };
    case 'which':
      return { from: 'bot', lines: [c.which], links: [kasi] };
    case 'payment':
      return { from: 'bot', lines: t.paymentPoints.map((p, i) => `${i + 1}. ${p}`) };
    case 'timeline':
      return { from: 'bot', lines: [c.timeline], links: [kasi] };
    case 'needs':
      return { from: 'bot', lines: [t.steps[1].text] };
    case 'consult':
      return {
        from: 'bot',
        lines: [
          c.consult,
          ...t.about.extras.map((e, i) => `• ${e.cta} — ${t.ui.perHour(priceOf(about.extras[i], lang))}`),
        ],
        links: t.about.extras.map((e, i) => ({
          label: e.cta,
          href: whatsappWith(e.message || about.extras[i]?.message || t.whatsappMessage),
        })),
      };
    case 'human':
      return { from: 'bot', lines: [c.human], links: [kasi] };
  }
}

/** Ищет тему вопроса по ключевым словам на всех трёх языках */
function detectTopic(text: string): ChatTopic | null {
  const q = text.toLowerCase();
  const words = q.split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  for (const [topic, keys] of chatKeywords) {
    const hit = keys.some((k) =>
      k.length <= 2 ? words.includes(k) : k.length === 3 ? words.some((w) => w.startsWith(k)) : q.includes(k),
    );
    if (hit) {
      return topic;
    }
  }
  return null;
}

function ChatIcon({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z" />
      <path d="M8.5 12h.01M12 12h.01M15.5 12h.01" strokeWidth="2.6" />
    </svg>
  );
}

export default function ChatBot() {
  const { lang, t } = useLang();
  const c = t.chat;
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState('');
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // При смене языка начинаем разговор заново на новом языке
  useEffect(() => {
    setMsgs([{ from: 'bot', lines: [c.greeting] }]);
  }, [lang, c.greeting]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
  }, [msgs, open]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  function ask(topic: ChatTopic) {
    setMsgs((m) => [...m, { from: 'user', lines: [c.topics[topic]] }, answer(topic, t, lang)]);
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    setInput('');
    const topic = detectTopic(text);
    const reply: Msg = topic
      ? answer(topic, t, lang)
      : { from: 'bot', lines: [c.fallback], links: [{ label: c.askInWhatsapp, href: whatsappWith(text) }] };
    setMsgs((m) => [...m, { from: 'user', lines: [text] }, reply]);
  }

  return (
    <>
      {open && (
        <div
          role="dialog"
          aria-label={c.title}
          className="chat-panel fixed bottom-24 right-4 z-50 flex max-h-[min(620px,calc(100dvh-8rem))] w-[min(390px,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-line bg-card shadow-2xl shadow-ink/20 sm:right-6"
        >
          <div className="flex shrink-0 items-center gap-3 bg-deep px-5 py-4 text-white">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-lg font-extrabold text-white">
              {about.name.charAt(0)}
            </div>
            <div className="flex-1">
              <p className="font-extrabold leading-tight">{c.title}</p>
              <p className="text-sm text-white/70">
                <span aria-hidden="true" className="mr-1.5 inline-block h-2 w-2 rounded-full bg-emerald-400 align-middle" />
                {c.subtitle}
              </p>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label={c.close} className="flex h-9 w-9 items-center justify-center rounded-full text-2xl leading-none hover:bg-white/10">
              ×
            </button>
          </div>

          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto bg-canvas px-4 py-4" aria-live="polite">
            {msgs.map((m, i) => (
              <div key={i} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-[15px] leading-relaxed ${
                    m.from === 'user' ? 'rounded-br-md bg-accent text-white' : 'rounded-bl-md border border-line bg-card text-ink'
                  }`}
                >
                  {m.lines.map((line, j) => (
                    <p key={j} className={j ? 'mt-1.5' : ''}>
                      {line}
                    </p>
                  ))}
                  {m.links && (
                    <div className="mt-3 flex flex-col gap-2">
                      {m.links.map((l) => (
                        <a
                          key={l.label}
                          href={l.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center rounded-full bg-accent px-4 py-2 text-sm font-bold text-white transition hover:bg-accent-hover"
                        >
                          {l.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="chat-chips flex shrink-0 gap-2 overflow-x-auto border-t border-line bg-canvas px-3 py-2.5">
            {TOPICS.map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => ask(topic)}
                className="shrink-0 whitespace-nowrap rounded-full border border-accent/40 bg-card px-3.5 py-2 text-sm font-semibold text-accent transition hover:bg-accent hover:text-white"
              >
                {c.topics[topic]}
              </button>
            ))}
          </div>

          <form onSubmit={submit} className="flex shrink-0 items-center gap-2 border-t border-line bg-card p-3">
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={c.placeholder}
              aria-label={c.placeholder}
              maxLength={300}
              className="min-w-0 flex-1 rounded-full border border-line bg-canvas px-4 py-2.5 text-[16px] text-ink outline-none placeholder:text-ink-muted focus:border-accent"
            />
            <button
              type="submit"
              aria-label={c.send}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-white transition hover:bg-accent-hover"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-5 w-5">
                <path d="M3.4 20.4 21 12 3.4 3.6l-.01 6.53L15 12 3.39 13.87z" />
              </svg>
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? c.close : c.open}
        className="chat-launcher fixed bottom-5 right-4 z-50 flex h-14 items-center gap-2 rounded-full bg-accent px-4 font-bold text-white shadow-xl shadow-ink/25 transition hover:bg-accent-hover sm:right-6 sm:px-5"
      >
        {open ? <span className="w-6 text-center text-3xl leading-none">×</span> : <ChatIcon />}
        <span className="hidden sm:inline">{open ? c.close : c.title}</span>
      </button>
    </>
  );
}
