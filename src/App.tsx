import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Camera,
  Check,
  Copy,
  Globe,
  MessageCircle,
  Send,
} from 'lucide-react';
import {
  buildOrderSummaryText,
  buildWhatsAppUrl,
  formatUsd,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  loadCustomPhotos,
  loadSavedOrders,
  saveCustomPhotos,
  saveOrders,
  STUDIO_IMAGES,
  WHATSAPP_DISPLAY,
  type CaseStudy,
  type ClientOrder,
  type CustomPhotosMap,
  type PhotoSlotKey,
  type SitePackageId,
} from './data/studio';
import {
  CONTENT_BY_LANG,
  LANGUAGE_OPTIONS,
  loadSavedLanguage,
  saveLanguage,
  type LanguageCode,
} from './data/i18n';
import { EditorialImage } from './components/EditorialImage';
import { CaseModal } from './components/CaseModal';
import { OrdersDrawer } from './components/OrdersDrawer';
import { BishkekMapSection } from './components/BishkekMapSection';
import { PhotoManagerDrawer } from './components/PhotoManagerDrawer';
import { SiteChatBot } from './components/SiteChatBot';

export default function App() {
  const [lang, setLang] = useState<LanguageCode>(() => loadSavedLanguage());
  const content = CONTENT_BY_LANG[lang];

  const [selectedPackageId, setSelectedPackageId] = useState<SitePackageId>('landing');
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>(['telegram']);
  const [activeCaseId, setActiveCaseId] = useState<string | null>(null);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  const [clientName, setClientName] = useState('');
  const [contact, setContact] = useState('');
  const [businessNiche, setBusinessNiche] = useState('');
  const [currentLink, setCurrentLink] = useState('');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const [orders, setOrders] = useState<ClientOrder[]>(() => loadSavedOrders());
  const [lastOrder, setLastOrder] = useState<ClientOrder | null>(null);
  const [copiedOrder, setCopiedOrder] = useState(false);
  const [isOrdersDrawerOpen, setIsOrdersDrawerOpen] = useState(false);
  const [customPhotos, setCustomPhotos] = useState<CustomPhotosMap>(() =>
    loadCustomPhotos()
  );
  const [photoStorageWarning, setPhotoStorageWarning] = useState<string | null>(null);
  const [isPhotoDrawerOpen, setIsPhotoDrawerOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  useEffect(() => {
    const meta = LANGUAGE_OPTIONS.find((opt) => opt.code === lang);
    document.documentElement.lang = meta?.htmlLang ?? 'ru';
    document.title = content.pageTitle;
    saveLanguage(lang);
  }, [lang, content.pageTitle]);

  const handleSelectLanguage = (nextLang: LanguageCode) => {
    setLang(nextLang);
    setFormError(null);
  };

  const activePackage = useMemo(
    () =>
      content.packages.find((pkg) => pkg.id === selectedPackageId) ??
      content.packages[0],
    [content.packages, selectedPackageId]
  );

  const selectedAddons = useMemo(
    () => content.addons.filter((addon) => selectedAddonIds.includes(addon.id)),
    [content.addons, selectedAddonIds]
  );

  const estimate = useMemo(() => {
    const addonsPrice = selectedAddons.reduce((sum, item) => sum + item.priceUsd, 0);
    const daysDelta = selectedAddons.reduce((sum, item) => sum + item.extraDays, 0);
    const totalPrice = activePackage.basePriceUsd + addonsPrice;
    const minDays = Math.max(4, activePackage.baseDaysMin + daysDelta);
    const maxDays = Math.max(minDays + 2, activePackage.baseDaysMax + daysDelta);

    return {
      totalPrice,
      daysLabel: `${minDays}–${maxDays} ${content.servicesSection.daysUnit}`,
    };
  }, [activePackage, selectedAddons, content.servicesSection.daysUnit]);

  const toggleAddon = (id: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const scrollToOrderWithPackage = (packageId: SitePackageId, prefillNote?: string) => {
    setSelectedPackageId(packageId);
    setLastOrder(null);
    if (prefillNote) {
      setNotes(prefillNote);
    }
    const orderSection = document.getElementById('order');
    if (orderSection) {
      orderSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSubmitOrder = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = clientName.trim();
    const trimmedContact = contact.trim();
    const trimmedNiche = businessNiche.trim();

    if (!trimmedName) {
      setFormError(content.orderSection.errName);
      return;
    }

    if (trimmedContact.length < 4) {
      setFormError(content.orderSection.errContact);
      return;
    }

    if (!trimmedNiche) {
      setFormError(content.orderSection.errNiche);
      return;
    }

    setFormError(null);

    const now = new Date();
    const orderNumber = `KS-${String(now.getHours()).padStart(2, '0')}${String(
      now.getMinutes()
    ).padStart(2, '0')}-${Math.floor(100 + Math.random() * 900)}`;

    const locale = lang === 'en' ? 'en-US' : 'ru-RU';
    const createdAt = now.toLocaleString(locale, {
      day: '2-digit',
      month: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });

    const newOrder: ClientOrder = {
      id: orderNumber,
      createdAt,
      status: 'Новая',
      clientName: trimmedName,
      contact: trimmedContact,
      businessNiche: trimmedNiche,
      currentLink: currentLink.trim(),
      packageId: activePackage.id,
      packageTitle: activePackage.shortName,
      addonTitles: selectedAddons.map((a) => a.title),
      estimatedPriceUsd: estimate.totalPrice,
      estimatedDaysLabel: estimate.daysLabel,
      notes: notes.trim(),
    };

    const nextOrders = [newOrder, ...orders];
    setOrders(nextOrders);
    saveOrders(nextOrders);
    setLastOrder(newOrder);
    setCopiedOrder(false);
  };

  const handleCopyLastOrder = async () => {
    if (!lastOrder) return;
    try {
      await navigator.clipboard.writeText(
        buildOrderSummaryText(lastOrder, content.orderSection)
      );
      setCopiedOrder(true);
      window.setTimeout(() => setCopiedOrder(false), 2200);
    } catch {
      setCopiedOrder(false);
    }
  };

  const handleUpdateOrderStatus = (id: string, status: ClientOrder['status']) => {
    const next = orders.map((order) =>
      order.id === id ? { ...order, status } : order
    );
    setOrders(next);
    saveOrders(next);
  };

  const handleDeleteOrder = (id: string) => {
    const next = orders.filter((order) => order.id !== id);
    setOrders(next);
    saveOrders(next);
  };

  const handleBotOrderCreated = (newOrder: ClientOrder) => {
    const nextOrders = [newOrder, ...orders];
    setOrders(nextOrders);
    saveOrders(nextOrders);
  };

  const handleUpdatePhoto = (slot: PhotoSlotKey, dataUrl: string) => {
    const next: CustomPhotosMap = { ...customPhotos, [slot]: dataUrl };
    setCustomPhotos(next);
    const saved = saveCustomPhotos(next);
    setPhotoStorageWarning(saved ? null : content.photoDrawer.storageWarning);
  };

  const handleResetPhotoSlot = (slot: PhotoSlotKey) => {
    const next: CustomPhotosMap = { ...customPhotos };
    delete next[slot];
    setCustomPhotos(next);
    saveCustomPhotos(next);
    setPhotoStorageWarning(null);
  };

  const handleResetAllPhotos = () => {
    setCustomPhotos({});
    saveCustomPhotos({});
    setPhotoStorageWarning(null);
  };

  const resolvedCases: CaseStudy[] = useMemo(
    () =>
      content.cases.map((item) => ({
        ...item,
        image: customPhotos[item.id as PhotoSlotKey] || item.image,
      })),
    [content.cases, customPhotos]
  );

  const activeCase = useMemo(
    () => resolvedCases.find((item) => item.id === activeCaseId) ?? null,
    [resolvedCases, activeCaseId]
  );

  return (
    <div className="min-h-screen bg-white text-[#0B0C10]">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      {/* Top Navigation — Strict 3-Zone Contract */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-[#E4E4E7]">
        <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="text-lg font-extrabold tracking-tight text-[#0B0C10] whitespace-nowrap shrink-0"
          >
            Kasi Sarlbk
          </a>

          <nav
            aria-label={content.nav.ariaLabel}
            className="hidden md:flex items-center gap-8 text-sm font-medium text-[#52525B]"
          >
            <a
              href="#services"
              className="hover:text-[#0B0C10] underline-offset-4 hover:underline transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              {content.nav.services}
            </a>
            <a
              href="#cases"
              className="hover:text-[#0B0C10] underline-offset-4 hover:underline transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              {content.nav.cases}
            </a>
            <a
              href="#order"
              className="hover:text-[#0B0C10] underline-offset-4 hover:underline transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              {content.nav.order}
            </a>
            <a
              href="#location"
              className="hover:text-[#0B0C10] underline-offset-4 hover:underline transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              {content.nav.location}
            </a>
          </nav>

          <a
            href="#order"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#1D4ED8] text-white text-sm font-semibold hover:bg-[#1E40AF] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            {content.nav.cta}
          </a>
        </div>
      </header>

      <main id="top">
        {/* Hero Section: Proposition + Segmented Language Switcher */}
        <section className="max-w-[1200px] mx-auto px-6 pt-8 pb-16 lg:pt-12 lg:pb-24">
          {/* Interactive Language Bar (RU / KG / EN) */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-8 border-b border-[#E4E4E7]">
            <p className="text-sm font-medium text-[#52525B]">{content.hero.kicker}</p>

            <div
              role="group"
              aria-label={content.languageSwitcherLabel}
              className="inline-flex items-center gap-1 p-1 bg-[#F7F7F9] border border-[#E4E4E7] rounded-lg"
            >
              <Globe
                className="w-3.5 h-3.5 text-[#52525B] ml-2 mr-1 shrink-0"
                aria-hidden="true"
              />
              {LANGUAGE_OPTIONS.map((option) => {
                const isActive = option.code === lang;
                return (
                  <button
                    key={option.code}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleSelectLanguage(option.code)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-white text-[#0B0C10] shadow-xs'
                        : 'text-[#52525B] hover:text-[#0B0C10]'
                    }`}
                  >
                    {option.nativeName}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between gap-10 py-1">
              <div className="space-y-6">
                <h1 className="text-[clamp(2.2rem,4vw,3.45rem)] font-extrabold leading-[1.08] tracking-tight text-[#0B0C10]">
                  {content.hero.headline}
                </h1>

                <p className="text-base leading-[1.65] text-[#52525B] max-w-[56ch]">
                  {content.hero.lead}
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="#order"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#1D4ED8] text-white text-sm font-semibold hover:bg-[#1E40AF] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                  >
                    <span>{content.hero.primaryCta}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>

                  <a
                    href={buildWhatsAppUrl(content.hero.whatsappGreeting)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg border border-[#E4E4E7] bg-white text-sm font-semibold text-[#0B0C10] hover:bg-[#F7F7F9] transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    <MessageCircle
                      className="w-4 h-4 text-[#1D4ED8] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{content.hero.whatsappCta}</span>
                  </a>
                </div>

                <p className="text-xs text-[#52525B]">
                  {content.hero.instagramNotePrefix}{' '}
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#0B0C10] hover:text-[#1D4ED8] underline underline-offset-2"
                  >
                    {INSTAGRAM_HANDLE}
                  </a>
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[320px] sm:min-h-[400px] lg:min-h-[460px] rounded-2xl overflow-hidden bg-[#F7F7F9]">
                <EditorialImage
                  src={customPhotos.hero || STUDIO_IMAGES.hero}
                  alt={content.hero.imageAlt}
                  title="Kasi Sarlbk Web Studio"
                  loading="eager"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent px-6 pt-16 pb-5 flex flex-wrap items-end justify-between gap-3">
                  <p className="text-xs font-medium text-white/95 max-w-[38ch]">
                    {content.hero.imageCaption}
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsPhotoDrawerOpen(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/95 text-[#0B0C10] text-xs font-semibold hover:bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Camera className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{content.hero.replacePhotoBtn}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Proof Strip — Full Width Below Hero Split */}
          <div className="mt-14 pt-8 border-t border-[#E4E4E7] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {content.heroMetrics.map((item) => (
              <div key={item.id} className="space-y-1.5">
                <p className="font-mono text-2xl font-medium text-[#0B0C10] tabular-nums">
                  {item.value}
                </p>
                <p className="text-sm font-semibold text-[#0B0C10]">{item.label}</p>
                <p className="text-xs leading-relaxed text-[#52525B]">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Core Services & Formats — Asymmetric Bento Grid */}
        <section
          id="services"
          className="border-t border-[#E4E4E7] bg-[#F7F7F9] py-20 lg:py-28"
        >
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="max-w-2xl space-y-3 mb-12">
              <p className="text-xs font-semibold text-[#52525B]">
                {content.servicesSection.kicker}
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B0C10]">
                {content.servicesSection.title}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#52525B]">
                {content.servicesSection.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {content.packages.map((pkg, index) => {
                const spanClass =
                  index === 0
                    ? 'lg:col-span-6'
                    : index === 1
                    ? 'lg:col-span-6'
                    : 'lg:col-span-4';

                const priceDisplay =
                  lang === 'kg'
                    ? `${formatUsd(pkg.basePriceUsd)} ${content.servicesSection.fromPrefix}`
                    : `${content.servicesSection.fromPrefix} ${formatUsd(pkg.basePriceUsd)}`;

                return (
                  <article
                    key={pkg.id}
                    className={`${spanClass} bg-white rounded-2xl border border-[#E4E4E7] p-6 sm:p-8 flex flex-col justify-between gap-8`}
                  >
                    <div className="space-y-5">
                      <div className="flex flex-wrap items-baseline justify-between gap-3">
                        <div className="flex items-baseline gap-2.5 text-xs text-[#52525B]">
                          <span className="font-mono font-medium text-[#0B0C10] tabular-nums">
                            {pkg.number}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{pkg.audience}</span>
                        </div>
                        <span className="font-mono text-xs text-[#52525B] tabular-nums whitespace-nowrap">
                          {pkg.baseDaysMin}–{pkg.baseDaysMax} {content.servicesSection.daysUnit}
                        </span>
                      </div>

                      <div className="space-y-2.5">
                        <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0B0C10]">
                          {pkg.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-[#52525B]">
                          {pkg.summary}
                        </p>
                      </div>

                      <ul className="space-y-2 pt-2 border-t border-[#E4E4E7] text-sm text-[#0B0C10]">
                        {pkg.includes.map((point) => (
                          <li key={point} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="text-[#1D4ED8] font-bold leading-5"
                            >
                              —
                            </span>
                            <span className="leading-relaxed">{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-5 border-t border-[#E4E4E7] flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <p className="text-xs text-[#71717A]">
                          {content.servicesSection.startPriceLabel}
                        </p>
                        <p className="font-mono text-2xl font-medium text-[#0B0C10] tabular-nums">
                          {priceDisplay}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {pkg.id === 'chatbot' && (
                          <button
                            type="button"
                            onClick={() => setIsChatOpen(true)}
                            className="inline-flex items-center justify-center px-4 py-3 rounded-lg border border-[#E4E4E7] bg-white text-xs font-semibold text-[#0B0C10] hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors duration-150 whitespace-nowrap cursor-pointer"
                          >
                            {content.chatBot.testInlineBtn}
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => scrollToOrderWithPackage(pkg.id)}
                          className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                            pkg.featured
                              ? 'bg-[#1D4ED8] text-white hover:bg-[#1E40AF]'
                              : 'bg-[#0B0C10] text-white hover:bg-[#1D4ED8]'
                          }`}
                        >
                          <span>{content.servicesSection.selectBtn}</span>
                          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Proof of Impact: Business Case Studies */}
        <section id="cases" className="max-w-[1200px] mx-auto px-6 py-20 lg:py-28">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold text-[#52525B]">
                {content.casesSection.kicker}
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B0C10]">
                {content.casesSection.title}
              </h2>
            </div>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B0C10] hover:text-[#1D4ED8] transition-colors whitespace-nowrap self-start md:self-auto"
            >
              <span>{content.casesSection.moreInstagram}</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {resolvedCases.map((item) => (
              <article key={item.id} className="flex flex-col">
                <button
                  type="button"
                  onClick={() => setActiveCaseId(item.id)}
                  className="group text-left flex flex-col h-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] rounded-2xl"
                >
                  <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden bg-[#F7F7F9] border border-[#E4E4E7]">
                    <EditorialImage
                      src={item.image}
                      alt={item.title}
                      title={item.title}
                      className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="pt-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#52525B]">
                        <span>{item.clientType}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.timeline}</span>
                      </div>

                      <h3 className="text-xl font-bold tracking-tight text-[#0B0C10] group-hover:text-[#1D4ED8] transition-colors">
                        {item.title}
                      </h3>

                      <p className="text-sm leading-relaxed text-[#52525B]">
                        {item.summary}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#E4E4E7] flex items-baseline justify-between gap-3">
                      <span className="font-mono text-sm font-medium text-[#1D4ED8] tabular-nums">
                        {item.metric}
                      </span>
                      <span className="text-xs font-semibold text-[#0B0C10] group-hover:text-[#1D4ED8] whitespace-nowrap">
                        {content.casesSection.detailsBtn}
                      </span>
                    </div>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </section>

        {/* Process Section */}
        <section
          id="process"
          className="border-t border-[#E4E4E7] bg-[#F7F7F9] py-20 lg:py-24"
        >
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="max-w-2xl space-y-3 mb-12">
              <p className="text-xs font-semibold text-[#52525B]">
                {content.processSection.kicker}
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B0C10]">
                {content.processSection.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {content.processSteps.map((step) => (
                <div
                  key={step.number}
                  className="pt-6 border-t border-[#D4D4D8] space-y-3"
                >
                  <div className="flex items-center justify-between gap-3 text-xs text-[#52525B] font-mono tabular-nums">
                    <span className="text-[#1D4ED8] font-medium">{step.number}</span>
                    <span>{step.duration}</span>
                  </div>
                  <h3 className="text-lg font-bold tracking-tight text-[#0B0C10]">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#52525B]">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Conversion Section: Interactive Cost Calculator + Order Form */}
        <section id="order" className="max-w-[1200px] mx-auto px-6 py-20 lg:py-28">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-xs font-semibold text-[#52525B]">
              {content.orderSection.kicker}
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B0C10]">
              {content.orderSection.title}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#52525B]">
              {content.orderSection.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left: Interactive Configurator */}
            <div className="lg:col-span-6 space-y-8">
              <div className="space-y-3">
                <p className="text-xs font-semibold text-[#52525B]">
                  {content.orderSection.step1}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {content.packages.map((pkg) => {
                    const isSelected = pkg.id === selectedPackageId;
                    const compactPrice =
                      lang === 'kg'
                        ? `${formatUsd(pkg.basePriceUsd)} ${content.servicesSection.fromPrefix}`
                        : `${content.servicesSection.fromPrefix} ${formatUsd(pkg.basePriceUsd)}`;

                    return (
                      <button
                        key={pkg.id}
                        type="button"
                        onClick={() => setSelectedPackageId(pkg.id)}
                        className={`text-left p-4 rounded-xl border transition-colors duration-150 cursor-pointer ${
                          isSelected
                            ? 'border-[#1D4ED8] bg-[#1D4ED8]/[0.04]'
                            : 'border-[#E4E4E7] bg-white hover:border-[#A1A1AA]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-bold text-[#0B0C10]">
                            {pkg.shortName}
                          </span>
                          <span className="font-mono text-xs font-medium text-[#1D4ED8] tabular-nums whitespace-nowrap">
                            {compactPrice}
                          </span>
                        </div>
                        <p className="text-xs text-[#52525B] mt-1.5 tabular-nums">
                          {content.orderSection.daysPrefix} {pkg.baseDaysMin}–{pkg.baseDaysMax}{' '}
                          {content.servicesSection.daysUnit}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-xs font-semibold text-[#52525B]">
                  {content.orderSection.step2}
                </p>
                <div className="divide-y divide-[#E4E4E7] border border-[#E4E4E7] rounded-xl overflow-hidden bg-white">
                  {content.addons.map((addon) => {
                    const checked = selectedAddonIds.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        onClick={() => toggleAddon(addon.id)}
                        className={`w-full text-left px-4 py-4 flex items-start justify-between gap-4 transition-colors duration-150 cursor-pointer ${
                          checked ? 'bg-[#1D4ED8]/[0.03]' : 'hover:bg-[#F7F7F9]'
                        }`}
                      >
                        <div className="flex items-start gap-3 min-w-0">
                          <span
                            className={`mt-0.5 inline-flex items-center justify-center w-5 h-5 rounded-md border shrink-0 transition-colors ${
                              checked
                                ? 'bg-[#1D4ED8] border-[#1D4ED8] text-white'
                                : 'border-[#D4D4D8] bg-white'
                            }`}
                          >
                            {checked && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                          </span>
                          <div className="space-y-0.5">
                            <p className="text-sm font-semibold text-[#0B0C10]">
                              {addon.title}
                            </p>
                            <p className="text-xs text-[#52525B] leading-relaxed">
                              {addon.description}
                            </p>
                          </div>
                        </div>
                        <span className="font-mono text-xs font-medium text-[#0B0C10] tabular-nums whitespace-nowrap shrink-0 pt-0.5">
                          +{formatUsd(addon.priceUsd)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Live Estimate Bar */}
              <div className="rounded-xl bg-[#0B0C10] text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="space-y-1">
                  <p className="text-xs text-white/70">
                    {content.orderSection.estimateTitle}
                  </p>
                  <p className="font-mono text-3xl font-medium tabular-nums">
                    {lang === 'kg'
                      ? `${formatUsd(estimate.totalPrice)} ${content.servicesSection.fromPrefix}`
                      : `${content.servicesSection.fromPrefix} ${formatUsd(estimate.totalPrice)}`}
                  </p>
                  <p className="text-xs text-white/70">
                    {activePackage.shortName}
                    {selectedAddons.length > 0
                      ? ` · +${selectedAddons.length} ${content.orderSection.addonsCountSuffix}`
                      : ''}
                  </p>
                </div>

                <div className="sm:text-right space-y-1 sm:border-l sm:border-white/15 sm:pl-6">
                  <p className="text-xs text-white/70">
                    {content.orderSection.timelineTitle}
                  </p>
                  <p className="font-mono text-xl font-medium tabular-nums">
                    {estimate.daysLabel}
                  </p>
                  <p className="text-xs text-white/70">
                    {content.orderSection.timelineNote}
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Lead Capture & Order Submission Form */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl bg-[#F7F7F9] border border-[#E4E4E7] p-6 sm:p-8">
                {lastOrder ? (
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#1D4ED8]">
                        <Check className="w-4 h-4" aria-hidden="true" />
                        <span>
                          {content.orderSection.successTagPrefix} {lastOrder.id}{' '}
                          {content.orderSection.successTagSuffix}
                        </span>
                      </div>
                      <h3 className="text-2xl font-bold tracking-tight text-[#0B0C10]">
                        {content.orderSection.successTitle}
                      </h3>
                      <p className="text-sm text-[#52525B] leading-relaxed">
                        {content.orderSection.successLead}
                      </p>
                    </div>

                    <pre className="whitespace-pre-wrap rounded-xl bg-white border border-[#E4E4E7] p-4 text-xs leading-relaxed text-[#0B0C10] font-mono">
                      {buildOrderSummaryText(lastOrder, content.orderSection)}
                    </pre>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={buildWhatsAppUrl(
                          buildOrderSummaryText(lastOrder, content.orderSection)
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#1D4ED8] text-white text-sm font-semibold hover:bg-[#1E40AF] transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{content.orderSection.sendWhatsappBtn}</span>
                      </a>

                      <button
                        type="button"
                        onClick={handleCopyLastOrder}
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#0B0C10] text-white text-sm font-semibold hover:bg-[#1D4ED8] transition-colors whitespace-nowrap cursor-pointer"
                      >
                        {copiedOrder ? (
                          <>
                            <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                            <span>{content.orderSection.copiedBtn}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                            <span>{content.orderSection.copyBtn}</span>
                          </>
                        )}
                      </button>

                      <a
                        href={INSTAGRAM_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-lg border border-[#E4E4E7] bg-white text-sm font-semibold text-[#0B0C10] hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors whitespace-nowrap"
                      >
                        <span>{content.orderSection.instagramBtn}</span>
                        <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </a>
                    </div>

                    <div className="pt-3 border-t border-[#E4E4E7] flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setLastOrder(null);
                          setNotes('');
                        }}
                        className="text-xs font-semibold text-[#52525B] hover:text-[#0B0C10] transition-colors cursor-pointer"
                      >
                        {content.orderSection.newOrderBtn}
                      </button>

                      <button
                        type="button"
                        onClick={() => setIsOrdersDrawerOpen(true)}
                        className="text-xs font-semibold text-[#1D4ED8] hover:underline cursor-pointer"
                      >
                        {content.orderSection.openOrdersBtn} ({orders.length})
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmitOrder} className="space-y-5" noValidate>
                    <div className="space-y-1">
                      <h3 className="text-2xl font-bold tracking-tight text-[#0B0C10]">
                        {content.orderSection.step3}
                      </h3>
                      <p className="text-xs text-[#52525B]">
                        {content.orderSection.selectedFormatPrefix}{' '}
                        <span className="font-semibold text-[#0B0C10]">
                          {activePackage.shortName}
                        </span>{' '}
                        ({formatUsd(estimate.totalPrice)}, {estimate.daysLabel})
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <label className="block space-y-1.5">
                        <span className="text-xs font-semibold text-[#0B0C10]">
                          {content.orderSection.nameLabel}
                        </span>
                        <input
                          type="text"
                          required
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          placeholder={content.orderSection.namePlaceholder}
                          className="w-full px-4 py-3 rounded-lg bg-white border border-[#E4E4E7] text-sm text-[#0B0C10] placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#1D4ED8]"
                        />
                      </label>

                      <label className="block space-y-1.5">
                        <span className="text-xs font-semibold text-[#0B0C10]">
                          {content.orderSection.contactLabel}
                        </span>
                        <input
                          type="text"
                          required
                          value={contact}
                          onChange={(e) => setContact(e.target.value)}
                          placeholder={content.orderSection.contactPlaceholder}
                          className="w-full px-4 py-3 rounded-lg bg-white border border-[#E4E4E7] text-sm text-[#0B0C10] placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#1D4ED8]"
                        />
                      </label>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <label className="block space-y-1.5">
                        <span className="text-xs font-semibold text-[#0B0C10]">
                          {content.orderSection.nicheLabel}
                        </span>
                        <input
                          type="text"
                          required
                          value={businessNiche}
                          onChange={(e) => setBusinessNiche(e.target.value)}
                          placeholder={content.orderSection.nichePlaceholder}
                          className="w-full px-4 py-3 rounded-lg bg-white border border-[#E4E4E7] text-sm text-[#0B0C10] placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#1D4ED8]"
                        />
                      </label>

                      <label className="block space-y-1.5">
                        <span className="text-xs font-semibold text-[#0B0C10]">
                          {content.orderSection.linkLabel}
                        </span>
                        <input
                          type="text"
                          value={currentLink}
                          onChange={(e) => setCurrentLink(e.target.value)}
                          placeholder={content.orderSection.linkPlaceholder}
                          className="w-full px-4 py-3 rounded-lg bg-white border border-[#E4E4E7] text-sm text-[#0B0C10] placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#1D4ED8]"
                        />
                      </label>
                    </div>

                    <label className="block space-y-1.5">
                      <span className="text-xs font-semibold text-[#0B0C10]">
                        {content.orderSection.notesLabel}
                      </span>
                      <textarea
                        rows={4}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder={content.orderSection.notesPlaceholder}
                        className="w-full px-4 py-3 rounded-lg bg-white border border-[#E4E4E7] text-sm text-[#0B0C10] placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#1D4ED8]"
                      />
                    </label>

                    {formError && (
                      <div
                        role="alert"
                        className="flex items-start gap-2 text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3.5 py-2.5"
                      >
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{formError}</span>
                      </div>
                    )}

                    <div className="pt-1 space-y-3">
                      <button
                        type="submit"
                        className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#1D4ED8] text-white text-sm font-semibold hover:bg-[#1E40AF] transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                      >
                        <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{content.orderSection.submitBtn}</span>
                      </button>

                      <p className="text-xs text-[#71717A] text-center">
                        {content.orderSection.whatsappAltPrefix}{' '}
                        <a
                          href={buildWhatsAppUrl(content.hero.whatsappGreeting)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-[#0B0C10] hover:text-[#1D4ED8] underline underline-offset-2"
                        >
                          {WHATSAPP_DISPLAY}
                        </a>
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Bishkek Map & Direct WhatsApp Contacts */}
        <BishkekMapSection
          lang={lang}
          labels={content.locationSection}
          whatsappGreeting={content.hero.whatsappGreeting}
        />
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[#E4E4E7] py-10">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 text-xs text-[#52525B]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-bold text-[#0B0C10]">Kasi Sarlbk</span>
            <span aria-hidden="true">·</span>
            <span>{content.footer.tagline}</span>
            <span aria-hidden="true">·</span>
            <span>2026</span>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <div
              role="group"
              aria-label={content.languageSwitcherLabel}
              className="inline-flex items-center gap-2"
            >
              {LANGUAGE_OPTIONS.map((option) => (
                <button
                  key={option.code}
                  type="button"
                  aria-pressed={option.code === lang}
                  onClick={() => handleSelectLanguage(option.code)}
                  className={`font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    option.code === lang
                      ? 'text-[#1D4ED8] underline underline-offset-4'
                      : 'text-[#52525B] hover:text-[#0B0C10]'
                  }`}
                >
                  {option.shortLabel}
                </button>
              ))}
            </div>

            <a
              href={buildWhatsAppUrl(content.hero.whatsappGreeting)}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#0B0C10] font-mono tabular-nums transition-colors whitespace-nowrap"
            >
              WhatsApp {WHATSAPP_DISPLAY}
            </a>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#0B0C10] transition-colors whitespace-nowrap"
            >
              Instagram {INSTAGRAM_HANDLE}
            </a>

            <button
              type="button"
              onClick={() => setIsPhotoDrawerOpen(true)}
              className="hover:text-[#1D4ED8] font-medium transition-colors whitespace-nowrap cursor-pointer"
            >
              {content.footer.photosBtn}
            </button>

            <button
              type="button"
              onClick={() => setIsOrdersDrawerOpen(true)}
              className="hover:text-[#1D4ED8] font-medium transition-colors whitespace-nowrap cursor-pointer tabular-nums"
            >
              {content.footer.ordersBtn} ({orders.length})
            </button>
          </div>
        </div>
      </footer>

      <CaseModal
        caseStudy={activeCase}
        labels={content.casesSection}
        onClose={() => setActiveCaseId(null)}
        onOrderSimilar={scrollToOrderWithPackage}
      />

      <OrdersDrawer
        isOpen={isOrdersDrawerOpen}
        orders={orders}
        labels={content.ordersDrawer}
        summaryLabels={content.orderSection}
        onClose={() => setIsOrdersDrawerOpen(false)}
        onUpdateStatus={handleUpdateOrderStatus}
        onDeleteOrder={handleDeleteOrder}
      />

      <PhotoManagerDrawer
        isOpen={isPhotoDrawerOpen}
        photos={customPhotos}
        cases={content.cases}
        labels={content.photoDrawer}
        storageWarning={photoStorageWarning}
        onClose={() => setIsPhotoDrawerOpen(false)}
        onUpdatePhoto={handleUpdatePhoto}
        onResetSlot={handleResetPhotoSlot}
        onResetAll={handleResetAllPhotos}
      />

      <SiteChatBot
        isOpen={isChatOpen}
        lang={lang}
        content={content}
        onOpen={() => setIsChatOpen(true)}
        onClose={() => setIsChatOpen(false)}
        onCreateOrder={handleBotOrderCreated}
      />
    </div>
  );
}
