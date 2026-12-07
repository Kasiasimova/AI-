import { useEffect, useState, type ReactNode } from 'react';
import {
  about,
  contactSection,
  contacts,
  ctaLabel,
  features,
  hero,
  payment,
  portfolio,
  services,
  steps,
  whatsappUrl,
  whatsappWith,
} from './content';

const formatSom = (n: number) => `${payment.currency}${n.toLocaleString('en-US')}`;

function prepaymentLink(serviceTitle: string, price: number) {
  if (payment.provider === 'finik-link' && payment.finikPaymentUrl) return payment.finikPaymentUrl;
  const prepay = Math.round((price * payment.prepaymentPercent) / 100);
  return whatsappWith(
    `Здравствуйте! Хочу заказать «${serviceTitle}» (от ${formatSom(price)}). ${payment.prepaymentPercent >= 100 ? '' : `Хочу внести предоплату ${payment.prepaymentPercent}% (от ${formatSom(prepay)}). `}Подскажите, пожалуйста, как оплатить?`,
  );
}

function WhatsAppIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.91A9.86 9.86 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24a8.2 8.2 0 0 1 8.24 8.25c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.13-.56-1.35-.76-1.84-.2-.48-.41-.42-.56-.43h-.48a.92.92 0 0 0-.66.31c-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.6.19 1.14.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.14-1.18-.06-.11-.22-.17-.47-.29Z" />
    </svg>
  );
}

function InstagramIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function WhatsAppButton({ size = 'lg', label = ctaLabel }: { size?: 'lg' | 'sm'; label?: string }) {
  const sizing =
    size === 'lg'
      ? 'w-full sm:w-auto px-7 py-4 text-base sm:text-lg'
      : 'px-4 py-2.5 text-sm';
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2.5 rounded-full bg-accent font-bold text-white shadow-sm transition hover:bg-accent-hover focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent ${sizing}`}
    >
      <WhatsAppIcon className={size === 'lg' ? 'h-6 w-6' : 'h-5 w-5'} />
      {label}
    </a>
  );
}

function InstagramLink({ className = '' }: { className?: string }) {
  return (
    <a
      href={contacts.instagramUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full border border-line bg-card px-6 py-3.5 font-semibold text-ink transition hover:border-ink ${className}`}
    >
      <InstagramIcon />
      Instagram {contacts.instagramHandle}
    </a>
  );
}

function Section({
  id,
  label,
  title,
  children,
  className = '',
}: {
  id: string;
  label: string;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`scroll-mt-20 px-5 py-16 sm:px-8 sm:py-24 ${className}`}>
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-bold uppercase tracking-[0.14em] text-accent">{label}</p>
        <h2 className="mt-3 max-w-3xl text-3xl font-extrabold leading-tight sm:text-5xl">{title}</h2>
        <div className="mt-10 sm:mt-14">{children}</div>
      </div>
    </section>
  );
}

function PrepayButton({ index, title, price }: { index: number; title: string; price: number }) {
  const [state, setState] = useState<'idle' | 'loading' | 'error'>('idle');
  const [error, setError] = useState('');
  const className =
    'mt-5 inline-flex w-full items-center justify-center rounded-full border-2 border-accent px-5 py-3 font-bold text-accent transition hover:bg-accent hover:text-white disabled:opacity-60';
  const label = payment.prepaymentPercent >= 100 ? 'Оплатить' : `Внести предоплату ${payment.prepaymentPercent}%`;

  if (payment.provider !== 'stripe-test') {
    return (
      <a href={prepaymentLink(title, price)} target="_blank" rel="noopener noreferrer" className={className}>
        {label}
      </a>
    );
  }

  async function pay() {
    setState('loading');
    setError('');
    try {
      const r = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ service: index }),
      });
      const data = (await r.json().catch(() => ({}))) as { url?: string; error?: string };
      if (!r.ok || !data.url) throw new Error(data.error || 'Не удалось открыть оплату.');
      window.location.href = data.url;
    } catch (e) {
      setState('error');
      setError(e instanceof Error ? e.message : 'Не удалось открыть оплату.');
    }
  }

  return (
    <>
      <button type="button" onClick={pay} disabled={state === 'loading'} className={className}>
        {state === 'loading' ? 'Открываю оплату…' : label}
      </button>
      {state === 'error' && (
        <p role="alert" className="mt-2 text-sm text-red-700">
          {error}{' '}
          <a href={prepaymentLink(title, price)} target="_blank" rel="noopener noreferrer" className="underline">
            Написать в WhatsApp
          </a>
        </p>
      )}
    </>
  );
}

