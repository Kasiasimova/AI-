import {
  STUDIO_IMAGES,
  WHATSAPP_DISPLAY,
  type CaseStudy,
  type OrderAddon,
  type ProcessStep,
  type SitePackage,
  type SitePackageId,
} from './studio';

export type LanguageCode = 'ru' | 'kg' | 'en';

export interface LanguageOption {
  code: LanguageCode;
  shortLabel: string;
  nativeName: string;
  htmlLang: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'ru', shortLabel: 'RU', nativeName: 'Русский', htmlLang: 'ru' },
  { code: 'kg', shortLabel: 'KG', nativeName: 'Кыргызча', htmlLang: 'ky' },
  { code: 'en', shortLabel: 'EN', nativeName: 'English', htmlLang: 'en' },
];

export interface LocalizedContent {
  pageTitle: string;
  nav: {
    ariaLabel: string;
    services: string;
    cases: string;
    order: string;
    location: string;
    cta: string;
  };
  languageSwitcherLabel: string;
  hero: {
    kicker: string;
    headline: string;
    lead: string;
    primaryCta: string;
    whatsappCta: string;
    whatsappGreeting: string;
    instagramNotePrefix: string;
    imageAlt: string;
    imageCaption: string;
    replacePhotoBtn: string;
  };
  heroMetrics: {
    id: string;
    value: string;
    label: string;
    detail: string;
  }[];
  servicesSection: {
    kicker: string;
    title: string;
    subtitle: string;
    daysUnit: string;
    startPriceLabel: string;
    fromPrefix: string;
    selectBtn: string;
  };
  packages: SitePackage[];
  casesSection: {
    kicker: string;
    title: string;
    moreInstagram: string;
    detailsBtn: string;
    modalChallenge: string;
    modalSolution: string;
    modalOrderSimilar: string;
    modalCloseAria: string;
    similarNotePrefix: string;
  };
  cases: CaseStudy[];
  processSection: {
    kicker: string;
    title: string;
  };
  processSteps: ProcessStep[];
  orderSection: {
    kicker: string;
    title: string;
    subtitle: string;
    step1: string;
    step2: string;
    daysPrefix: string;
    estimateTitle: string;
    addonsCountSuffix: string;
    timelineTitle: string;
    timelineNote: string;
    step3: string;
    selectedFormatPrefix: string;
    nameLabel: string;
    namePlaceholder: string;
    contactLabel: string;
    contactPlaceholder: string;
    nicheLabel: string;
    nichePlaceholder: string;
    linkLabel: string;
    linkPlaceholder: string;
    notesLabel: string;
    notesPlaceholder: string;
    submitBtn: string;
    whatsappAltPrefix: string;
    errName: string;
    errContact: string;
    errNiche: string;
    successTagPrefix: string;
    successTagSuffix: string;
    successTitle: string;
    successLead: string;
    sendWhatsappBtn: string;
    copyBtn: string;
    copiedBtn: string;
    instagramBtn: string;
    newOrderBtn: string;
    openOrdersBtn: string;
    summaryHeader: string;
    summaryClient: string;
    summaryContact: string;
    summaryNiche: string;
    summaryLink: string;
    summaryFormat: string;
    summaryAddons: string;
    summaryNoAddons: string;
    summaryEstimate: string;
    summaryNotes: string;
  };
  addons: OrderAddon[];
  locationSection: {
    kicker: string;
    title: string;
    lead: string;
    cityLabel: string;
    defaultCity: string;
    whatsappLabel: string;
    phoneLabel: string;
    whatsappBtn: string;
    recenterBtn: string;
    recenterAria: string;
    mapInfoTitle: string;
    mapMissingKeyTitle: string;
    mapMissingKeyDesc: string;
    mapResolveError: string;
    mapLoadError: string;
    searchQuery: string;
  };
  footer: {
    tagline: string;
    photosBtn: string;
    ordersBtn: string;
  };
  ordersDrawer: {
    title: string;
    subtitle: string;
    closeAria: string;
    emptyTitle: string;
    emptyDesc: string;
    formatLabel: string;
    addonsLabel: string;
    linkLabel: string;
    statusPrefix: string;
    statusLabels: {
      Новая: string;
      'В работе': string;
      Завершена: string;
    };
    copyBtn: string;
    copiedBtn: string;
    deleteAria: string;
    closeBtn: string;
    whatsappFooterGreeting: string;
  };
  photoDrawer: {
    title: string;
    subtitle: string;
    closeAria: string;
    heroSlotLabel: string;
    heroSlotHint: string;
    caseSlotPrefix: string;
    uploadBtn: string;
    resetBtn: string;
    resetAllBtn: string;
    doneBtn: string;
    openInstagram: string;
    updatedNotice: string;
    errorNotice: string;
    resetSlotNotice: string;
    resetAllNotice: string;
    storageWarning: string;
  };
  chatBot: {
    launcherLabel: string;
    testInlineBtn: string;
    headerTitle: string;
    headerSubtitle: string;
    closeAria: string;
    resetAria: string;
    welcomeMessage: string;
    inputPlaceholder: string;
    sendAria: string;
    quickActions: {
      quote: string;
      prices: string;
      howBotsWork: string;
      contacts: string;
    };
    askFormatPrompt: string;
    askNichePrompt: string;
    askContactPrompt: string;
    invalidContactMsg: string;
    orderCreatedPrefix: string;
    sendWhatsappBtn: string;
    pricesReplyTitle: string;
    botsExplainReply: string;
    contactsReply: string;
    greetingReply: string;
    timelineReply: string;
    langBarAria: string;
    langSwitchedMsg: string;
    fallbackReply: string;
  };
}

