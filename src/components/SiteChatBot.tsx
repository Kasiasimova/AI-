import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  MessageCircle,
  MessageSquare,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import {
  buildOrderSummaryText,
  buildWhatsAppUrl,
  formatUsd,
  type ClientOrder,
  type SitePackage,
  type SitePackageId,
} from '../data/studio';
import {
  CONTENT_BY_LANG,
  LANGUAGE_OPTIONS,
  type LanguageCode,
  type LocalizedContent,
} from '../data/i18n';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  showPackages?: boolean;
  showQuickActions?: boolean;
  whatsappText?: string;
}

type FlowStep = 'idle' | 'awaiting_package' | 'awaiting_niche' | 'awaiting_contact';

interface SiteChatBotProps {
  isOpen: boolean;
  lang: LanguageCode;
  content: LocalizedContent;
  onOpen: () => void;
  onClose: () => void;
  onCreateOrder: (order: ClientOrder) => void;
}

const KYRGYZ_MARKERS = [
  'салам',
  'саламатсызбы',
  'кандай',
  'канча',
  'баасы',
  'баа',
  'мөөнөт',
  'мөөнөтү',
  'күн',
  'керек',
  'дүкөн',
  'буюртма',
  'жасоо',
  'жасатуу',
  'кыргызча',
  'кыргыз',
  'өтүнмө',
  'байланыш',
  'каалайм',
  'рахмат',
];

const RUSSIAN_MARKERS = [
  'привет',
  'здравствуйте',
  'добрый',
  'сколько',
  'цена',
  'стоимость',
  'сроки',
  'нужен',
  'нужна',
  'хочу',
  'сделать',
  'создать',
  'заказать',
  'магазин',
  'лендинг',
  'корпоративный',
  'по-русски',
  'русский',
  'спасибо',
];

const ENGLISH_MARKERS = [
  'hello',
  'hi',
  'hey',
  'price',
  'pricing',
  'cost',
  'how much',
  'website',
  'landing',
  'chatbot',
  'bot',
  'order',
  'store',
  'shop',
  'timeline',
  'english',
  'thanks',
  'thank you',
  'bishkek',
];

function detectMessageLanguage(
  rawText: string,
  currentLang: LanguageCode
): LanguageCode {
  const lower = rawText.toLowerCase().trim();

  // Kyrgyz-specific Cyrillic letters (ө, ү, ң)
  if (/[өүң]/i.test(rawText) || KYRGYZ_MARKERS.some((word) => lower.includes(word))) {
    return 'kg';
  }

  // Explicit English words or predominantly Latin sentence (ignoring handles/emails)
  const withoutHandles = lower.replace(/[@+][\w.-]+/g, '').trim();
  const hasCyrillic = /[а-яё]/i.test(withoutHandles);
  const hasLatinWords = /[a-z]{2,}/i.test(withoutHandles);

  if (
    ENGLISH_MARKERS.some((word) => lower.includes(word)) ||
    (!hasCyrillic && hasLatinWords)
  ) {
    return 'en';
  }

  if (RUSSIAN_MARKERS.some((word) => lower.includes(word)) || hasCyrillic) {
    return 'ru';
  }

  return currentLang;
}

function isPureLanguageSwitchCommand(lower: string): LanguageCode | null {
  if (
    lower === 'kg' ||
    lower === 'ky' ||
    lower.includes('кыргызча') ||
    lower.includes('на кыргызском') ||
    lower.includes('kyrgyz')
  ) {
    return 'kg';
  }
  if (
    lower === 'en' ||
    lower.includes('english') ||
    lower.includes('на английском') ||
    lower.includes('по-английски') ||
    lower.includes('англисче')
  ) {
    return 'en';
  }
  if (
    lower === 'ru' ||
    lower.includes('по-русски') ||
    lower.includes('на русском') ||
    lower.includes('орусча') ||
    lower === 'russian'
  ) {
    return 'ru';
  }
  return null;
}