function PaymentNotice() {
  const params = new URLSearchParams(window.location.search);
  const status = params.get('payment');
  const sessionId = params.get('session_id');
  const [open, setOpen] = useState(status === 'success' || status === 'cancel');
  const [paid, setPaid] = useState<{ service: string; amount: string; shortId: string } | null>(null);
  const ok = status === 'success';

  useEffect(() => {
    if (!ok || !sessionId) return;
    fetch('/api/notify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ session_id: sessionId }),
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d?.ok && setPaid({ service: d.service, amount: d.amount, shortId: d.shortId }))
      .catch(() => {});
  }, [ok, sessionId]);

  if (!open) return null;
  const waText = paid
    ? `Здравствуйте! Я оплатил(а) «${paid.service}» (${paid.amount}). Номер оплаты: …${paid.shortId}. Давайте обсудим детали проекта.`
    : 'Здравствуйте! Я оплатил(а) услугу на сайте. Давайте обсудим детали проекта.';
  return (
    <div
      role="status"
      className={`fixed inset-x-4 bottom-4 z-40 mx-auto flex max-w-xl items-start gap-4 rounded-2xl p-5 shadow-xl sm:inset-x-auto sm:left-1/2 sm:w-full sm:-translate-x-1/2 ${ok ? 'bg-accent text-white' : 'bg-deep text-white'}`}
    >
      <div className="flex-1 leading-relaxed">
        <p>
          {ok
            ? 'Спасибо! Оплата получена. Отправьте мне сообщение в WhatsApp, чтобы начать работу над проектом.'
            : 'Оплата отменена. Если остались вопросы — напишите мне в WhatsApp.'}
        </p>
        <a
          href={ok ? whatsappWith(waText) : whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-semibold text-ink"
        >
          {ok ? 'Сообщить об оплате в WhatsApp' : 'Написать в WhatsApp'}
        </a>
      </div>
      <button type="button" onClick={() => setOpen(false)} aria-label="Закрыть" className="text-2xl leading-none">
        ×
      </button>
    </div>
  );
}

function RotatingWord({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = window.setInterval(() => setI((v) => (v + 1) % words.length), 2200);
    return () => window.clearInterval(t);
  }, [words.length]);
  return (
    <span key={i} className="rotating-word">
      {words[i]}
    </span>
  );
}

/** Переключатель светлой и тёмной темы */
function ModeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.dataset.mode === 'dark');
  useEffect(() => {
    document.documentElement.dataset.mode = dark ? 'dark' : 'light';
    try {
      localStorage.setItem('mode', dark ? 'dark' : 'light');
    } catch {
      /* ignore */
    }
  }, [dark]);
  return (
    <button
      type="button"
      onClick={() => setDark((v) => !v)}
      aria-label={dark ? 'Включить светлую тему' : 'Включить тёмную тему'}
      title={dark ? 'Светлая тема' : 'Тёмная тема'}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-card text-lg transition hover:border-ink"
    >
      <span aria-hidden="true">{dark ? '☀' : '☾'}</span>
    </button>
  );
}

/** Последние два слова заголовка выделяются цветом */
function highlightTail(title: string) {
  const words = title.split(' ');
  if (words.length < 3) return title;
  return (
    <>
      {words.slice(0, -2).join(' ')} <span className="hl">{words.slice(-2).join(' ')}</span>
    </>
  );
}