const RU_CONTENT: LocalizedContent = {
  pageTitle: 'Kasi Sarlbk — Сайты и чат-боты для бизнеса (@kasi_sarlbk)',
  nav: {
    ariaLabel: 'Основная навигация',
    services: 'Услуги',
    cases: 'Кейсы',
    order: 'Расчёт',
    location: 'Бишкек',
    cta: 'Заказать сайт',
  },
  languageSwitcherLabel: 'Выбор языка сайта',
  hero: {
    kicker: 'Бишкек · Сайты и чат-боты для бизнеса · @kasi_sarlbk',
    headline: 'Сайты и чат-боты для бизнеса, которые приводят заявки 24/7',
    lead: 'Создаём лендинги, корпоративные сайты, интернет-магазины и чат-ботов для WhatsApp, Instagram и Telegram под ключ. Быстрый запуск в Бишкеке и удалённо за 5–21 день.',
    primaryCta: 'Рассчитать и заказать',
    whatsappCta: `WhatsApp ${WHATSAPP_DISPLAY}`,
    whatsappGreeting:
      'Здравствуйте! Хочу обсудить создание сайта или чат-бота для бизнеса.',
    instagramNotePrefix: 'Также принимаем запросы в Instagram',
    imageAlt:
      'Студия веб-разработки Kasi Sarlbk — сайты и чат-боты для бизнеса в Бишкеке',
    imageCaption:
      'Сайты под ключ и автоматизация заявок через чат-боты в WhatsApp и Instagram',
    replacePhotoBtn: 'Заменить фото',
  },
  heroMetrics: [
    {
      id: 'm1',
      value: '5–21 день',
      label: 'Срок запуска проекта',
      detail: 'От прототипа сайта или сценария чат-бота до запуска в работу',
    },
    {
      id: 'm2',
      value: '24/7 автоответ',
      label: 'Сайты и чат-боты',
      detail: 'Приём заявок на сайте и автоматизация ответов в WhatsApp и Instagram',
    },
    {
      id: 'm3',
      value: 'Бишкек · Мир',
      label: 'Лично и удалённо',
      detail: 'Встречи в Бишкеке и онлайн-запуск для компаний по всему СНГ',
    },
    {
      id: 'm4',
      value: 'WhatsApp',
      label: WHATSAPP_DISPLAY,
      detail: 'Быстрый ответ напрямую без посредников и долгих согласований',
    },
  ],
  servicesSection: {
    kicker: 'Услуги и форматы запуска',
    title: 'Сайты и чат-боты под задачи вашего бизнеса',
    subtitle:
      'Выберите нужный формат — стоимость и сроки автоматически подставятся в калькулятор заказа ниже.',
    daysUnit: 'дней',
    startPriceLabel: 'Стоимость старта',
    fromPrefix: 'от',
    selectBtn: 'Выбрать формат',
  },
  packages: [
    {
      id: 'landing',
      number: '01.',
      title: 'Продающий лендинг для услуг и рекламы',
      shortName: 'Лендинг под ключ',
      audience: 'Локальный бизнес, эксперты, салоны, запуск таргета',
      summary:
        'Одностраничный сайт с выверенной структурой, акцентом на выгоду предложения и быстрым захватом заявок в WhatsApp и Instagram.',
      includes: [
        'Прототип и индивидуальный дизайн 6–8 смысловых экранов',
        'Адаптация под мобильные устройства и планшеты',
        'Формы заявок, кнопки WhatsApp / Telegram / Instagram',
        'Подключение домена, SSL и счётчиков аналитики',
      ],
      basePriceUsd: 350,
      baseDaysMin: 7,
      baseDaysMax: 10,
      featured: true,
    },
    {
      id: 'chatbot',
      number: '02.',
      title: 'Чат-боты для WhatsApp, Instagram и Telegram',
      shortName: 'Чат-бот для бизнеса',
      audience: 'Отделы продаж, доставка, клиники, шоурумы и онлайн-школы',
      summary:
        'Автоматизация общения с клиентами 24/7: бот отвечает на частые вопросы, собирает контакты, записывает на услуги и передаёт горячие лиды менеджеру.',
      includes: [
        'Проектирование воронки и сценариев диалога под ваш бизнес',
        'Запуск в WhatsApp Business, Instagram Direct или Telegram',
        'Квалификация клиента, прайс-лист, запись и сбор заявок',
        'Уведомления менеджеру и интеграция с сайтом или Google Таблицами',
      ],
      basePriceUsd: 250,
      baseDaysMin: 5,
      baseDaysMax: 8,
      featured: true,
    },
    {
      id: 'corporate',
      number: '03.',
      title: 'Корпоративный сайт компании',
      shortName: 'Корпоративный сайт',
      audience: 'B2B-компании, клиники, студии, строительный и сервисный бизнес',
      summary:
        'Многостраничный сайт с отдельными страницами услуг, портфолио кейсов, калькулятором и интеграцией заявок в CRM или мессенджер.',
      includes: [
        'До 8 ключевых страниц с единой дизайн-системой',
        'Интерактивные формы записи, квиз или расчёт стоимости',
        'Базовая SEO-структура под поисковые запросы',
        'Обучение команды обновлению текстов и кейсов',
      ],
      basePriceUsd: 650,
      baseDaysMin: 12,
      baseDaysMax: 16,
    },
    {
      id: 'ecommerce',
      number: '04.',
      title: 'Интернет-магазин или каталог товаров',
      shortName: 'Интернет-магазин',
      audience: 'Бренды одежды, мебели, косметики, шоурумы и локальные марки',
      summary:
        'Каталог с фильтрами, карточками товаров, корзиной и удобным оформлением заказа с мобильного телефона.',
      includes: [
        'Каталог с категориями, фильтрацией и поиском',
        'Карточка товара с галереей, размерами и вариантами',
        'Корзина, оформление заказа и отправка заказа в WhatsApp / Telegram',
        'Подготовка к подключению онлайн-оплаты и доставки',
      ],
      basePriceUsd: 950,
      baseDaysMin: 16,
      baseDaysMax: 21,
    },
    {
      id: 'redesign',
      number: '05.',
      title: 'Редизайн и ускорение действующего сайта',
      shortName: 'Редизайн сайта',
      audience: 'Компании, чей сайт устарел визуально или теряет клиентов с мобильных',
      summary:
        'Аудит текущей воронки, обновление интерфейса и перенос на быструю современную базу без потери позиций.',
      includes: [
        'Разбор слабых мест текущих страниц и форм',
        'Чистый современный интерфейс и типографика',
        'Оптимизация скорости загрузки и мобильной навигации',
        'Сохранение домена и перенаправление ссылок',
      ],
      basePriceUsd: 300,
      baseDaysMin: 6,
      baseDaysMax: 9,
    },
  ],
  casesSection: {
    kicker: 'Примеры решений и результаты',
    title: 'Как сайты и чат-боты работают на прибыль бизнеса',
    moreInstagram: 'Больше работ в @kasi_sarlbk',
    detailsBtn: 'Подробнее',
    modalChallenge: 'Задача бизнеса',
    modalSolution: 'Что реализовали',
    modalOrderSimilar: 'Заказать похожий сайт',
    modalCloseAria: 'Закрыть кейс',
    similarNotePrefix: 'Интересует решение по уровню кейса',
  },
  cases: [
    {
      id: 'case-horeca',
      clientType: 'HoReCa и рестораны',
      timeline: 'Запуск за 10 дней',
      title: 'Сайт бронирования и WhatsApp-бот для городского ресторана',
      metric: '+64% онлайн-броней за 2 месяца',
      metricContext: 'после перехода с PDF-меню и ручной записи по телефону',
      summary:
        'Создали быстрый сайт с интерактивным бронированием столов, сезонным меню и автоматическим подтверждением брони в WhatsApp.',
      challenge:
        'Гости приходили из Instagram-рекламы, но терялись в тяжёлых PDF-файлах и не получали быстрый ответ вечером.',
      solution:
        'Спроектировали мобильный сценарий брони в два шага и подключили чат-бот для мгновенных ответов по меню и свободным столам.',
      deliverables: 'Прототип · Дизайн · Форма бронирования · WhatsApp-бот',
      recommendedPackage: 'landing',
      image: STUDIO_IMAGES.restaurant,
    },
    {
      id: 'case-furniture',
      clientType: 'E-commerce и интерьер',
      timeline: 'Запуск за 19 дней',
      title: 'Интернет-магазин дизайнерской мебели и декора',
      metric: 'Конверсия 4,2% вместо 1,8%',
      metricContext: 'в первые 90 дней после релиза нового каталога',
      summary:
        'Заменили разрозненные заказы в Direct на структурированный каталог с фильтрами, размерами и быстрой корзиной.',
      challenge:
        'Менеджеры тратили до 4 часов в день на ручные ответы о ценах и габаритах в переписке, теряя горячих покупателей.',
      solution:
        'Собрали минималистичный каталог с фильтрами по материалу и наличию, прозрачной карточкой товара и заявкой на расчёт доставки.',
      deliverables: 'Каталог · Карточки товаров · Корзина · Интеграция заявок',
      recommendedPackage: 'ecommerce',
      image: STUDIO_IMAGES.ecommerce,
    },
    {
      id: 'case-b2b',
      clientType: 'B2B-услуги и чат-боты',
      timeline: 'Запуск за 14 дней',
      title: 'Корпоративный сайт и автоворонка записи клиентов 24/7',
      metric: '−38% стоимости заявки',
      metricContext: 'в рекламных кампаниях за счёт новой структуры и чат-бота',
      summary:
        'Обновили позиционирование компании, вынесли конкретные кейсы и подключили чат-бота для квалификации заявок в нерабочее время.',
      challenge:
        'Заявки из рекламы вечером оставались без ответа до утра, из-за чего до 40% клиентов уходили к конкурентам.',
      solution:
        'Пересобрали сайт по логике доверия и добавили чат-бот в WhatsApp/Instagram, который за 3 вопроса фиксирует задачу и слот звонка.',
      deliverables: 'Корпоративный сайт · Чат-бот 24/7 · SEO-база · Аналитика',
      recommendedPackage: 'chatbot',
      image: STUDIO_IMAGES.b2b,
    },
  ],
  processSection: {
    kicker: 'Прозрачный процесс',
    title: '4 понятных этапа до запуска проекта',
  },
  processSteps: [
    {
      number: '01.',
      title: 'Бриф и структура',
      duration: '1–2 дня',
      description:
        'Разбираем ваш бизнес, целевых клиентов и сценарии продаж. Фиксируем состав экранов или логику чат-бота, стоимость и сроки.',
    },
    {
      number: '02.',
      title: 'Дизайн и сценарии',
      duration: '2–5 дней',
      description:
        'Создаём чистый визуальный макет для десктопа и смартфона, прописываем тексты и ветки автоответов чат-бота.',
    },
    {
      number: '03.',
      title: 'Разработка и интеграции',
      duration: '3–8 дней',
      description:
        'Верстаем быстрый адаптивный сайт, настраиваем формы, чат-ботов в WhatsApp / Instagram / Telegram и базовое SEO.',
    },
    {
      number: '04.',
      title: 'Запуск и поддержка',
      duration: '1–2 дня',
      description:
        'Подключаем домен, SSL и аналитику, тестируем заявки на реальных устройствах и передаём готовый инструмент вашей команде.',
    },
  ],
  orderSection: {
    kicker: `Онлайн-расчёт и приём заказов · WhatsApp ${WHATSAPP_DISPLAY}`,
    title: 'Рассчитайте стоимость и оставьте заявку',
    subtitle:
      `Отметьте тип сайта или чат-бота и нужные опции слева — сразу увидите ориентировочный бюджет и срок. После отправки заказ можно в один клик переслать в WhatsApp ${WHATSAPP_DISPLAY}.`,
    step1: '1. Выберите тип решения',
    step2: '2. Дополнительные опции (по желанию)',
    daysPrefix: 'Срок:',
    estimateTitle: 'Предварительный расчёт',
    addonsCountSuffix: 'доп. опц.',
    timelineTitle: 'Ориентировочный срок',
    timelineNote: 'Точная смета после брифа',
    step3: '3. Контакты и задача',
    selectedFormatPrefix: 'Выбран формат:',
    nameLabel: 'Ваше имя *',
    namePlaceholder: 'Айгерим / Азамат',
    contactLabel: 'WhatsApp, телефон или Telegram *',
    contactPlaceholder: '+996 500 000 000 или @nick',
    nicheLabel: 'Ниша вашего бизнеса *',
    nichePlaceholder: 'Стоматология, бренд одежды, доставка...',
    linkLabel: 'Instagram или текущий сайт',
    linkPlaceholder: '@yourbusiness (если есть)',
    notesLabel: 'Коротко о задаче и пожеланиях',
    notesPlaceholder:
      'Опишите, нужен ли сайт, чат-бот для WhatsApp/Instagram или оба решения сразу, и желаемые сроки запуска...',
    submitBtn: 'Оформить заявку',
    whatsappAltPrefix: 'Или напишите сразу в WhatsApp',
    errName: 'Укажите ваше имя, чтобы мы знали, как к вам обращаться.',
    errContact: 'Укажите корректный телефон, WhatsApp, Telegram (@username) или email.',
    errNiche: 'Укажите сферу вашего бизнеса (например: салон, клиника, магазин, услуги).',
    successTagPrefix: 'Заказ',
    successTagSuffix: 'сформирован',
    successTitle: 'Отправьте готовый расчёт в WhatsApp',
    successLead: `Заявка сохранена в журнале заказов. Нажмите кнопку ниже, чтобы сразу открыть WhatsApp (${WHATSAPP_DISPLAY}) с уже заполненным текстом вашего заказа.`,
    sendWhatsappBtn: 'Отправить в WhatsApp',
    copyBtn: 'Копировать текст',
    copiedBtn: 'Скопировано',
    instagramBtn: 'Instagram',
    newOrderBtn: 'Оформить ещё один заказ',
    openOrdersBtn: 'Открыть журнал заявок',
    summaryHeader: 'Заказ',
    summaryClient: 'Клиент',
    summaryContact: 'Контакт',
    summaryNiche: 'Ниша бизнеса',
    summaryLink: 'Ссылка / Instagram',
    summaryFormat: 'Формат',
    summaryAddons: 'Опции',
    summaryNoAddons: 'Без дополнительных опций',
    summaryEstimate: 'Ориентировочный расчёт',
    summaryNotes: 'Комментарий',
  },
  addons: [
    {
      id: 'whatsapp-bot',
      title: 'Чат-бот WhatsApp / Instagram Direct в связке с сайтом',
      description:
        'Автоответы клиентам 24/7, прайс-меню и автоматическая передача заявки менеджеру',
      priceUsd: 180,
      extraDays: 3,
    },
    {
      id: 'telegram',
      title: 'Мгновенные заявки в Telegram и WhatsApp',
      description: 'Настройка отправки каждой заявки с сайта напрямую в ваш рабочий чат',
      priceUsd: 60,
      extraDays: 1,
    },
    {
      id: 'copywriting',
      title: 'Проработка текстов и офферов',
      description:
        'Написание заголовков, описаний услуг и сценариев диалогов под вашу аудиторию',
      priceUsd: 90,
      extraDays: 2,
    },
    {
      id: 'seo',
      title: 'Расширенная SEO-настройка и метрика',
      description: 'Метатеги, карта сайта, микроразметка и цели конверсии для рекламы',
      priceUsd: 70,
      extraDays: 1,
    },
    {
      id: 'multilang',
      title: 'Многоязычная версия (RU / KG / EN)',
      description: 'Переключатель языков и вёрстка всех экранов в мультиязычном формате',
      priceUsd: 120,
      extraDays: 3,
    },
    {
      id: 'priority',
      title: 'Ускоренный запуск (приоритет)',
      description: 'Сокращение сроков сдачи за счёт выделенного приоритетного графика',
      priceUsd: 150,
      extraDays: -2,
    },
  ],
  locationSection: {
    kicker: 'Локация и прямая связь',
    title: 'Работаем в Бишкеке и удалённо по всему миру',
    lead: 'Можем обсудить проект на встрече в Бишкеке или созвониться онлайн. Напишите в WhatsApp — ответим, подскажем формат сайта или чат-бота и сделаем расчёт.',
    cityLabel: 'Город',
    defaultCity: 'Бишкек, Кыргызстан',
    whatsappLabel: 'WhatsApp (быстрый ответ)',
    phoneLabel: 'Телефон',
    whatsappBtn: 'Написать в WhatsApp',
    recenterBtn: 'Центр Бишкека',
    recenterAria: 'Центрировать карту на Бишкеке',
    mapInfoTitle: 'Kasi Sarlbk · Сайты и чат-боты',
    mapMissingKeyTitle: 'Интерактивная карта Бишкека',
    mapMissingKeyDesc:
      'Для отображения карты требуется переменная окружения VITE_GOOGLE_MAPS_API_KEY.',
    mapResolveError: 'Не удалось определить координаты Бишкека через Google Карты.',
    mapLoadError:
      'Не удалось загрузить данные локации. Проверьте сеть или лимит Google Карт.',
    searchQuery: 'Бишкек, Кыргызстан',
  },
  footer: {
    tagline: 'Бишкек · Сайты и чат-боты для бизнеса',
    photosBtn: 'Загрузить свои фото',
    ordersBtn: 'Журнал заявок',
  },
  ordersDrawer: {
    title: 'Входящие заявки',
    subtitle: 'Заказы на разработку сайтов и чат-ботов с этой страницы',
    closeAria: 'Закрыть журнал заявок',
    emptyTitle: 'Заявок пока нет',
    emptyDesc: 'После отправки формы расчёта новый заказ сразу появится в этом списке.',
    formatLabel: 'Формат:',
    addonsLabel: 'Опции:',
    linkLabel: 'Ссылка:',
    statusPrefix: 'Статус:',
    statusLabels: {
      Новая: 'Новая',
      'В работе': 'В работе',
      Завершена: 'Завершена',
    },
    copyBtn: 'Копировать',
    copiedBtn: 'Скопировано',
    deleteAria: 'Удалить заявку',
    closeBtn: 'Закрыть',
    whatsappFooterGreeting: 'Здравствуйте! По поводу заявки на сайт / чат-бот.',
  },
  photoDrawer: {
    title: 'Ваши фото из Instagram',
    subtitle:
      'Instagram закрывает автоматический доступ к фото @kasi_sarlbk — загрузите нужные кадры с телефона или компьютера здесь',
    closeAria: 'Закрыть панель фото',
    heroSlotLabel: 'Главное фото (первый экран)',
    heroSlotHint: 'Ваше личное фото или рабочее фото из Instagram',
    caseSlotPrefix: 'Кейс',
    uploadBtn: 'Загрузить своё фото',
    resetBtn: 'Сбросить',
    resetAllBtn: 'Сбросить все',
    doneBtn: 'Готово',
    openInstagram: 'Открыть @kasi_sarlbk',
    updatedNotice: 'Фотография обновлена и сохранена.',
    errorNotice:
      'Не удалось загрузить файл. Выберите изображение в формате JPG, PNG или WebP.',
    resetSlotNotice: 'Возвращено исходное изображение для этого блока.',
    resetAllNotice: 'Все фотографии сброшены к исходным.',
    storageWarning:
      'Фото применено, но общий размер превысил лимит памяти браузера.',
  },
  chatBot: {
    launcherLabel: 'Открыть чат-бот консультант',
    testInlineBtn: 'Протестировать чат-бот на сайте',
    headerTitle: 'Чат-бот Kasi Sarlbk',
    headerSubtitle: 'Подбор сайта или бота · Расчёт за 1 минуту',
    closeAria: 'Свернуть чат-бот',
    resetAria: 'Начать диалог заново',
    welcomeMessage:
      'Здравствуйте! Я интерактивный чат-бот Kasi Sarlbk. Помогу выбрать сайт или чат-бот для вашего бизнеса, рассчитать стоимость и оформить заявку. С чего начнём?',
    inputPlaceholder: 'Напишите вопрос или нишу бизнеса...',
    sendAria: 'Отправить сообщение',
    quickActions: {
      quote: 'Рассчитать и заказать',
      prices: 'Цены и сроки',
      howBotsWork: 'Как работает чат-бот?',
      contacts: 'Бишкек и WhatsApp',
    },
    askFormatPrompt: 'Выберите, что нужно для вашего бизнеса:',
    askNichePrompt:
      'Отлично! Напишите, какая у вас сфера бизнеса (например: салон, доставка, клиника, магазин)?',
    askContactPrompt:
      'Понял вас. Оставьте ваш WhatsApp, телефон или Telegram (@username), чтобы мы зафиксировали расчёт:',
    invalidContactMsg:
      'Укажите, пожалуйста, корректный номер телефона, WhatsApp или @username (минимум 4 символа).',
    orderCreatedPrefix: 'Заявка оформлена и сохранена в журнале:',
    sendWhatsappBtn: 'Перейти в WhatsApp +996 506 633 233',
    pricesReplyTitle: 'Актуальные форматы и стартовая стоимость:',
    botsExplainReply:
      'Бизнес чат-бот работает 24/7 в WhatsApp, Instagram Direct и Telegram: отвечает на частые вопросы, показывает прайс, собирает контакты и передаёт готовую заявку вам в чат. Срок запуска — 5–8 дней.',
    contactsReply: `Работаем в Бишкеке и удалённо по всему миру. Быстрее всего отвечаем в WhatsApp ${WHATSAPP_DISPLAY} или в Instagram @kasi_sarlbk.`,
    greetingReply:
      'Здравствуйте! Я отвечаю на русском, кыргызском и английском языках. Подскажу стоимость сайта или чат-бота и помогу оформить заявку.',
    timelineReply:
      'Сроки запуска: чат-бот — 5–8 дней, лендинг — 7–10 дней, корпоративный сайт — 12–16 дней, интернет-магазин — 16–21 день.',
    langBarAria: 'Язык ответов чат-бота',
    langSwitchedMsg: 'Хорошо, переключился на русский язык. Чем помочь по сайту или чат-боту?',
    fallbackReply:
      'Могу сразу рассчитать стоимость сайта или чат-бота под вашу задачу, подсказать сроки или соединить с нами в WhatsApp. Выберите вариант ниже или напишите вопрос.',
  },
};