export function SiteChatBot({
  isOpen,
  lang,
  onOpen,
  onClose,
  onCreateOrder,
}: SiteChatBotProps) {
  const [botLang, setBotLang] = useState<LanguageCode>(lang);
  const botContent = CONTENT_BY_LANG[botLang];
  const copy = botContent.chatBot;

  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome',
      sender: 'bot',
      text: CONTENT_BY_LANG[lang].chatBot.welcomeMessage,
      showQuickActions: true,
    },
  ]);
  const [flowStep, setFlowStep] = useState<FlowStep>('idle');
  const [draftPackage, setDraftPackage] = useState<SitePackage | null>(null);
  const [draftNiche, setDraftNiche] = useState('');
  const [inputValue, setInputValue] = useState('');

  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const prevSiteLangRef = useRef<LanguageCode>(lang);

  useEffect(() => {
    if (prevSiteLangRef.current !== lang) {
      prevSiteLangRef.current = lang;
      setBotLang(lang);
      setMessages([
        {
          id: `welcome-${lang}-${Date.now()}`,
          sender: 'bot',
          text: CONTENT_BY_LANG[lang].chatBot.welcomeMessage,
          showQuickActions: true,
        },
      ]);
      setFlowStep('idle');
      setDraftPackage(null);
      setDraftNiche('');
    }
  }, [lang]);

  useEffect(() => {
    if (!isOpen) return;
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const appendMessages = (...items: Omit<ChatMessage, 'id'>[]) => {
    setMessages((prev) => [
      ...prev,
      ...items.map((item, idx) => ({
        ...item,
        id: `${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
      })),
    ]);
  };

  const handleSwitchBotLang = (nextLang: LanguageCode) => {
    if (nextLang === botLang) return;
    setBotLang(nextLang);
    const nextCopy = CONTENT_BY_LANG[nextLang].chatBot;
    appendMessages({
      sender: 'bot',
      text: nextCopy.langSwitchedMsg,
      showQuickActions: flowStep === 'idle',
    });
  };

  const resetChat = () => {
    setFlowStep('idle');
    setDraftPackage(null);
    setDraftNiche('');
    setInputValue('');
    setMessages([
      {
        id: `welcome-reset-${Date.now()}`,
        sender: 'bot',
        text: copy.welcomeMessage,
        showQuickActions: true,
      },
    ]);
  };

  const startQuoteFlow = () => {
    setFlowStep('awaiting_package');
    appendMessages(
      { sender: 'user', text: copy.quickActions.quote },
      {
        sender: 'bot',
        text: copy.askFormatPrompt,
        showPackages: true,
      }
    );
  };

  const handleSelectPackage = (pkg: SitePackage) => {
    setDraftPackage(pkg);
    setFlowStep('awaiting_niche');
    appendMessages(
      {
        sender: 'user',
        text: `${pkg.shortName} (${formatUsd(pkg.basePriceUsd)})`,
      },
      {
        sender: 'bot',
        text: copy.askNichePrompt,
      }
    );
  };

  const handleQuickAction = (action: 'quote' | 'prices' | 'bots' | 'contacts') => {
    if (action === 'quote') {
      startQuoteFlow();
      return;
    }

    if (action === 'prices') {
      const list = botContent.packages
        .map(
          (p) =>
            `• ${p.shortName}: ${formatUsd(p.basePriceUsd)} (${p.baseDaysMin}–${p.baseDaysMax} ${botContent.servicesSection.daysUnit})`
        )
        .join('\n');
      appendMessages(
        { sender: 'user', text: copy.quickActions.prices },
        {
          sender: 'bot',
          text: `${copy.pricesReplyTitle}\n${list}`,
          showQuickActions: true,
        }
      );
      return;
    }

    if (action === 'bots') {
      appendMessages(
        { sender: 'user', text: copy.quickActions.howBotsWork },
        {
          sender: 'bot',
          text: copy.botsExplainReply,
          showQuickActions: true,
        }
      );
      return;
    }

    appendMessages(
      { sender: 'user', text: copy.quickActions.contacts },
      {
        sender: 'bot',
        text: copy.contactsReply,
        whatsappText: botContent.hero.whatsappGreeting,
        showQuickActions: true,
      }
    );
  };

  const detectPackageIntent = (lowerText: string): SitePackageId | null => {
    if (lowerText.includes('бот') || lowerText.includes('bot')) return 'chatbot';
    if (
      lowerText.includes('магазин') ||
      lowerText.includes('каталог') ||
      lowerText.includes('дүкөн') ||
      lowerText.includes('store') ||
      lowerText.includes('shop')
    ) {
      return 'ecommerce';
    }
    if (
      lowerText.includes('корпорат') ||
      lowerText.includes('компани') ||
      lowerText.includes('b2b') ||
      lowerText.includes('corporate')
    ) {
      return 'corporate';
    }
    if (
      lowerText.includes('редизайн') ||
      lowerText.includes('обнов') ||
      lowerText.includes('жаңыл') ||
      lowerText.includes('redesign')
    ) {
      return 'redesign';
    }
    if (
      lowerText.includes('лендинг') ||
      lowerText.includes('одностран') ||
      lowerText.includes('landing')
    ) {
      return 'landing';
    }
    return null;
  };

  const handleSubmitText = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed) return;
    setInputValue('');

    const lower = trimmed.toLowerCase();

    // Detect language from message if not entering a raw contact handle/phone
    const detectedLang =
      flowStep === 'awaiting_contact'
        ? botLang
        : detectMessageLanguage(trimmed, botLang);

    if (detectedLang !== botLang) {
      setBotLang(detectedLang);
    }

    const activeContent = CONTENT_BY_LANG[detectedLang];
    const activeCopy = activeContent.chatBot;

    const explicitSwitch = isPureLanguageSwitchCommand(lower);
    if (explicitSwitch && flowStep === 'idle') {
      setBotLang(explicitSwitch);
      const switchedCopy = CONTENT_BY_LANG[explicitSwitch].chatBot;
      appendMessages(
        { sender: 'user', text: trimmed },
        {
          sender: 'bot',
          text: switchedCopy.langSwitchedMsg,
          showQuickActions: true,
        }
      );
      return;
    }

    if (flowStep === 'awaiting_niche') {
      setDraftNiche(trimmed);
      setFlowStep('awaiting_contact');
      appendMessages(
        { sender: 'user', text: trimmed },
        { sender: 'bot', text: activeCopy.askContactPrompt }
      );
      return;
    }

    if (flowStep === 'awaiting_contact') {
      if (trimmed.length < 4) {
        appendMessages(
          { sender: 'user', text: trimmed },
          { sender: 'bot', text: activeCopy.invalidContactMsg }
        );
        return;
      }

      const chosenPkg =
        activeContent.packages.find((p) => p.id === draftPackage?.id) ??
        activeContent.packages[0];
      const now = new Date();
      const orderId = `KS-${String(now.getHours()).padStart(2, '0')}${String(
        now.getMinutes()
      ).padStart(2, '0')}-${Math.floor(100 + Math.random() * 900)}`;

      const createdAt = now.toLocaleString(detectedLang === 'en' ? 'en-US' : 'ru-RU', {
        day: '2-digit',
        month: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      });

      const newOrder: ClientOrder = {
        id: orderId,
        createdAt,
        status: 'Новая',
        clientName: trimmed,
        contact: trimmed,
        businessNiche: draftNiche || 'Бизнес-проект',
        currentLink: '',
        packageId: chosenPkg.id,
        packageTitle: chosenPkg.shortName,
        addonTitles: [],
        estimatedPriceUsd: chosenPkg.basePriceUsd,
        estimatedDaysLabel: `${chosenPkg.baseDaysMin}–${chosenPkg.baseDaysMax} ${activeContent.servicesSection.daysUnit}`,
        notes: 'Оформлено через встроенный чат-бот на сайте',
      };

      onCreateOrder(newOrder);
      const summary = buildOrderSummaryText(newOrder, activeContent.orderSection);

      setFlowStep('idle');
      setDraftPackage(null);
      setDraftNiche('');

      appendMessages(
        { sender: 'user', text: trimmed },
        {
          sender: 'bot',
          text: `${activeCopy.orderCreatedPrefix} ${orderId}\n${chosenPkg.shortName} · ${formatUsd(chosenPkg.basePriceUsd)}`,
          whatsappText: summary,
          showQuickActions: true,
        }
      );
      return;
    }

    // Greeting intent across RU / KG / EN
    if (
      /^(привет|здравствуй|здравствуйте|салам|саламатсызбы|саламатсыздарбы|hello|hi|hey|good morning|good afternoon)\b/i.test(
        lower
      )
    ) {
      appendMessages(
        { sender: 'user', text: trimmed },
        {
          sender: 'bot',
          text: activeCopy.greetingReply,
          showQuickActions: true,
        }
      );
      return;
    }

    // Timeline intent across RU / KG / EN
    if (
      lower.includes('срок') ||
      lower.includes('долго') ||
      lower.includes('быстро') ||
      lower.includes('мөөнөт') ||
      lower.includes('канча күн') ||
      lower.includes('timeline') ||
      lower.includes('how long') ||
      lower.includes('days')
    ) {
      appendMessages(
        { sender: 'user', text: trimmed },
        {
          sender: 'bot',
          text: activeCopy.timelineReply,
          showQuickActions: true,
        }
      );
      return;
    }

    // Prices intent across RU / KG / EN
    if (
      lower.includes('цен') ||
      lower.includes('скольк') ||
      lower.includes('стоим') ||
      lower.includes('прайс') ||
      lower.includes('баа') ||
      lower.includes('канча') ||
      lower.includes('price') ||
      lower.includes('cost') ||
      lower.includes('how much')
    ) {
      const list = activeContent.packages
        .map(
          (p) =>
            `• ${p.shortName}: ${formatUsd(p.basePriceUsd)} (${p.baseDaysMin}–${p.baseDaysMax} ${activeContent.servicesSection.daysUnit})`
        )
        .join('\n');
      appendMessages(
        { sender: 'user', text: trimmed },
        {
          sender: 'bot',
          text: `${activeCopy.pricesReplyTitle}\n${list}`,
          showQuickActions: true,
        }
      );
      return;
    }

    // Contacts & Bishkek intent across RU / KG / EN
    if (
      lower.includes('бишкек') ||
      lower.includes('bishkek') ||
      lower.includes('whatsapp') ||
      lower.includes('вотсап') ||
      lower.includes('ватсап') ||
      lower.includes('номер') ||
      lower.includes('телефон') ||
      lower.includes('адрес') ||
      lower.includes('байланыш') ||
      lower.includes('contact') ||
      lower.includes('phone')
    ) {
      appendMessages(
        { sender: 'user', text: trimmed },
        {
          sender: 'bot',
          text: activeCopy.contactsReply,
          whatsappText: activeContent.hero.whatsappGreeting,
          showQuickActions: true,
        }
      );
      return;
    }

    // Package-specific intent across RU / KG / EN
    const matchedPkgId = detectPackageIntent(lower);
    if (matchedPkgId) {
      const pkg =
        activeContent.packages.find((p) => p.id === matchedPkgId) ??
        activeContent.packages[0];
      setDraftPackage(pkg);
      setFlowStep('awaiting_niche');
      appendMessages(
        { sender: 'user', text: trimmed },
        {
          sender: 'bot',
          text: `${pkg.shortName} — ${formatUsd(pkg.basePriceUsd)} (${pkg.baseDaysMin}–${pkg.baseDaysMax} ${activeContent.servicesSection.daysUnit}).\n${activeCopy.askNichePrompt}`,
        }
      );
      return;
    }

    if (
      lower.includes('заказ') ||
      lower.includes('купить') ||
      lower.includes('буюртма') ||
      lower.includes('order') ||
      lower.includes('quote') ||
      lower.includes('website') ||
      lower.includes('сайт')
    ) {
      setFlowStep('awaiting_package');
      appendMessages(
        { sender: 'user', text: trimmed },
        {
          sender: 'bot',
          text: activeCopy.askFormatPrompt,
          showPackages: true,
        }
      );
      return;
    }

    appendMessages(
      { sender: 'user', text: trimmed },
      {
        sender: 'bot',
        text: activeCopy.fallbackReply,
        showQuickActions: true,
      }
    );
  };

  return (
    <>
      {!isOpen && (
        <button
          type="button"
          onClick={onOpen}
          aria-label={copy.launcherLabel}
          className="fixed bottom-4 right-4 z-40 inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#1D4ED8] text-white shadow-lg hover:bg-[#1E40AF] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
        >
          <MessageSquare className="w-5 h-5" aria-hidden="true" />
        </button>
      )}

      {isOpen && (
        <section
          role="dialog"
          aria-modal="false"
          aria-label={copy.headerTitle}
          className="fixed bottom-4 right-4 z-40 w-[calc(100vw-2rem)] sm:w-[400px] h-[540px] max-h-[84vh] bg-white border border-[#E4E4E7] rounded-2xl shadow-2xl flex flex-col overflow-hidden"
        >
          <div className="bg-[#0B0C10] text-white px-4 py-3 space-y-2.5">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <h2 className="text-sm font-bold leading-tight truncate">
                  {copy.headerTitle}
                </h2>
                <p className="text-[11px] text-white/75 truncate mt-0.5">
                  {copy.headerSubtitle}
                </p>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={resetChat}
                  aria-label={copy.resetAria}
                  className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={copy.closeAria}
                  className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Bot Language Switcher (RU / KG / EN) */}
            <div
              role="group"
              aria-label={copy.langBarAria}
              className="grid grid-cols-3 gap-1 p-0.5 rounded-lg bg-white/10"
            >
              {LANGUAGE_OPTIONS.map((option) => {
                const isActive = option.code === botLang;
                return (
                  <button
                    key={option.code}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleSwitchBotLang(option.code)}
                    className={`py-1 px-2 rounded-md text-[11px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      isActive
                        ? 'bg-white text-[#0B0C10]'
                        : 'text-white/80 hover:text-white'
                    }`}
                  >
                    {option.nativeName}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-[#F7F7F9]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed whitespace-pre-line ${
                    msg.sender === 'user'
                      ? 'bg-[#1D4ED8] text-white rounded-br-xs'
                      : 'bg-white text-[#0B0C10] border border-[#E4E4E7] rounded-bl-xs'
                  }`}
                >
                  {msg.text}
                </div>

                {msg.whatsappText && (
                  <a
                    href={buildWhatsAppUrl(msg.whatsappText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0B0C10] text-white text-xs font-semibold hover:bg-[#1D4ED8] transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{copy.sendWhatsappBtn}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                )}

                {msg.showPackages && (
                  <div className="mt-2 w-full grid grid-cols-1 gap-1.5">
                    {botContent.packages.map((pkg) => (
                      <button
                        key={pkg.id}
                        type="button"
                        onClick={() => handleSelectPackage(pkg)}
                        className="w-full text-left px-3 py-2 rounded-lg bg-white border border-[#E4E4E7] hover:border-[#1D4ED8] text-xs font-semibold text-[#0B0C10] flex items-center justify-between gap-2 transition-colors cursor-pointer"
                      >
                        <span className="truncate">{pkg.shortName}</span>
                        <span className="font-mono text-[#1D4ED8] tabular-nums shrink-0">
                          {formatUsd(pkg.basePriceUsd)}
                        </span>
                      </button>
                    ))}
                  </div>
                )}

                {msg.showQuickActions && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleQuickAction('quote')}
                      className="px-3 py-1.5 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold hover:bg-[#1E40AF] transition-colors cursor-pointer"
                    >
                      {copy.quickActions.quote}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleQuickAction('prices')}
                      className="px-3 py-1.5 rounded-lg bg-white border border-[#E4E4E7] text-xs font-semibold text-[#0B0C10] hover:border-[#1D4ED8] transition-colors cursor-pointer"
                    >
                      {copy.quickActions.prices}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleQuickAction('bots')}
                      className="px-3 py-1.5 rounded-lg bg-white border border-[#E4E4E7] text-xs font-semibold text-[#0B0C10] hover:border-[#1D4ED8] transition-colors cursor-pointer"
                    >
                      {copy.quickActions.howBotsWork}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleQuickAction('contacts')}
                      className="px-3 py-1.5 rounded-lg bg-white border border-[#E4E4E7] text-xs font-semibold text-[#0B0C10] hover:border-[#1D4ED8] transition-colors cursor-pointer"
                    >
                      {copy.quickActions.contacts}
                    </button>
                  </div>
                )}
              </div>
            ))}
            <div ref={scrollEndRef} />
          </div>

          <form
            onSubmit={handleSubmitText}
            className="p-3 bg-white border-t border-[#E4E4E7] flex items-center gap-2"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={copy.inputPlaceholder}
              className="flex-1 min-w-0 px-3.5 py-2.5 rounded-lg bg-[#F7F7F9] border border-[#E4E4E7] text-xs text-[#0B0C10] placeholder:text-[#71717A] focus:outline-none focus:border-[#1D4ED8]"
            />
            <button
              type="submit"
              aria-label={copy.sendAria}
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#1D4ED8] text-white hover:bg-[#1E40AF] transition-colors shrink-0 cursor-pointer"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>
        </section>
      )}
    </>
  );
}