const marqueeItems = [
  'Лендинги',
  'Сайты услуг',
  'Сайты-визитки',
  'Интернет-магазины',
  'Сайты для туризма',
  'Удобно с телефона',
  'Кнопка WhatsApp',
  'Ссылка в Instagram',
  'Понятные тексты',
];

function Marquee() {
  const row = marqueeItems.map((item) => (
    <span key={item} className="flex items-center gap-6 whitespace-nowrap">
      {item}
      <span aria-hidden="true" className="marquee-star">✦</span>
    </span>
  ));
  return (
    <div className="marquee overflow-hidden py-4 text-lg font-bold sm:text-xl" aria-label={marqueeItems.join(', ')}>
      <div className="marquee-track flex w-max gap-6" aria-hidden="true">
        {row}
        {row}
      </div>
    </div>
  );
}

/** Плавное появление блоков при прокрутке */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

export default function App() {
  useReveal();
  const [menuOpen, setMenuOpen] = useState(false);
  const hasPortfolio = portfolio.length > 0;

  const nav = [
    { href: '#services', label: 'Услуги' },
    ...(hasPortfolio ? [{ href: '#portfolio', label: 'Работы' }] : []),
    { href: '#process', label: 'Как работаем' },
    { href: '#about', label: 'Обо мне' },
    { href: '#contacts', label: 'Контакты' },
  ];

  return (
    <div className="min-h-screen bg-canvas text-ink">
      {/* Шапка */}
      <header className="sticky top-0 z-30 border-b border-line/70 bg-canvas/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <a href="#top" className="text-lg font-extrabold tracking-tight">
            {contacts.instagramHandle.replace('@', '')}
          </a>
          <nav className="hidden items-center gap-7 text-[15px] font-semibold text-ink-muted md:flex">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="transition hover:text-ink">
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <ModeToggle />
            <WhatsAppButton size="sm" label="WhatsApp" />
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-card md:hidden"
            >
              <span className="relative block h-3 w-4">
                <span
                  className={`absolute left-0 top-0 h-0.5 w-4 bg-ink transition ${menuOpen ? 'translate-y-[5px] rotate-45' : ''}`}
                />
                <span
                  className={`absolute bottom-0 left-0 h-0.5 w-4 bg-ink transition ${menuOpen ? '-translate-y-[5px] -rotate-45' : ''}`}
                />
              </span>
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav id="mobile-menu" className="border-t border-line bg-canvas px-5 pb-5 md:hidden">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="block border-b border-line/70 py-4 text-lg font-semibold"
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main id="top">
        {/* 1. Первый экран */}
        <section className="hero-bright relative overflow-hidden px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-20">
          <div aria-hidden="true" className="hero-orb hero-orb-1" />
          <div aria-hidden="true" className="hero-orb hero-orb-2" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.25fr_1fr]">
            <div className="hero-rise">
              <p className="hero-eyebrow inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-bold">
                <span aria-hidden="true" className="hero-dot" />
                <span className="sr-only">{hero.eyebrow}</span>
                <span aria-hidden="true">
                  Сайты для <RotatingWord words={hero.rotating} />
                </span>
              </p>
              <h1 className="mt-6 text-[2.75rem] font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
                {highlightTail(hero.title)}
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted sm:text-xl">{hero.text}</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <WhatsAppButton />
              </div>
              <p className="mt-4 text-[15px] text-ink-muted">{hero.note}</p>
            </div>

            {/* Карточка-меню: услуги с ценами и быстрые кнопки связи */}
            <div className="hero-rise hero-rise-2 relative mx-auto w-full max-w-md">
              <div aria-hidden="true" className="hero-card-glow absolute -inset-4 rounded-[2.75rem] sm:-inset-6" />
              <div className="glass relative rounded-[2rem] border border-line bg-card p-5 shadow-xl shadow-ink/5 sm:p-6">
                <p className="text-sm font-bold uppercase tracking-[0.14em] text-accent">Выберите формат</p>
                <ul className="mt-4 space-y-2.5">
                  {services.map((service, i) => (
                    <li key={service.title}>
                      <a
                        href={`#service-${i}`}
                        className="group flex items-center justify-between gap-4 rounded-2xl bg-surface px-4 py-3.5 transition hover:bg-accent-soft focus-visible:outline-2 focus-visible:outline-accent"
                      >
                        <span>
                          <span className="block font-bold leading-snug">{service.title}</span>
                          <span className="mt-0.5 block text-[15px] text-ink-muted">от {formatSom(service.price)}</span>
                        </span>
                        <span
                          aria-hidden="true"
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-card text-lg text-accent transition group-hover:bg-accent group-hover:text-white"
                        >
                          →
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 grid gap-2.5">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3.5 font-bold text-white transition hover:bg-accent-hover"
                  >
                    <WhatsAppIcon />
                    Написать в WhatsApp
                  </a>
                  <a
                    href={contacts.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-line px-5 py-3 font-semibold transition hover:border-ink"
                  >
                    <InstagramIcon />
                    {contacts.instagramHandle}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Marquee />

        {/* 2. Услуги */}
        <Section id="services" label="Услуги" title="Какой сайт я могу сделать для вас" className="bg-card">
          <div className="bento grid gap-5 md:grid-cols-3">
            {services.map((service, i) =>
              'wide' in service && service.wide ? null : (
              <article key={service.title} id={`service-${i}`} className="reveal lift scroll-mt-24 flex flex-col rounded-3xl border border-line bg-canvas p-6 sm:p-8">
                <span className="text-sm font-bold text-accent">0{i + 1}</span>
                <h3 className="mt-3 text-2xl font-extrabold leading-snug">{service.title}</h3>
                <p className="mt-5 text-sm font-bold uppercase tracking-wider text-ink-muted">Кому подходит</p>
                <p className="mt-1.5 text-[17px] leading-relaxed">{service.forWhom}</p>
                <p className="mt-5 text-sm font-bold uppercase tracking-wider text-ink-muted">Какую задачу решает</p>
                <p className="mt-1.5 text-[17px] leading-relaxed">{service.task}</p>
                <div className="mt-auto pt-7">
                  <div className="border-t border-line pt-5">
                    <p className="text-sm font-semibold text-ink-muted">Стоимость</p>
                    <p className="mt-1 text-3xl font-extrabold">от {formatSom(service.price)}</p>
                    {payment.prepaymentPercent < 100 && (
                      <p className="mt-1 text-[15px] text-ink-muted">
                        Предоплата {payment.prepaymentPercent}% — от{' '}
                        {formatSom(Math.round((service.price * payment.prepaymentPercent) / 100))}
                      </p>
                    )}
                  </div>
                  <PrepayButton index={i} title={service.title} price={service.price} />
                </div>
              </article>
            ))}
            {services.map((service, i) =>
              'wide' in service && service.wide ? (
                <article key={service.title} id={`service-${i}`} className="reveal lift scroll-mt-24 rounded-3xl border border-line bg-canvas p-6 sm:p-8 md:col-span-3">
                  <div className={`grid gap-6 md:items-end md:gap-10 ${'image' in service && service.image ? 'md:grid-cols-[220px_1.1fr_1.4fr_auto]' : 'md:grid-cols-[1.1fr_1.4fr_auto]'}`}>
                    {'image' in service && service.image && (
                      <img
                        src={service.image}
                        alt={service.imageAlt}
                        loading="lazy"
                        className="aspect-[4/3] w-full rounded-2xl object-cover md:aspect-square md:self-stretch md:h-full"
                      />
                    )}
                    <div>
                      <span className="text-sm font-bold text-accent">0{i + 1}</span>
                      <h3 className="mt-3 text-2xl font-extrabold leading-snug sm:text-3xl">{service.title}</h3>
                      <p className="mt-5 text-sm font-bold uppercase tracking-wider text-ink-muted">Кому подходит</p>
                      <p className="mt-1.5 text-[17px] leading-relaxed">{service.forWhom}</p>
                    </div>
                    <div>
                      <p className="text-sm font-bold uppercase tracking-wider text-ink-muted">Какую задачу решает</p>
                      <p className="mt-1.5 text-[17px] leading-relaxed">{service.task}</p>
                    </div>
                    <div className="border-t border-line pt-5 md:min-w-56 md:border-l md:border-t-0 md:pl-8 md:pt-0">
                      <p className="text-sm font-semibold text-ink-muted">Стоимость</p>
                      <p className="mt-1 text-3xl font-extrabold">от {formatSom(service.price)}</p>
                      <PrepayButton index={i} title={service.title} price={service.price} />
                    </div>
                  </div>
                </article>
              ) : null,
            )}
            {features.map((f, i) => (
              <div key={f.title} className={`reveal lift bento-tile bento-tile-${i} rounded-3xl p-6 sm:p-7`}>
                <p className="text-xl font-extrabold">{f.title}</p>
                <p className="mt-2 leading-relaxed opacity-85">{f.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 rounded-3xl border border-line bg-canvas p-6 sm:p-8">
            <h3 className="text-2xl font-extrabold">{payment.title}</h3>
            <ol className="mt-5 grid gap-4 md:grid-cols-3">
              {payment.points.map((point, i) => (
                <li key={point} className="flex gap-3 text-[17px] leading-relaxed">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent-soft font-extrabold text-accent">
                    {i + 1}
                  </span>
                  {point}
                </li>
              ))}
            </ol>
            <p className="mt-5 text-[15px] text-ink-muted">
              Цены указаны «от»: точная стоимость зависит от объёма работы и того, какие материалы у вас уже есть.
            </p>
          </div>
          <div className="mt-5 flex flex-col items-start gap-3 rounded-3xl bg-accent-soft p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <p className="text-lg font-semibold">Не уверены, что выбрать? Напишите — подскажу.</p>
            <WhatsAppButton />
          </div>
        </Section>

        {/* 3. Портфолио — появляется автоматически, когда в content.ts есть работы */}
        {hasPortfolio && (
          <Section id="portfolio" label="Портфолио" title="Мои работы">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {portfolio.map((item) => {
                const card = (
                  <>
                    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface">
                      {item.image && (
                        <img src={item.image} alt={item.title} loading="lazy" className="h-full w-full object-cover" />
                      )}
                      {item.study && (
                        <span className="absolute left-3 top-3 rounded-full bg-card/95 px-3 py-1 text-xs font-bold text-ink">
                          Учебный проект
                        </span>
                      )}
                    </div>
                    <h3 className="mt-4 text-xl font-extrabold">{item.title}</h3>
                    <p className="mt-2 leading-relaxed text-ink-muted">{item.description}</p>
                    {item.link && <p className="mt-3 font-semibold text-accent">Открыть сайт →</p>}
                  </>
                );
                return item.link ? (
                  <a key={item.title} href={item.link} target="_blank" rel="noopener noreferrer" className="group block">
                    {card}
                  </a>
                ) : (
                  <article key={item.title}>{card}</article>
                );
              })}
            </div>
          </Section>
        )}

        {/* 4. Как проходит работа */}
        <Section
          id="process"
          label="Как проходит работа"
          title="Пять понятных шагов от идеи до готового сайта"
          className={hasPortfolio ? 'bg-card' : ''}
        >
          <ol className="grid gap-4 lg:grid-cols-5 lg:gap-5">
            {steps.map((step, i) => (
              <li key={step.title} className="reveal lift flex gap-4 rounded-3xl border border-line bg-card p-6 lg:flex-col">
                <span className="num-grad flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-lg font-extrabold text-white">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-xl font-extrabold leading-snug">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-muted">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        {/* 5. Обо мне */}
        <Section
          id="about"
          label="Обо мне"
          title="Делаю сайты, которые понятны вашим клиентам"
          className={hasPortfolio ? '' : 'bg-card'}
        >
          <div className="grid gap-10 lg:grid-cols-[340px_1fr] lg:gap-16">
            <div className="self-start overflow-hidden rounded-3xl border border-line bg-canvas">
              {about.photo && (
                <figure className="relative">
                  <div className="relative overflow-hidden">
                    <img src={about.photo} alt={about.photoAlt} loading="lazy" className="aspect-[4/5] w-full object-cover" />
                    {about.photoCaption && <div aria-hidden="true" className="bts-shade absolute inset-0" />}
                    {about.photoCaption && (
                      <figcaption className="absolute inset-x-0 bottom-0 p-4 text-[15px] font-semibold leading-snug text-white">
                        {about.photoCaption}
                      </figcaption>
                    )}
                  </div>
                </figure>
              )}
              {(
                <div className="flex items-center gap-5 p-6 lg:p-7">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-accent text-2xl font-extrabold text-white">
                    {about.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-2xl font-extrabold">{about.name}</p>
                    <p className="mt-1 text-ink-muted">Создаю сайты для бизнеса</p>
                    <a
                      href={contacts.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 font-semibold text-accent hover:underline"
                    >
                      <InstagramIcon className="h-4 w-4" />
                      {contacts.instagramHandle}
                    </a>
                  </div>
                </div>
              )}
            </div>
            <div>
              <div className="space-y-5 text-lg leading-relaxed sm:text-xl">
                {about.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <p className="mt-10 text-sm font-bold uppercase tracking-wider text-ink-muted">{about.extrasTitle}</p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {about.extras.map((extra) => (
                  <div key={extra.title} className="lift flex flex-col overflow-hidden rounded-2xl bg-surface p-5">
                    {'image' in extra && extra.image ? (
                      <img
                        src={extra.image}
                        alt={extra.imageAlt}
                        loading="lazy"
                        className="-mx-5 -mt-5 mb-5 aspect-[16/10] w-[calc(100%+2.5rem)] max-w-none object-cover"
                      />
                    ) : (
                      <div
                        aria-hidden="true"
                        className="ai-visual -mx-5 -mt-5 mb-5 flex aspect-[16/10] w-[calc(100%+2.5rem)] max-w-none items-center justify-center"
                      >
                        <span className="font-display text-6xl font-extrabold">AI ✦</span>
                      </div>
                    )}
                    <p className="text-lg font-extrabold">{extra.title}</p>
                    <p className="mt-1.5 flex-1 leading-relaxed text-ink-muted">{extra.text}</p>
                    <a
                      href={whatsappWith(extra.message)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center justify-center gap-2 self-start rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      {extra.cta}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Section>

        {/* 6. Контакты */}
        <section id="contacts" className="scroll-mt-20 px-5 py-16 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-6xl contact-bright relative overflow-hidden rounded-[2rem] bg-deep px-6 py-12 text-center text-white sm:px-12 sm:py-20">
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-accent-light">Контакты</p>
            <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-extrabold leading-tight sm:text-5xl">
              {contactSection.title}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/75">{contactSection.text}</p>
            <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <WhatsAppButton />
              <InstagramLink />
            </div>
          </div>
        </section>
      </main>

      <PaymentNotice />
      {payment.provider === 'stripe-test' && (
        <p className="pb-4 text-center text-xs text-ink-muted">
          Тестовый режим оплаты Stripe: деньги не списываются. Карта для проверки 4242 4242 4242 4242.
        </p>
      )}
      <footer className="px-5 pb-10 text-center text-sm text-ink-muted sm:px-8">
        © {new Date().getFullYear()} {about.name} · {contacts.instagramHandle}
      </footer>
    </div>
  );
}