const KG_CONTENT: LocalizedContent = {
  pageTitle: 'Kasi Sarlbk — Бизнес үчүн сайттар жана чат-боттор (@kasi_sarlbk)',
  nav: {
    ariaLabel: 'Негизги навигация',
    services: 'Кызматтар',
    cases: 'Кейстер',
    order: 'Эсептөө',
    location: 'Бишкек',
    cta: 'Сайт буюртмалоо',
  },
  languageSwitcherLabel: 'Сайттын тилин тандоо',
  hero: {
    kicker: 'Бишкек · Бизнес үчүн сайттар жана чат-боттор · @kasi_sarlbk',
    headline: '24/7 өтүнмө алып келүүчү бизнес сайттар жана чат-боттор',
    lead: 'WhatsApp, Instagram жана Telegram үчүн лендингдерди, корпоративдик сайттарды, интернет-дүкөндөрдү жана чат-ботторду толугу менен иштеп чыгабыз. Бишкекте жана аралыктан 5–21 күндө ишке киргизебиз.',
    primaryCta: 'Эсептөө жана буюртма',
    whatsappCta: `WhatsApp ${WHATSAPP_DISPLAY}`,
    whatsappGreeting:
      'Саламатсызбы! Бизнес үчүн сайт же чат-бот жасатуу боюнча сүйлөшкүм келет.',
    instagramNotePrefix: 'Ошондой эле Instagram аркылуу кабыл алабыз:',
    imageAlt:
      'Kasi Sarlbk веб-студиясы — Бишкекте бизнес үчүн сайттар жана чат-боттор',
    imageCaption:
      'Толук кандуу сайттар жана WhatsApp / Instagram чат-боттору аркылуу өтүнмөлөрдү автоматташтыруу',
    replacePhotoBtn: 'Сүрөттү алмаштыруу',
  },
  heroMetrics: [
    {
      id: 'm1',
      value: '5–21 күн',
      label: 'Ишке киргизүү мөөнөтү',
      detail: 'Сайт прототибинен же чат-бот сценарийинен даяр жыйынтыкка чейин',
    },
    {
      id: 'm2',
      value: '24/7 автожооп',
      label: 'Сайттар жана чат-боттор',
      detail: 'Сайттан буюртма кабыл алуу жана WhatsApp / Instagram жоопторун автоматташтыруу',
    },
    {
      id: 'm3',
      value: 'Бишкек · Дүйнө',
      label: 'Жеке жана аралыктан',
      detail: 'Бишкекте жолугушуу жана дүйнө жүзү боюнча онлайн иштешүү',
    },
    {
      id: 'm4',
      value: 'WhatsApp',
      label: WHATSAPP_DISPLAY,
      detail: 'Ортомчусуз түз байланыш жана 24 саат ичинде ыкчам жооп',
    },
  ],
  servicesSection: {
    kicker: 'Кызматтар жана форматтар',
    title: 'Бизнесиңиздин максатына ылайык сайттар жана чат-боттор',
    subtitle:
      'Ылайыктуу форматты тандаңыз — баасы жана мөөнөтү төмөндөгү буюртма калькуляторуна автоматтык түрдө кошулат.',
    daysUnit: 'күн',
    startPriceLabel: 'Баштапкы баасы',
    fromPrefix: 'баштап',
    selectBtn: 'Форматты тандоо',
  },
  packages: [
    {
      id: 'landing',
      number: '01.',
      title: 'Кызматтар жана жарнама үчүн сатуучу лендинг',
      shortName: 'Лендинг сайт',
      audience: 'Жергиликтүү бизнес, эксперттер, салондор, таргет жарнама',
      summary:
        'Сунуштун артыкчылыгын так көрсөткөн жана WhatsApp менен Instagram аркылуу тез өтүнмө чогулткан бир беттик сайт.',
      includes: [
        '6–8 маанилүү блоктон турган прототип жана жеке дизайн',
        'Смартфон жана планшеттерге толук ыңгайлаштыруу',
        'Өтүнмө формалары, WhatsApp / Telegram / Instagram баскычтары',
        'Домен, SSL коопсуздук жана аналитиканы кошуу',
      ],
      basePriceUsd: 350,
      baseDaysMin: 7,
      baseDaysMax: 10,
      featured: true,
    },
    {
      id: 'chatbot',
      number: '02.',
      title: 'WhatsApp, Instagram жана Telegram үчүн чат-боттор',
      shortName: 'Бизнес чат-бот',
      audience: 'Сатуу бөлүмдөрү, жеткирүү, клиникалар, шоурумдар жана окуу борборлору',
      summary:
        'Кардарлар менен 24/7 автоматтык баарлашуу: бот суроолорго жооп берет, прайс жөнөтөт, кызматтарга жазат жана даяр кардарды менеджерге өткөрөт.',
      includes: [
        'Бизнесиңизге ылайык диалог сценарийин жана воронкасын түзүү',
        'WhatsApp Business, Instagram Direct же Telegramда ишке киргизүү',
        'Кардарды тактоо, баа тизмеси, жазылуу жана буюртма топтоо',
        'Менеджерге билдирүү жана сайт же Google Таблица менен байланыштыруу',
      ],
      basePriceUsd: 250,
      baseDaysMin: 5,
      baseDaysMax: 8,
      featured: true,
    },
    {
      id: 'corporate',
      number: '03.',
      title: 'Компаниянын корпоративдик сайты',
      shortName: 'Корпоративдик сайт',
      audience: 'B2B компаниялар, клиникалар, курулуш жана тейлөө бизнеси',
      summary:
        'Кызматтар баракчалары, кейстер портфолиосу, баа эсептегичи жана CRM же мессенджерге байланган көп беттик сайт.',
      includes: [
        'Бирдиктүү дизайн-системадагы 8ге чейинки негизги беттер',
        'Онлайн жазылуу, квиз же баа эсептөө формалары',
        'Издөө системалары үчүн базалык SEO түзүмү',
        'Тексттерди жана кейстерди жаңылоо боюнча үйрөтүү',
      ],
      basePriceUsd: 650,
      baseDaysMin: 12,
      baseDaysMax: 16,
    },
    {
      id: 'ecommerce',
      number: '04.',
      title: 'Интернет-дүкөн же товарлар каталогу',
      shortName: 'Интернет-дүкөн',
      audience: 'Кийим, эмерек, косметика бренддери, шоурумдар жана дүкөндөр',
      summary:
        'Фильтрлери, товар карточкалары, себети жана телефондон оңой буюртма берүү мүмкүнчүлүгү бар заманбап каталог.',
      includes: [
        'Категориялар, фильтрлер жана издөө менен товар каталогу',
        'Сүрөт галереясы, өлчөмдөрү жана варианттары бар карточка',
        'Себет, буюртманы тариздөө жана WhatsApp / Telegramга жөнөтүү',
        'Онлайн төлөм жана жеткирүү кызматтарын кошууга даярдоо',
      ],
      basePriceUsd: 950,
      baseDaysMin: 16,
      baseDaysMax: 21,
    },
    {
      id: 'redesign',
      number: '05.',
      title: 'Учурдагы сайтты жаңылоо жана тездетүү',
      shortName: 'Сайтты редизайндоо',
      audience: 'Сайты эскирип калган же мобилдик колдонуучуларды жоготкон компаниялар',
      summary:
        'Учурдагы сайтты талдап, дизайнын жаңылоо жана издөөдөгү ордун жоготпостон тез заманбап базага көчүрүү.',
      includes: [
        'Учурдагы баракчалардын жана формалардын кемчиликтерин талдоо',
        'Заманбап таза интерфейс жана так типографика',
        'Жүктөлүү ылдамдыгын жана мобилдик ыңгайлуулукту жогорулатуу',
        'Доменди жана шилтемелерди толук сактап калуу',
      ],
      basePriceUsd: 300,
      baseDaysMin: 6,
      baseDaysMax: 9,
    },
  ],
  casesSection: {
    kicker: 'Чечимдердин мисалдары жана жыйынтыктар',
    title: 'Сайттар жана чат-боттор бизнес кирешесин кантип өстүрөт',
    moreInstagram: 'Көбүрөөк иштер @kasi_sarlbk баракчасында',
    detailsBtn: 'Кененирээк',
    modalChallenge: 'Бизнестин маселеси',
    modalSolution: 'Эмне жасалды',
    modalOrderSimilar: 'Ушундай сайт буюртмалоо',
    modalCloseAria: 'Кейсти жабуу',
    similarNotePrefix: 'Ушул кейс деңгээлиндеги чечим кызыктырат:',
  },
  cases: [
    {
      id: 'case-horeca',
      clientType: 'HoReCa жана ресторандар',
      timeline: '10 күндө ишке кирди',
      title: 'Шаардык ресторан үчүн стол брондоо сайты жана WhatsApp-бот',
      metric: '2 айда +64% онлайн-бронь',
      metricContext: 'PDF-менюдан жана телефон аркылуу жазылуудан өткөндөн кийин',
      summary:
        'Столду тез брондоо, сезондук меню жана WhatsApp аркылуу автоматтык ырастоосу бар ылдам сайт түздүк.',
      challenge:
        'Коноктор Instagram жарнамасынан келип, оор PDF-файлдардан адашып, кечинде ыкчам жооп ала албай калышчу.',
      solution:
        'Телефондон эки кадамда брондоо формасын жана меню боюнча заматта жооп берген WhatsApp чат-ботун ишке киргиздик.',
      deliverables: 'Прототип · Дизайн · Брондоо формасы · WhatsApp-бот',
      recommendedPackage: 'landing',
      image: STUDIO_IMAGES.restaurant,
    },
    {
      id: 'case-furniture',
      clientType: 'E-commerce жана интерьер',
      timeline: '19 күндө ишке кирди',
      title: 'Дизайнердик эмерек жана декор интернет-дүкөнү',
      metric: 'Конверсия 1,8%дан 4,2%га өстү',
      metricContext: 'жаңы каталог ишке кирген алгачкы 90 күндө',
      summary:
        'Directтеги чачыранды буюртмаларды фильтрлери, өлчөмдөрү жана ыңгайлуу себети бар так каталогго өткөрдүк.',
      challenge:
        'Менеджерлер күнүнө 4 саатка чейин баа жана өлчөмдөрдү кол менен жазып, тез сатып алуучуларды жоготуп жатышкан.',
      solution:
        'Материал жана бар-жоктугу боюнча фильтрлери бар минимализм стилиндеги каталог жана жеткирүү эсебин түздүк.',
      deliverables: 'Каталог · Товар карточкалары · Себет · Буюртма интеграциясы',
      recommendedPackage: 'ecommerce',
      image: STUDIO_IMAGES.ecommerce,
    },
    {
      id: 'case-b2b',
      clientType: 'B2B кызматтар жана чат-боттор',
      timeline: '14 күндө ишке кирди',
      title: 'Корпоративдик сайт жана 24/7 кардар жазуу автоворонкасы',
      metric: 'Өтүнмөнүн баасы −38% арзандады',
      metricContext: 'жаңы түзүм жана чат-боттун эсебинен жарнамада',
      summary:
        'Компаниянын беделин жаңылап, кейстерди чыгарып, жумуштан тышкаркы убакта да өтүнмө кабыл алган чат-бот коштук.',
      challenge:
        'Кечинде келген жарнама өтүнмөлөрү эртең мененкиге чейин жоопсуз калып, кардарлардын 40%ы атаандаштарга кетчү.',
      solution:
        'Ишеним жараткан сайт түзүмүн жана 3 суроо менен маселени тактап, чалуу убактысын белгилеген WhatsApp/Instagram ботун орноттук.',
      deliverables: 'Корпоративдик сайт · Чат-бот 24/7 · SEO базасы · Аналитика',
      recommendedPackage: 'chatbot',
      image: STUDIO_IMAGES.b2b,
    },
  ],
  processSection: {
    kicker: 'Ачык-айкын процесс',
    title: 'Долбоорду ишке киргизүүнүн 4 так этабы',
  },
  processSteps: [
    {
      number: '01.',
      title: 'Бриф жана түзүм',
      duration: '1–2 күн',
      description:
        'Бизнесиңизди, максаттуу кардарларды жана сатуу жолдорун талдайбыз. Экрандардын курамын же бот сценарийин, баасын жана мөөнөтүн бекитебиз.',
    },
    {
      number: '02.',
      title: 'Дизайн жана сценарийлер',
      duration: '2–5 күн',
      description:
        'Компьютер жана смартфон үчүн таза визуалдык макет түзөбүз, тексттерди жана чат-боттун жооп бутактарын жазабыз.',
    },
    {
      number: '03.',
      title: 'Иштеп чыгуу жана интеграция',
      duration: '3–8 күн',
      description:
        'Ылдам адаптивдүү сайтты версткалайбыз, формаларды, WhatsApp / Instagram / Telegram чат-ботторун жана SEOну тууралайбыз.',
    },
    {
      number: '04.',
      title: 'Ишке киргизүү жана колдоо',
      duration: '1–2 күн',
      description:
        'Домен, SSL жана аналитиканы туташтырып, өтүнмөлөрдү текшеребиз жана даяр системаны командаңызга өткөрүп беребиз.',
    },
  ],
  orderSection: {
    kicker: `Онлайн-эсептөө жана буюртма · WhatsApp ${WHATSAPP_DISPLAY}`,
    title: 'Баасын эсептеп, өтүнмө калтырыңыз',
    subtitle:
      `Сол жактан сайттын же чат-боттун түрүн жана кошумча опцияларды белгилеңиз — болжолдуу баасы менен мөөнөтү дароо чыгат. Даяр буюртманы бир баскыч менен WhatsAppка (${WHATSAPP_DISPLAY}) жөнөтө аласыз.`,
    step1: '1. Чечимдин түрүн тандаңыз',
    step2: '2. Кошумча мүмкүнчүлүктөр (каалоо боюнча)',
    daysPrefix: 'Мөөнөтү:',
    estimateTitle: 'Болжолдуу эсептөө',
    addonsCountSuffix: 'кошумча опция',
    timelineTitle: 'Болжолдуу мөөнөтү',
    timelineNote: 'Так смета брифтен кийин бекитилет',
    step3: '3. Байланыш жана тапшырма',
    selectedFormatPrefix: 'Тандалган формат:',
    nameLabel: 'Атыңыз *',
    namePlaceholder: 'Айгерим / Азамат',
    contactLabel: 'WhatsApp, телефон же Telegram *',
    contactPlaceholder: '+996 500 000 000 же @nick',
    nicheLabel: 'Бизнесиңиздин багыты *',
    nichePlaceholder: 'Стоматология, кийим бренди, жеткирүү...',
    linkLabel: 'Instagram же учурдагы сайт',
    linkPlaceholder: '@yourbusiness (бар болсо)',
    notesLabel: 'Тапшырма боюнча кыскача маалымат',
    notesPlaceholder:
      'Сайт, WhatsApp/Instagram чат-боту же экөө тең керекпи, кандай кызматтар бар жана качан баштоону пландап жатканыңызды жазыңыз...',
    submitBtn: 'Өтүнмөнү тариздөө',
    whatsappAltPrefix: 'Же дароо WhatsAppка жазыңыз:',
    errName: 'Сизге кантип кайрылууну билүү үчүн атыңызды жазыңыз.',
    errContact: 'Телефон номериңизди, WhatsApp, Telegram (@username) же email көрсөтүңүз.',
    errNiche: 'Бизнесиңиздин багытын жазыңыз (мисалы: салон, клиника, дүкөн, кызматтар).',
    successTagPrefix: 'Буюртма',
    successTagSuffix: 'түзүлдү',
    successTitle: 'Даяр эсепти WhatsApp аркылуу жөнөтүңүз',
    successLead: `Өтүнмө буюртмалар журналында сакталды. Төмөнкү баскычты басып, даяр буюртма тексти менен WhatsAppты (${WHATSAPP_DISPLAY}) дароо ачыңыз.`,
    sendWhatsappBtn: 'WhatsAppка жөнөтүү',
    copyBtn: 'Текстти көчүрүү',
    copiedBtn: 'Көчүрүлдү',
    instagramBtn: 'Instagram',
    newOrderBtn: 'Дагы бир буюртма берүү',
    openOrdersBtn: 'Өтүнмөлөр журналын ачуу',
    summaryHeader: 'Буюртма',
    summaryClient: 'Кардар',
    summaryContact: 'Байланыш',
    summaryNiche: 'Бизнес багыты',
    summaryLink: 'Шилтеме / Instagram',
    summaryFormat: 'Формат',
    summaryAddons: 'Кошумча опциялар',
    summaryNoAddons: 'Кошумча опциясыз',
    summaryEstimate: 'Болжолдуу баасы',
    summaryNotes: 'Комментарий',
  },
  addons: [
    {
      id: 'whatsapp-bot',
      title: 'Сайт менен байланган WhatsApp / Instagram чат-боту',
      description:
        'Кардарларга 24/7 автожооп, прайс-меню жана өтүнмөнү менеджерге автоматтык жөнөтүү',
      priceUsd: 180,
      extraDays: 3,
    },
    {
      id: 'telegram',
      title: 'Telegram жана WhatsAppка ыкчам билдирүүлөр',
      description: 'Сайттан түшкөн ар бир өтүнмөнү түз жумушчу чатыңызга жөнөтүү',
      priceUsd: 60,
      extraDays: 1,
    },
    {
      id: 'copywriting',
      title: 'Тексттерди жана офферлерди иштеп чыгуу',
      description: 'Аудиторияңызга ылайык сатуучу баш сөздөрдү жана бот сценарийлерин жазуу',
      priceUsd: 90,
      extraDays: 2,
    },
    {
      id: 'seo',
      title: 'Кеңейтилген SEO жана аналитика',
      description: 'Метатегдер, сайт картасы, микроразметка жана жарнама максаттары',
      priceUsd: 70,
      extraDays: 1,
    },
    {
      id: 'multilang',
      title: 'Көп тилдүү версия (RU / KG / EN)',
      description: 'Тил алмаштыргыч жана бардык блокторду бир нече тилде даярдоо',
      priceUsd: 120,
      extraDays: 3,
    },
    {
      id: 'priority',
      title: 'Ыкчам ишке киргизүү (артыкчылык)',
      description: 'Атайын график менен долбоорду тапшыруу мөөнөтүн кыскартуу',
      priceUsd: 150,
      extraDays: -2,
    },
  ],
  locationSection: {
    kicker: 'Жайгашкан жер жана түз байланыш',
    title: 'Бишкекте жана бүт дүйнө боюнча аралыктан иштейбиз',
    lead: 'Долбоорду Бишкекте жолугуп же онлайн чалуу аркылуу талкуулай алабыз. WhatsAppка жазыңыз — ылайыктуу сайт же чат-бот форматын сунуштап, баасын эсептеп беребиз.',
    cityLabel: 'Шаар',
    defaultCity: 'Бишкек, Кыргызстан',
    whatsappLabel: 'WhatsApp (ыкчам жооп)',
    phoneLabel: 'Телефон',
    whatsappBtn: 'WhatsAppка жазуу',
    recenterBtn: 'Бишкектин борбору',
    recenterAria: 'Картаны Бишкекке борборлоштуруу',
    mapInfoTitle: 'Kasi Sarlbk · Сайттар жана чат-боттор',
    mapMissingKeyTitle: 'Бишкектин интерактивдүү картасы',
    mapMissingKeyDesc:
      'Картаны көрсөтүү үчүн VITE_GOOGLE_MAPS_API_KEY чөйрө өзгөрмөсү талап кылынат.',
    mapResolveError: 'Google Карта аркылуу Бишкектин координаттарын аныктоо мүмкүн болбоду.',
    mapLoadError:
      'Локация маалыматын жүктөө мүмкүн болбоду. Интернетти же Google Карта лимитин текшериңиз.',
    searchQuery: 'Бишкек, Кыргызстан',
  },
  footer: {
    tagline: 'Бишкек · Бизнес үчүн сайттар жана чат-боттор',
    photosBtn: 'Өз сүрөттөрүмдү жүктөө',
    ordersBtn: 'Өтүнмөлөр журналы',
  },
  ordersDrawer: {
    title: 'Келген өтүнмөлөр',
    subtitle: 'Бул баракча аркылуу берилген сайт жана чат-бот буюртмалары',
    closeAria: 'Өтүнмөлөр журналын жабуу',
    emptyTitle: 'Азырынча өтүнмөлөр жок',
    emptyDesc: 'Эсептөө формасы жөнөтүлгөндөн кийин жаңы буюртма ушул тизмеде пайда болот.',
    formatLabel: 'Формат:',
    addonsLabel: 'Опциялар:',
    linkLabel: 'Шилтеме:',
    statusPrefix: 'Статус:',
    statusLabels: {
      Новая: 'Жаңы',
      'В работе': 'Иштелүүдө',
      Завершена: 'Аяктады',
    },
    copyBtn: 'Көчүрүү',
    copiedBtn: 'Көчүрүлдү',
    deleteAria: 'Өтүнмөнү өчүрүү',
    closeBtn: 'Жабуу',
    whatsappFooterGreeting: 'Саламатсызбы! Сайт / чат-бот боюнча өтүнмө тууралуу.',
  },
  photoDrawer: {
    title: 'Instagramдагы сүрөттөрүңүз',
    subtitle:
      'Instagram @kasi_sarlbk сүрөттөрүн автоматтык түрдө ачууга уруксат бербейт — керектүү кадрларды телефондон же компьютерден ушул жерден жүктөңүз',
    closeAria: 'Сүрөт панелин жабуу',
    heroSlotLabel: 'Негизги сүрөт (биринчи экран)',
    heroSlotHint: 'Instagramдагы жеке же жумушчу сүрөтүңүз',
    caseSlotPrefix: 'Кейс',
    uploadBtn: 'Өз сүрөтүмдү жүктөө',
    resetBtn: 'Баштапкыга кайтаруу',
    resetAllBtn: 'Баарын баштапкыга кайтаруу',
    doneBtn: 'Даяр',
    openInstagram: '@kasi_sarlbk баракчасын ачуу',
    updatedNotice: 'Сүрөт жаңыланды жана сакталды.',
    errorNotice: 'Файлды жүктөө мүмкүн болбоду. JPG, PNG же WebP форматын тандаңыз.',
    resetSlotNotice: 'Бул блок үчүн баштапкы сүрөт кайтарылды.',
    resetAllNotice: 'Бардык сүрөттөр баштапкы абалына келтирилди.',
    storageWarning:
      'Сүрөт колдонулду, бирок жалпы көлөмү браузердин эс тутумунун чегинен ашты.',
  },
  chatBot: {
    launcherLabel: 'Чат-бот консультантты ачуу',
    testInlineBtn: 'Чат-ботту сайттан текшерип көрүү',
    headerTitle: 'Kasi Sarlbk чат-боту',
    headerSubtitle: 'Сайт же бот тандоо · 1 мүнөттө эсептөө',
    closeAria: 'Чат-ботту жабуу',
    resetAria: 'Маекти башынан баштоо',
    welcomeMessage:
      'Саламатсызбы! Мен Kasi Sarlbk интерактивдүү чат-ботумун. Бизнесиңиз үчүн сайт же чат-бот тандоого, баасын эсептөөгө жана өтүнмө калтырууга жардам берем. Эмнеден баштайлы?',
    inputPlaceholder: 'Сурооңузду же бизнес багытын жазыңыз...',
    sendAria: 'Билдирүү жөнөтүү',
    quickActions: {
      quote: 'Эсептөө жана буюртма',
      prices: 'Баалар жана мөөнөт',
      howBotsWork: 'Чат-бот кантип иштейт?',
      contacts: 'Бишкек жана WhatsApp',
    },
    askFormatPrompt: 'Бизнесиңиз үчүн эмне керек экенин тандаңыз:',
    askNichePrompt:
      'Жакшы! Бизнесиңиз кайсы тармакта (мисалы: салон, жеткирүү, клиника, дүкөн)?',
    askContactPrompt:
      'Түшүнүктүү. Эсептөөнү бекитүү үчүн WhatsApp номериңизди, телефон же Telegram (@username) калтырыңыз:',
    invalidContactMsg:
      'Сураныч, туура телефон номерин, WhatsApp же @username жазыңыз (кеминде 4 белги).',
    orderCreatedPrefix: 'Өтүнмө түзүлдү жана журналда сакталды:',
    sendWhatsappBtn: 'WhatsApp +996 506 633 233 ачуу',
    pricesReplyTitle: 'Учурдагы форматтар жана баштапкы баалар:',
    botsExplainReply:
      'Бизнес чат-бот WhatsApp, Instagram Direct жана Telegramда 24/7 иштейт: суроолорго жооп берет, прайс көрсөтөт, байланыш топтойт жана даяр кардарды сизге жөнөтөт. Ишке киргизүү мөөнөтү — 5–8 күн.',
    contactsReply: `Бишкекте жана бүт дүйнө боюнча аралыктан иштейбиз. Эң тез жоопту WhatsApp ${WHATSAPP_DISPLAY} же Instagram @kasi_sarlbk аркылуу аласыз.`,
    greetingReply:
      'Саламатсызбы! Мен кыргызча, орусча жана англисче жооп берем. Сайттын же чат-боттун баасын эсептеп, өтүнмө калтырууга жардам берем.',
    timelineReply:
      'Ишке киргизүү мөөнөтү: чат-бот — 5–8 күн, лендинг — 7–10 күн, корпоративдик сайт — 12–16 күн, интернет-дүкөн — 16–21 күн.',
    langBarAria: 'Чат-бот жооп берүүчү тил',
    langSwitchedMsg: 'Жакшы, кыргыз тилине өттүм. Сайт же чат-бот боюнча кандай жардам керек?',
    fallbackReply:
      'Сизге сайттын же чат-боттун баасын дароо эсептеп бере алам, мөөнөтүн айтам же WhatsAppка багыттайм. Төмөндөн тандаңыз же суроо жазыңыз.',
  },
};

