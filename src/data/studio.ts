export type SitePackageId =
  | 'landing'
  | 'corporate'
  | 'ecommerce'
  | 'chatbot'
  | 'redesign';

export interface SitePackage {
  id: SitePackageId;
  number: string;
  title: string;
  shortName: string;
  audience: string;
  summary: string;
  includes: string[];
  basePriceUsd: number;
  baseDaysMin: number;
  baseDaysMax: number;
  featured?: boolean;
}

export interface OrderAddon {
  id: string;
  title: string;
  description: string;
  priceUsd: number;
  extraDays: number;
}

export interface CaseStudy {
  id: string;
  clientType: string;
  timeline: string;
  title: string;
  metric: string;
  metricContext: string;
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string;
  recommendedPackage: SitePackageId;
  image: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  duration: string;
  description: string;
}

export interface ClientOrder {
  id: string;
  createdAt: string;
  status: 'Новая' | 'В работе' | 'Завершена';
  clientName: string;
  contact: string;
  businessNiche: string;
  currentLink: string;
  packageId: SitePackageId;
  packageTitle: string;
  addonTitles: string[];
  estimatedPriceUsd: number;
  estimatedDaysLabel: string;
  notes: string;
}

export const INSTAGRAM_URL =
  'https://www.instagram.com/kasi_sarlbk?lqvp=MTlhMmt6eGF2NjA2dg==';

export const INSTAGRAM_HANDLE = '@kasi_sarlbk';

export const WHATSAPP_NUMBER_RAW = '996506633233';
export const WHATSAPP_DISPLAY = '+996 506 633 233';
export const WHATSAPP_TEL_URL = 'tel:+996506633233';

export function buildWhatsAppUrl(text?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER_RAW}`;
  if (!text) return base;
  return `${base}?text=${encodeURIComponent(text)}`;
}

export const STUDIO_IMAGES = {
  hero: '/src/assets/images/hero_webstudio_workspace_1796291885568.jpg',
  restaurant: '/src/assets/images/case_restaurant_web_1796291887222.jpg',
  ecommerce: '/src/assets/images/case_ecommerce_web_1796291888035.jpg',
  b2b: '/src/assets/images/case_clinic_b2b_web_1796291888113.jpg',
} as const;

export type PhotoSlotKey = 'hero' | 'case-horeca' | 'case-furniture' | 'case-b2b';

export type CustomPhotosMap = Partial<Record<PhotoSlotKey, string>>;

const PHOTOS_STORAGE_KEY = 'kasi_sarlbk_custom_photos_v1';

export function loadCustomPhotos(): CustomPhotosMap {
  try {
    const raw = window.localStorage.getItem(PHOTOS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as CustomPhotosMap) : {};
  } catch {
    return {};
  }
}

export function saveCustomPhotos(photos: CustomPhotosMap): boolean {
  try {
    window.localStorage.setItem(PHOTOS_STORAGE_KEY, JSON.stringify(photos));
    return true;
  } catch {
    return false;
  }
}

export const HERO_PROOF_METRICS = [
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
];

export const SITE_PACKAGES: SitePackage[] = [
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
];

export const ORDER_ADDONS: OrderAddon[] = [
  {
    id: 'whatsapp-bot',
    title: 'Чат-бот WhatsApp / Instagram Direct в связке с сайтом',
    description: 'Автоответы клиентам 24/7, прайс-меню и автоматическая передача заявки менеджеру',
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
    description: 'Написание заголовков, описаний услуг и сценариев диалогов под вашу аудиторию',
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
    title: 'Второй язык на сайте (RU / KG / EN)',
    description: 'Переключатель языка и вёрстка всех экранов в двуязычном формате',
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
];

export const CASE_STUDIES: CaseStudy[] = [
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
];

export const PROCESS_STEPS: ProcessStep[] = [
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
];

const ORDERS_STORAGE_KEY = 'kasi_sarlbk_business_orders_v1';

export function loadSavedOrders(): ClientOrder[] {
  try {
    const raw = window.localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ClientOrder[]) : [];
  } catch {
    return [];
  }
}

export function saveOrders(orders: ClientOrder[]): void {
  try {
    window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
  } catch {
    // Ignore storage quota errors
  }
}

export function formatUsd(amount: number): string {
  return `$${amount.toLocaleString('ru-RU')}`;
}

export interface OrderSummaryLabels {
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
}

export function buildOrderSummaryText(
  order: ClientOrder,
  labels?: OrderSummaryLabels
): string {
  const l: OrderSummaryLabels = labels ?? {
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
  };

  const addonsLine =
    order.addonTitles.length > 0 ? order.addonTitles.join(', ') : l.summaryNoAddons;

  return [
    `${l.summaryHeader} ${order.id} (${INSTAGRAM_HANDLE})`,
    `${l.summaryClient}: ${order.clientName}`,
    `${l.summaryContact}: ${order.contact}`,
    `${l.summaryNiche}: ${order.businessNiche}`,
    order.currentLink ? `${l.summaryLink}: ${order.currentLink}` : null,
    `${l.summaryFormat}: ${order.packageTitle}`,
    `${l.summaryAddons}: ${addonsLine}`,
    `${l.summaryEstimate}: ${formatUsd(order.estimatedPriceUsd)} (${order.estimatedDaysLabel})`,
    order.notes ? `${l.summaryNotes}: ${order.notes}` : null,
  ]
    .filter(Boolean)
    .join('\n');
}