const EN_CONTENT: LocalizedContent = {
  pageTitle: 'Kasi Sarlbk — Business Websites & Chatbots (@kasi_sarlbk)',
  nav: {
    ariaLabel: 'Primary navigation',
    services: 'Services',
    cases: 'Case Studies',
    order: 'Estimate',
    location: 'Bishkek',
    cta: 'Order Website',
  },
  languageSwitcherLabel: 'Choose website language',
  hero: {
    kicker: 'Bishkek · Websites & Chatbots for Business · @kasi_sarlbk',
    headline: 'Business websites and chatbots that bring in leads 24/7',
    lead: 'We design and launch turnkey landing pages, corporate websites, online stores, and WhatsApp, Instagram, and Telegram chatbots. Fast delivery in Bishkek and remotely in 5–21 days.',
    primaryCta: 'Calculate & Order',
    whatsappCta: `WhatsApp ${WHATSAPP_DISPLAY}`,
    whatsappGreeting:
      'Hello! I would like to discuss building a website or chatbot for my business.',
    instagramNotePrefix: 'We also accept inquiries on Instagram',
    imageAlt:
      'Kasi Sarlbk web studio — business websites and chatbots in Bishkek',
    imageCaption:
      'Turnkey business websites and 24/7 lead automation via WhatsApp and Instagram chatbots',
    replacePhotoBtn: 'Replace photo',
  },
  heroMetrics: [
    {
      id: 'm1',
      value: '5–21 days',
      label: 'Launch timeline',
      detail: 'From site structure or chatbot flow to live production launch',
    },
    {
      id: 'm2',
      value: '24/7 replies',
      label: 'Websites & chatbots',
      detail: 'Capture leads on your site and automate replies in WhatsApp & Instagram',
    },
    {
      id: 'm3',
      value: 'Bishkek · Global',
      label: 'Local & remote',
      detail: 'In-person meetings in Bishkek and remote delivery worldwide',
    },
    {
      id: 'm4',
      value: 'WhatsApp',
      label: WHATSAPP_DISPLAY,
      detail: 'Direct communication with no middlemen and fast turnaround',
    },
  ],
  servicesSection: {
    kicker: 'Services & formats',
    title: 'Websites and chatbots built for your business goals',
    subtitle:
      'Pick the format you need — starting price and timeline will populate automatically in the calculator below.',
    daysUnit: 'days',
    startPriceLabel: 'Starting at',
    fromPrefix: 'from',
    selectBtn: 'Select format',
  },
  packages: [
    {
      id: 'landing',
      number: '01.',
      title: 'High-converting landing page for ads and services',
      shortName: 'Turnkey Landing Page',
      audience: 'Local businesses, experts, salons, paid ad campaigns',
      summary:
        'A focused single-page website built around clear value propositions and instant lead capture into WhatsApp and Instagram.',
      includes: [
        'Wireframe and custom design across 6–8 conversion sections',
        'Full mobile and tablet responsiveness',
        'Lead forms plus WhatsApp / Telegram / Instagram direct buttons',
        'Domain setup, SSL certificate, and analytics tracking',
      ],
      basePriceUsd: 350,
      baseDaysMin: 7,
      baseDaysMax: 10,
      featured: true,
    },
    {
      id: 'chatbot',
      number: '02.',
      title: 'Business chatbots for WhatsApp, Instagram & Telegram',
      shortName: 'Business Chatbot',
      audience: 'Sales teams, delivery, clinics, showrooms, online schools',
      summary:
        '24/7 automated customer conversations: answers FAQs, shares pricing, books appointments, and hands qualified leads to your team.',
      includes: [
        'Custom conversation funnel and qualification logic for your niche',
        'Deployment on WhatsApp Business, Instagram Direct, or Telegram',
        'Lead qualification, price menu, booking, and order collection',
        'Manager alerts plus website or Google Sheets integration',
      ],
      basePriceUsd: 250,
      baseDaysMin: 5,
      baseDaysMax: 8,
      featured: true,
    },
    {
      id: 'corporate',
      number: '03.',
      title: 'Multi-page corporate business website',
      shortName: 'Corporate Website',
      audience: 'B2B firms, clinics, studios, construction and service companies',
      summary:
        'A structured company site with dedicated service pages, case studies, interactive estimators, and CRM or messenger lead routing.',
      includes: [
        'Up to 8 core pages built on a cohesive design system',
        'Interactive booking forms, quizzes, or quote calculators',
        'Search-ready technical SEO foundation',
        'Team handoff training for updating copy and case studies',
      ],
      basePriceUsd: 650,
      baseDaysMin: 12,
      baseDaysMax: 16,
    },
    {
      id: 'ecommerce',
      number: '04.',
      title: 'Online store or product catalog',
      shortName: 'Online Store',
      audience: 'Apparel, furniture, beauty brands, showrooms, local makers',
      summary:
        'A fast mobile-first catalog with category filters, product detail pages, shopping cart, and seamless checkout.',
      includes: [
        'Product catalog with categories, filters, and search',
        'Product cards with image galleries, sizes, and variants',
        'Cart, checkout flow, and order notifications to WhatsApp / Telegram',
        'Ready for online payment gateway and delivery integration',
      ],
      basePriceUsd: 950,
      baseDaysMin: 16,
      baseDaysMax: 21,
    },
    {
      id: 'redesign',
      number: '05.',
      title: 'Website redesign and speed upgrade',
      shortName: 'Website Redesign',
      audience: 'Companies with outdated sites losing mobile customers',
      summary:
        'Full funnel audit, visual refresh, and migration to a fast modern frontend without losing search visibility.',
      includes: [
        'Audit of weak conversion points on current pages and forms',
        'Modern interface, clear hierarchy, and readable typography',
        'Mobile navigation and page speed optimization',
        'Domain retention and URL redirect preservation',
      ],
      basePriceUsd: 300,
      baseDaysMin: 6,
      baseDaysMax: 9,
    },
  ],
  casesSection: {
    kicker: 'Featured work & outcomes',
    title: 'How our websites and chatbots drive measurable revenue',
    moreInstagram: 'More projects on @kasi_sarlbk',
    detailsBtn: 'View details',
    modalChallenge: 'Business challenge',
    modalSolution: 'What we delivered',
    modalOrderSimilar: 'Order a similar project',
    modalCloseAria: 'Close case study',
    similarNotePrefix: 'Interested in a solution similar to:',
  },
  cases: [
    {
      id: 'case-horeca',
      clientType: 'Hospitality & Dining',
      timeline: 'Launched in 10 days',
      title: 'Table booking website & WhatsApp bot for a city restaurant',
      metric: '+64% online bookings in 2 months',
      metricContext: 'after replacing PDF menus and manual phone reservations',
      summary:
        'Built a fast booking site with seasonal menus and instant reservation confirmations through a WhatsApp chatbot.',
      challenge:
        'Guests arriving from Instagram ads dropped off in heavy PDF menus and struggled to book tables in the evening.',
      solution:
        'Designed a 2-step mobile booking flow paired with a WhatsApp bot answering menu and availability questions instantly.',
      deliverables: 'Prototype · UI Design · Booking Flow · WhatsApp Bot',
      recommendedPackage: 'landing',
      image: STUDIO_IMAGES.restaurant,
    },
    {
      id: 'case-furniture',
      clientType: 'E-commerce & Interiors',
      timeline: 'Launched in 19 days',
      title: 'Online store for contemporary furniture & home decor',
      metric: '4.2% conversion vs. 1.8% before',
      metricContext: 'during the first 90 days following the new catalog launch',
      summary:
        'Replaced scattered Instagram DM orders with a structured catalog featuring material filters, sizing, and quick checkout.',
      challenge:
        'Sales managers spent up to 4 hours daily manually replying with prices and dimensions in DMs, losing ready buyers.',
      solution:
        'Launched a minimalist storefront with availability filters, detailed spec cards, and streamlined delivery quote requests.',
      deliverables: 'Catalog · Product Pages · Cart · Order Routing',
      recommendedPackage: 'ecommerce',
      image: STUDIO_IMAGES.ecommerce,
    },
    {
      id: 'case-b2b',
      clientType: 'B2B Services & Chatbots',
      timeline: 'Launched in 14 days',
      title: 'Corporate portal & 24/7 automated consultation booking',
      metric: '−38% cost per qualified lead',
      metricContext: 'across paid acquisition campaigns after site & bot launch',
      summary:
        'Refreshed company positioning, highlighted proof metrics, and added a chatbot that qualifies evening inquiries automatically.',
      challenge:
        'After-hours ad leads waited until morning for a response, causing up to 40% of prospects to contact competitors.',
      solution:
        'Rebuilt the site around clear proof points and deployed a WhatsApp/Instagram chatbot that captures scope and books calls in 3 prompts.',
      deliverables: 'Corporate Site · 24/7 Chatbot · Technical SEO · Analytics',
      recommendedPackage: 'chatbot',
      image: STUDIO_IMAGES.b2b,
    },
  ],
  processSection: {
    kicker: 'Transparent workflow',
    title: '4 clear steps from brief to launch',
  },
  processSteps: [
    {
      number: '01.',
      title: 'Brief & structure',
      duration: '1–2 days',
      description:
        'We analyze your offer, audience, and sales funnel, then lock in page structure or chatbot flows, exact pricing, and milestones.',
    },
    {
      number: '02.',
      title: 'Design & scripts',
      duration: '2–5 days',
      description:
        'We craft clean desktop and mobile layouts, write clear conversion copy, and map every chatbot conversation branch.',
    },
    {
      number: '03.',
      title: 'Build & integrations',
      duration: '3–8 days',
      description:
        'We develop a fast responsive site, wire lead forms, connect WhatsApp / Instagram / Telegram bots, and configure core SEO.',
    },
    {
      number: '04.',
      title: 'Launch & handoff',
      duration: '1–2 days',
      description:
        'We connect your domain, SSL, and analytics, test every form on real devices, and hand over a ready-to-scale asset.',
    },
  ],
  orderSection: {
    kicker: `Interactive estimate & orders · WhatsApp ${WHATSAPP_DISPLAY}`,
    title: 'Estimate your project and submit an order',
    subtitle: `Select your website or chatbot package and optional add-ons on the left to see an instant budget and timeline. Send the completed brief to WhatsApp (${WHATSAPP_DISPLAY}) in one click.`,
    step1: '1. Choose solution type',
    step2: '2. Optional add-ons',
    daysPrefix: 'Timeline:',
    estimateTitle: 'Estimated budget',
    addonsCountSuffix: 'add-ons',
    timelineTitle: 'Estimated timeline',
    timelineNote: 'Final quote confirmed after brief',
    step3: '3. Contact & project details',
    selectedFormatPrefix: 'Selected package:',
    nameLabel: 'Your name *',
    namePlaceholder: 'Alex / Aigerim',
    contactLabel: 'WhatsApp, phone, or Telegram *',
    contactPlaceholder: '+996 500 000 000 or @username',
    nicheLabel: 'Your business niche *',
    nichePlaceholder: 'Dental clinic, apparel brand, delivery...',
    linkLabel: 'Instagram or current website',
    linkPlaceholder: '@yourbusiness (optional)',
    notesLabel: 'Brief project description',
    notesPlaceholder:
      'Tell us whether you need a website, a WhatsApp/Instagram chatbot, or both, plus your target launch date...',
    submitBtn: 'Submit order request',
    whatsappAltPrefix: 'Or message directly on WhatsApp',
    errName: 'Please enter your name so we know how to address you.',
    errContact: 'Please enter a valid phone number, WhatsApp, Telegram (@username), or email.',
    errNiche: 'Please enter your business niche (e.g. clinic, salon, online store, services).',
    successTagPrefix: 'Order',
    successTagSuffix: 'created',
    successTitle: 'Send your ready estimate to WhatsApp',
    successLead: `Your request is saved in the order log. Click below to open WhatsApp (${WHATSAPP_DISPLAY}) with your itemized project summary pre-filled.`,
    sendWhatsappBtn: 'Send via WhatsApp',
    copyBtn: 'Copy summary',
    copiedBtn: 'Copied',
    instagramBtn: 'Instagram',
    newOrderBtn: 'Submit another order',
    openOrdersBtn: 'Open order log',
    summaryHeader: 'Order',
    summaryClient: 'Client',
    summaryContact: 'Contact',
    summaryNiche: 'Business niche',
    summaryLink: 'Link / Instagram',
    summaryFormat: 'Package',
    summaryAddons: 'Add-ons',
    summaryNoAddons: 'No extra add-ons',
    summaryEstimate: 'Estimated quote',
    summaryNotes: 'Notes',
  },
  addons: [
    {
      id: 'whatsapp-bot',
      title: 'WhatsApp / Instagram Direct chatbot bundled with site',
      description:
        '24/7 automated replies, pricing menu, and instant lead handoff to your team',
      priceUsd: 180,
      extraDays: 3,
    },
    {
      id: 'telegram',
      title: 'Instant lead alerts to Telegram & WhatsApp',
      description: 'Route every website form submission straight into your team chat',
      priceUsd: 60,
      extraDays: 1,
    },
    {
      id: 'copywriting',
      title: 'Conversion copywriting & offers',
      description: 'Headlines, service descriptions, and chatbot scripts tailored to your buyers',
      priceUsd: 90,
      extraDays: 2,
    },
    {
      id: 'seo',
      title: 'Extended SEO & conversion analytics',
      description: 'Meta tags, sitemap, structured data, and ad conversion events',
      priceUsd: 70,
      extraDays: 1,
    },
    {
      id: 'multilang',
      title: 'Multi-language setup (RU / KG / EN)',
      description: 'Language switcher and localized layouts across every section',
      priceUsd: 120,
      extraDays: 3,
    },
    {
      id: 'priority',
      title: 'Priority express delivery',
      description: 'Dedicated schedule to shorten total production turnaround',
      priceUsd: 150,
      extraDays: -2,
    },
  ],
  locationSection: {
    kicker: 'Location & direct contact',
    title: 'Based in Bishkek, working with clients worldwide',
    lead: 'We can meet in person in Bishkek or hop on a quick online call. Message us on WhatsApp — we will recommend the right website or chatbot setup and prepare a clear quote.',
    cityLabel: 'City',
    defaultCity: 'Bishkek, Kyrgyzstan',
    whatsappLabel: 'WhatsApp (fastest reply)',
    phoneLabel: 'Phone',
    whatsappBtn: 'Message on WhatsApp',
    recenterBtn: 'Bishkek center',
    recenterAria: 'Center map on Bishkek',
    mapInfoTitle: 'Kasi Sarlbk · Websites & Chatbots',
    mapMissingKeyTitle: 'Interactive Bishkek Map',
    mapMissingKeyDesc:
      'Set the VITE_GOOGLE_MAPS_API_KEY environment variable to display the map.',
    mapResolveError: 'Unable to resolve Bishkek coordinates via Google Maps.',
    mapLoadError:
      'Unable to load location data. Please check your network or Google Maps quota.',
    searchQuery: 'Bishkek, Kyrgyzstan',
  },
  footer: {
    tagline: 'Bishkek · Business Websites & Chatbots',
    photosBtn: 'Upload my photos',
    ordersBtn: 'Order log',
  },
  ordersDrawer: {
    title: 'Incoming orders',
    subtitle: 'Website and chatbot orders submitted on this page',
    closeAria: 'Close order log',
    emptyTitle: 'No orders yet',
    emptyDesc: 'Once a client submits the estimate form, the order will appear here immediately.',
    formatLabel: 'Package:',
    addonsLabel: 'Add-ons:',
    linkLabel: 'Link:',
    statusPrefix: 'Status:',
    statusLabels: {
      Новая: 'New',
      'В работе': 'In progress',
      Завершена: 'Completed',
    },
    copyBtn: 'Copy',
    copiedBtn: 'Copied',
    deleteAria: 'Delete order',
    closeBtn: 'Close',
    whatsappFooterGreeting: 'Hello! Following up on a website / chatbot order.',
  },
  photoDrawer: {
    title: 'Your Instagram photos',
    subtitle:
      'Instagram blocks automated downloads from @kasi_sarlbk — upload your chosen photos from your phone or computer right here',
    closeAria: 'Close photo manager',
    heroSlotLabel: 'Main hero photo',
    heroSlotHint: 'Your personal or studio photo from Instagram',
    caseSlotPrefix: 'Case',
    uploadBtn: 'Upload photo',
    resetBtn: 'Reset',
    resetAllBtn: 'Reset all',
    doneBtn: 'Done',
    openInstagram: 'Open @kasi_sarlbk',
    updatedNotice: 'Photo updated and saved.',
    errorNotice: 'Could not read the file. Please select a JPG, PNG, or WebP image.',
    resetSlotNotice: 'Default image restored for this slot.',
    resetAllNotice: 'All photos restored to defaults.',
    storageWarning:
      'Photo applied for this session, but total size exceeded browser storage quota.',
  },
  chatBot: {
    launcherLabel: 'Open consultation chatbot',
    testInlineBtn: 'Test live chatbot on site',
    headerTitle: 'Kasi Sarlbk Chatbot',
    headerSubtitle: 'Website & bot advisor · Instant quote',
    closeAria: 'Minimize chatbot',
    resetAria: 'Restart conversation',
    welcomeMessage:
      'Hello! I am the interactive Kasi Sarlbk chatbot. I can help you pick a business website or chatbot, estimate costs, and submit your order. How would you like to start?',
    inputPlaceholder: 'Type a question or your business niche...',
    sendAria: 'Send message',
    quickActions: {
      quote: 'Get a quote & order',
      prices: 'Pricing & timelines',
      howBotsWork: 'How do chatbots work?',
      contacts: 'Bishkek & WhatsApp',
    },
    askFormatPrompt: 'Select what you need for your business:',
    askNichePrompt:
      'Great choice! What is your business niche (e.g. salon, delivery, clinic, online store)?',
    askContactPrompt:
      'Got it. Share your WhatsApp, phone number, or Telegram (@username) so we can save your quote:',
    invalidContactMsg:
      'Please enter a valid phone number, WhatsApp, or @username (at least 4 characters).',
    orderCreatedPrefix: 'Order submitted and saved to the log:',
    sendWhatsappBtn: 'Open WhatsApp +996 506 633 233',
    pricesReplyTitle: 'Available formats and starting prices:',
    botsExplainReply:
      'A business chatbot runs 24/7 on WhatsApp, Instagram Direct, and Telegram: it answers FAQs, shares pricing, collects leads, and forwards qualified requests straight to you. Typical launch: 5–8 days.',
    contactsReply: `We are based in Bishkek and work with clients worldwide. Fastest reply is on WhatsApp ${WHATSAPP_DISPLAY} or Instagram @kasi_sarlbk.`,
    greetingReply:
      'Hello! I reply in English, Kyrgyz, and Russian. I can estimate a website or chatbot for your business and log your order.',
    timelineReply:
      'Typical launch timelines: chatbot — 5–8 days, landing page — 7–10 days, corporate site — 12–16 days, online store — 16–21 days.',
    langBarAria: 'Chatbot reply language',
    langSwitchedMsg: 'Switched to English. How can I help you with a website or chatbot?',
    fallbackReply:
      'I can calculate an estimate for a website or chatbot, share timelines, or connect you via WhatsApp. Pick an option below or type your question.',
  },
};

export const CONTENT_BY_LANG: Record<LanguageCode, LocalizedContent> = {
  ru: RU_CONTENT,
  kg: KG_CONTENT,
  en: EN_CONTENT,
};

const LANG_STORAGE_KEY = 'kasi_sarlbk_lang_v1';

export function loadSavedLanguage(): LanguageCode {
  try {
    const raw = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (raw === 'ru' || raw === 'kg' || raw === 'en') {
      return raw;
    }
    return 'ru';
  } catch {
    return 'ru';
  }
}

export function saveLanguage(lang: LanguageCode): void {
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // Ignore storage errors
  }
}

export function getPackageTitleForLang(
  lang: LanguageCode,
  packageId: SitePackageId
): string {
  const pkg = CONTENT_BY_LANG[lang].packages.find((item) => item.id === packageId);
  return pkg?.shortName ?? CONTENT_BY_LANG[lang].packages[0].shortName;
}
