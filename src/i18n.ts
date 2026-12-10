/*
 * ПЕРЕВОДЫ САЙТА: русский (ru), кыргызский (ky), английский (en).
 * Русские тексты берутся из content.ts — их меняйте там.
 * Кыргызские и английские тексты — ниже, в объектах ky и en.
 * Порядок услуг, шагов и карточек должен совпадать с content.ts.
 */
import { about, contactSection, contacts, ctaLabel, features, hero, payment, services, steps } from './content';

export type Lang = 'ru' | 'ky' | 'en';

export const LANGS: { code: Lang; label: string; name: string }[] = [
  { code: 'ru', label: 'RU', name: 'Русский' },
  { code: 'ky', label: 'KG', name: 'Кыргызча' },
  { code: 'en', label: 'EN', name: 'English' },
];

type Item = { title: string; text: string };

export type SiteText = {
  htmlTitle: string;
  metaDescription: string;
  ctaLabel: string;
  whatsappMessage: string;
  hero: { eyebrow: string; title: string; text: string; note: string; rotating: string[]; rotatingPrefix: string; rotatingSuffix: string };
  features: Item[];
  services: { title: string; forWhom: string; task: string; imageAlt?: string }[];
  projects: { title: string; text: string; includes: string[]; term: string }[];
  paymentTitle: string;
  paymentPoints: string[];
  steps: Item[];
  about: {
    photoAlt: string;
    tagline: string;
    paragraphs: string[];
    extrasTitle: string;
    extras: { title: string; text: string; cta: string; imageAlt?: string; message: string }[];
  };
  contactSection: { title: string; text: string };
  ui: {
    nav: { services: string; portfolio: string; process: string; about: string; contacts: string };
    menuOpen: string;
    menuClose: string;
    themeLight: string;
    themeDark: string;
    langLabel: string;
    chooseFormat: string;
    from: (price: string) => string;
    writeWhatsapp: string;
    servicesLabel: string;
    servicesTitle: string;
    projectsLabel: string;
    projectsTitle: string;
    projectsText: string;
    includes: string;
    term: string;
    forWhom: string;
    task: string;
    cost: string;
    prepayment: (percent: number, amount: string) => string;
    priceNote: string;
    notSure: string;
    portfolioLabel: string;
    portfolioTitle: string;
    studyProject: string;
    openSite: string;
    processLabel: string;
    processTitle: string;
    aboutLabel: string;
    aboutTitle: string;
    contactsLabel: string;
    pay: string;
    prepay: (percent: number) => string;
    opening: string;
    payError: string;
    orderMessage: (title: string, price: string) => string;
    paidOk: string;
    paidCancel: string;
    reportPaid: string;
    paidMsg: (service: string, amount: string, id: string) => string;
    paidMsgGeneric: string;
    finikReturn: string;
    close: string;
    stripeNote: string;
    offer: string;
    privacy: string;
    weAccept: string;
    inn: string;
    qrTitle: string;
    qrAmount: string;
    qrSteps: string[];
    qrOpenBank: string;
    qrSendReceipt: string;
    qrPaidMsg: (title: string, price: string) => string;
    perHour: (price: string) => string;
    marquee: string[];
  };
  chat: {
    title: string;
    subtitle: string;
    open: string;
    close: string;
    greeting: string;
    placeholder: string;
    send: string;
    topics: Record<ChatTopic, string>;
    pricesIntro: string;
    pricesOutro: string;
    which: string;
    timeline: string;
    consult: string;
    human: string;
    fallback: string;
    writeKasi: string;
    askInWhatsapp: string;
  };
};

export type ChatTopic = 'prices' | 'which' | 'payment' | 'timeline' | 'needs' | 'consult' | 'human';

/** Ключевые слова для чат-бота на всех трёх языках (пишутся маленькими буквами). */
export const chatKeywords: [ChatTopic, string[]][] = [
  ['consult', ['ai', 'ии', 'нейро', 'таргет', 'реклам', 'консульт', 'target', 'ads', 'advert', 'consult', 'жарнама']],
  ['prices', ['цен', 'стоим', 'стоит', 'прайс', 'price', 'cost', 'much', 'баа', 'канча турат', 'доллар', 'dollar']],
  ['timeline', ['срок', 'долго', 'времени', 'когда', 'быстро', 'time', 'long', 'when', 'deadline', 'мөөнөт', 'убакыт', 'качан', 'тез']],
  ['payment', ['оплат', 'плат', 'карт', 'stripe', 'finik', 'финик', 'pay', 'card', 'төлө']],
  ['needs', ['нужно', 'материал', 'need', 'material', 'керек']],
  ['which', ['какой', 'подойд', 'выбр', 'лендинг', 'визитк', 'магазин', 'туризм', 'which', 'choose', 'landing', 'shop', 'store', 'tour', 'кайсы', 'танда', 'дүкөн']],
  ['human', ['whatsapp', 'ватсап', 'вотсап', 'связ', 'позвон', 'номер', 'контакт', 'contact', 'call', 'phone', 'байланыш', 'instagram', 'инстаграм']],
];

const ru: SiteText = {
  htmlTitle: 'Kasi — создаю сайты для бизнеса',
  metaDescription:
    'Лендинги, сайты услуг, визитки, интернет-магазины и сайты для туризма. Обсудим ваш сайт в WhatsApp.',
  ctaLabel,
  whatsappMessage: contacts.whatsappMessage,
  hero: { ...hero, rotatingPrefix: 'Сайты для ', rotatingSuffix: '' },
  features,
  projects: [
    {
      "title": "CRM-система",
      "text": "Все клиенты, сделки и задачи в одном месте, чтобы менеджеры ничего не забывали.",
      "includes": [
        "История общения с каждым клиентом",
        "Сделки по этапам на доске",
        "Доступы для менеджера и руководителя"
      ],
      "term": "2–3 недели"
    },
    {
      "title": "Бухгалтерия / учёт",
      "text": "Простой учёт денег бизнеса: что пришло, что ушло и сколько осталось.",
      "includes": [
        "Приходы и расходы по статьям",
        "Счета клиентам в PDF",
        "Понятные графики и отчёты"
      ],
      "term": "3 недели"
    },
    {
      "title": "Сайт компании",
      "text": "Сайт на несколько страниц, где видно ваши услуги, работы и как с вами связаться.",
      "includes": [
        "Удобно смотреть с телефона",
        "Находят в Google и быстро открывается",
        "Заявка в один клик"
      ],
      "term": "3–7 дней"
    },
    {
      "title": "TMS — управление транспортом",
      "text": "Видно каждый груз: кто везёт, по какому маршруту и где он сейчас.",
      "includes": [
        "Список заказов и грузов",
        "Водитель на каждый рейс",
        "Статус доставки в реальном времени"
      ],
      "term": "4 недели"
    },
    {
      "title": "Веб-касса / POS",
      "text": "Продажи прямо в браузере: чек, смена и выручка за день без лишнего оборудования.",
      "includes": [
        "Товары и сканер штрихкодов",
        "Печать чеков",
        "Отчёт по каждой смене и кассиру"
      ],
      "term": "3–4 недели"
    },
    {
      "title": "Склад / инвентаризация",
      "text": "Сколько товара на складе, что пришло и что списали, плюс сигнал, когда пора докупать.",
      "includes": [
        "Учёт прихода и списания",
        "Сигнал о малом остатке",
        "Выгрузка в Excel"
      ],
      "term": "3 недели"
    },
    {
      "title": "Система записи",
      "text": "Клиенты сами выбирают время и мастера, а вы видите всю запись на неделю.",
      "includes": [
        "Свободные окна в календаре",
        "Напоминание клиенту в WhatsApp",
        "График работы мастеров"
      ],
      "term": "2 недели"
    },
    {
      "title": "Портал школы / LMS",
      "text": "Ученики, группы, посещаемость и оценки, а у родителей свой доступ.",
      "includes": [
        "Журнал посещений и оценок",
        "Личный кабинет для родителей",
        "Контроль оплат"
      ],
      "term": "4 недели"
    },
    {
      "title": "AI-чатбот / ассистент",
      "text": "Помощник на сайте, который отвечает клиентам по вашим правилам и прайсу.",
      "includes": [
        "Знает ваши услуги и документы",
        "Окно чата на сайте",
        "Передаёт сложный вопрос человеку"
      ],
      "term": "1–2 недели"
    },
    {
      "title": "Интернет-магазин",
      "text": "Магазин для вашего бренда: каталог, корзина и оплата онлайн.",
      "includes": [
        "Товары с фото и фильтрами",
        "Корзина и оформление заказа",
        "Список заказов для вас"
      ],
      "term": "3 недели"
    },
    {
      "title": "Заказы для ресторана",
      "text": "Меню с фото и приём заказов на доставку и самовывоз.",
      "includes": [
        "Меню с фотографиями блюд",
        "Доставка или самовывоз",
        "Заказы сразу на кухню"
      ],
      "term": "2 недели"
    },
    {
      "title": "Портал недвижимости",
      "text": "Квартиры и дома с фото, поиск по карте и заявки агенту.",
      "includes": [
        "Объявления с галереей фото",
        "Поиск по карте и районам",
        "Заявка агенту в один клик"
      ],
      "term": "4 недели"
    },
    {
      "title": "Сайт вакансий",
      "text": "Сайт, где компании публикуют вакансии, а люди откликаются.",
      "includes": [
        "Поиск и фильтры вакансий",
        "Отклики кандидатов",
        "Кабинет для работодателя"
      ],
      "term": "3 недели"
    },
    {
      "title": "Билеты на мероприятия",
      "text": "Афиша событий, продажа билетов онлайн и проверка гостей на входе.",
      "includes": [
        "Страница для каждого события",
        "Оплата билета онлайн",
        "Вход по QR-коду"
      ],
      "term": "3 недели"
    },
    {
      "title": "Приложение фитнес-тренера",
      "text": "Приложение, где клиент тренируется по плану и пишет своему тренеру.",
      "includes": [
        "Готовые тренировки",
        "График прогресса",
        "Чат с тренером"
      ],
      "term": "3 недели"
    },
    {
      "title": "Бронирование туров",
      "text": "Сайт для продажи туров: направления с фото, даты и бронь.",
      "includes": [
        "Туры с фото и описанием",
        "Даты и свободные места",
        "Заявка на бронь"
      ],
      "term": "2 недели"
    },
    {
      "title": "HR-портал команды",
      "text": "Всё о сотрудниках в одном месте: контакты, отпуска и ввод новичков.",
      "includes": [
        "Список сотрудников",
        "Заявки на отпуск",
        "План первых дней для новичка"
      ],
      "term": "3 недели"
    },
    {
      "title": "Бизнес-аналитика",
      "text": "Главные цифры бизнеса на одном экране: продажи, выручка, реклама.",
      "includes": [
        "Графики выручки",
        "Загрузка данных из таблиц",
        "Отчёты и выгрузка"
      ],
      "term": "3 недели"
    },
    {
      "title": "Портфолио специалиста",
      "text": "Личный сайт фотографа, дизайнера или фрилансера с работами и отзывами.",
      "includes": [
        "Галерея работ",
        "Услуги и отзывы клиентов",
        "Форма для заявки"
      ],
      "term": "1 неделя"
    },
    {
      "title": "Маркетплейс услуг",
      "text": "Площадка, где клиенты находят и бронируют проверенных мастеров рядом.",
      "includes": [
        "Профили мастеров",
        "Отзывы и рейтинг",
        "Заявка мастеру"
      ],
      "term": "4 недели"
    }
  ],
  services: services.map((s) => ({
    title: s.title,
    forWhom: s.forWhom,
    task: s.task,
    imageAlt: 'imageAlt' in s ? s.imageAlt : undefined,
  })),
  paymentTitle: payment.title,
  paymentPoints: payment.points,
  steps,
  about: {
    photoAlt: about.photoAlt,
    tagline: 'Создаю сайты для бизнеса',
    paragraphs: about.paragraphs,
    extrasTitle: about.extrasTitle,
    extras: about.extras,
  },
  contactSection,
  ui: {
    nav: { services: 'Услуги', portfolio: 'Работы', process: 'Как работаем', about: 'Обо мне', contacts: 'Контакты' },
    menuOpen: 'Открыть меню',
    menuClose: 'Закрыть меню',
    themeLight: 'Включить светлую тему',
    themeDark: 'Включить тёмную тему',
    langLabel: 'Язык',
    chooseFormat: 'Все услуги',
    from: (p) => `от ${p}`,
    writeWhatsapp: 'Написать в WhatsApp',
    servicesLabel: 'Услуги',
    servicesTitle: 'Какой сайт я могу сделать для вас',
    projectsLabel: "Системы под ключ",
    projectsTitle: "Приложения и системы для бизнеса",
    projectsText: "Не только сайты: делаю рабочие системы для продаж, учёта, записи и команды. Цены «от», точную стоимость назову после обсуждения задачи.",
    includes: "Включает",
    term: "Срок",
    forWhom: 'Кому подходит',
    task: 'Какую задачу решает',
    cost: 'Стоимость',
    prepayment: (pct, amount) => `Предоплата ${pct}% — ${amount}`,
    priceNote: 'Цены указаны «от»: точная стоимость зависит от объёма работы и того, какие материалы у вас уже есть.',
    notSure: 'Не уверены, что выбрать? Напишите — подскажу.',
    portfolioLabel: 'Портфолио',
    portfolioTitle: 'Мои работы',
    studyProject: 'Учебный проект',
    openSite: 'Открыть сайт →',
    processLabel: 'Как проходит работа',
    processTitle: 'Пять понятных шагов от идеи до готового сайта',
    aboutLabel: 'Обо мне',
    aboutTitle: 'Делаю сайты, которые понятны вашим клиентам',
    contactsLabel: 'Контакты',
    pay: 'Оплатить',
    prepay: (pct) => `Внести предоплату ${pct}%`,
    opening: 'Открываю оплату…',
    payError: 'Не удалось открыть оплату.',
    orderMessage: (title, price) => `Здравствуйте! Хочу заказать «${title}» (${price}). Подскажите, пожалуйста, как оплатить?`,
    paidOk: 'Спасибо! Оплата получена. Отправьте мне сообщение в WhatsApp, чтобы начать работу над проектом.',
    paidCancel: 'Оплата отменена. Если остались вопросы — напишите мне в WhatsApp.',
    reportPaid: 'Сообщить об оплате в WhatsApp',
    paidMsg: (s, a, id) => `Здравствуйте! Я оплатил(а) «${s}» (${a}). Номер оплаты: …${id}. Давайте обсудим детали проекта.`,
    paidMsgGeneric: 'Здравствуйте! Я оплатил(а) услугу на сайте. Давайте обсудим детали проекта.',
    finikReturn: 'Спасибо! Если оплата прошла, напишите мне в WhatsApp, и я сразу начну работу над вашим проектом.',
    close: 'Закрыть',
    stripeNote: 'Тестовый режим оплаты Stripe: деньги не списываются. Карта для проверки 4242 4242 4242 4242.',
    offer: 'Публичная оферта',
    privacy: 'Политика конфиденциальности',
    weAccept: 'Принимаем к оплате',
    inn: 'ИНН',
    qrTitle: 'Оплата по QR',
    qrAmount: 'Сумма к оплате',
    qrSteps: [
      'С телефона: нажмите «Открыть приложение банка» и выберите свой банк. С компьютера: отсканируйте QR камерой в приложении банка.',
      'Введите сумму. Если с Kasi согласовали другую стоимость, введите её.',
      'Подтвердите платёж и нажмите «Отправить чек в WhatsApp».',
    ],
    qrOpenBank: 'Открыть приложение банка',
    qrSendReceipt: 'Отправить чек в WhatsApp',
    qrPaidMsg: (title, price) => `Здравствуйте! Я оплатил(а) по QR «${title}» на сумму ${price}. Отправляю чек.`,
    perHour: (p) => p,
    marquee: [
      'Лендинги',
      'Сайты услуг',
      'Сайты-визитки',
      'Интернет-магазины',
      'Сайты для туризма',
      'Удобно с телефона',
      'Кнопка WhatsApp',
      'Ссылка в Instagram',
      'Понятные тексты',
    ],
  },
  chat: {
    title: 'Помощник Kasi',
    subtitle: 'Отвечаю сразу, 24/7',
    open: 'Открыть чат',
    close: 'Закрыть чат',
    greeting: 'Здравствуйте! Я помогу выбрать сайт и отвечу на частые вопросы. Выберите вопрос ниже или напишите свой.',
    placeholder: 'Напишите вопрос…',
    send: 'Отправить',
    topics: {
      prices: 'Сколько стоит сайт?',
      which: 'Какой сайт мне подойдёт?',
      payment: 'Как проходит оплата?',
      timeline: 'Сколько времени займёт?',
      needs: 'Что нужно от меня?',
      consult: 'Консультация по AI и таргету',
      human: 'Написать Kasi',
    },
    pricesIntro: 'Цены «от»:',
    pricesOutro: 'Точную стоимость Kasi назовёт после обсуждения задачи.',
    which:
      'Одно предложение или акция — лендинг. Много услуг — сайт услуг. Рассказать о себе как о специалисте — сайт-визитка. Продаёте товары — интернет-магазин. Туры, гиды, гостевые дома — сайт для туризма. Если сомневаетесь, Kasi подскажет в WhatsApp.',
    timeline:
      'Срок зависит от объёма: сколько страниц нужно и готовы ли тексты и фото. Точный срок Kasi назовёт после обсуждения задачи.',
    consult: 'Kasi консультирует по AI-технологиям для бизнеса и по таргетированной рекламе. Выберите тему, чтобы записаться в WhatsApp.',
    human: 'Напишите Kasi в WhatsApp — сообщение уже готово.',
    fallback: 'На этот вопрос лучше ответит сама Kasi. Отправьте его в WhatsApp — вам ответят лично.',
    writeKasi: 'Написать Kasi в WhatsApp',
    askInWhatsapp: 'Спросить в WhatsApp',
  },
};

const ky: SiteText = {
  htmlTitle: 'Kasi — бизнес үчүн сайттарды түзөм',
  metaDescription:
    'Лендингдер, кызмат сайттары, визиткалар, интернет-дүкөндөр жана туризм сайттары. Сайтыңызды WhatsApp аркылуу талкуулайбыз.',
  ctaLabel: 'Сайтты WhatsApp’та талкуулоо',
  whatsappMessage: 'Саламатсызбы! Сайт буйрутма кылгым келет. Эмнеден баштасак болот?',
  hero: {
    eyebrow: 'Чакан бизнес жана адистер үчүн сайттар',
    title: 'Бизнес үчүн сайттарды түзөм',
    text: 'Кардар эмне сунуштап жатканыңызды жана сиз менен кантип байланышууну дароо түшүнгөн сайт. Ал Instagram’ыңыз менен бирге иштеп, көбүрөөк кайрылуу алууга жардам берет.',
    note: 'Ишиңиз тууралуу айтып бериңиз — кайсы формат туура келерин сунуштайм.',
    rotating: ['салондор', 'эксперттер', 'усталар', 'кафелер', 'студиялар', 'репетиторлор'],
    rotatingPrefix: '',
    rotatingSuffix: ' үчүн сайттар',
  },
  features: [
    { title: 'Телефондон ыңгайлуу', text: 'Адегенде мобилдик версияны ойлоп чыгам — кардарлар Instagram’дан келишет.' },
    { title: 'WhatsApp баскычы', text: 'Кардар сизге бир басуу менен жазат, билдирүү даяр турат.' },
    { title: 'Тексттерге жардам берем', text: 'Тексттер жок болсо — аларды сиз менен бирге жөнөкөй сөздөр менен түзөбүз.' },
  ],
  projects: [
    {
      "title": "CRM-система",
      "text": "Бардык кардарлар жана келишимдер бир жерде: сатуу бөлүмү кимге чалып, эмне сатарын көрүп турат.",
      "includes": [
        "Тарыхы менен кардар карточкалары",
        "Келишимдер воронкасы",
        "Менеджер жана админ ролдору"
      ],
      "term": "2–3 жума"
    },
    {
      "title": "Бухгалтерия жана эсеп",
      "text": "Чакан бизнестин кирешеси, чыгашасы жана эсептери Excel жана дептерсиз.",
      "includes": [
        "Киреше жана чыгаша эсеби",
        "PDF эсептер",
        "Отчёттор жана графиктер"
      ],
      "term": "3 жума"
    },
    {
      "title": "Компаниянын сайты",
      "text": "Заманбап көп барактуу сайт: кызматтар, портфолио, өтүнмө формасы.",
      "includes": [
        "Адаптивдүү дизайн",
        "SEO жана тез жүктөлүү",
        "Өтүнмө формасы"
      ],
      "term": "3–7 күн"
    },
    {
      "title": "Логистика системасы (TMS)",
      "text": "Буйрутмалар, айдоочулар жана маршруттар: ар бир жүк кайда жана кандай абалда экени көрүнөт.",
      "includes": [
        "Буйрутмалар жана жүктөр реестри",
        "Айдоочуларды дайындоо",
        "Жеткирүү статустары"
      ],
      "term": "4 жума"
    },
    {
      "title": "Дүкөн жана кафе үчүн веб-касса",
      "text": "Сатуу, чектер жана сменадагы киреше түз браузерде.",
      "includes": [
        "Товар каталогу жана штрихкоддор",
        "Чек басып чыгаруу",
        "Смена жана кассир боюнча отчёттор"
      ],
      "term": "3–4 жума"
    },
    {
      "title": "Кампа жана калдыктар",
      "text": "Товардын кириши, чыгышы жана калдыгы, бир нерсе түгөнүп баратканда эскертүү менен.",
      "includes": [
        "Кириш жана чыгыш",
        "Аз калган товар тууралуу эскертүү",
        "Excelге түшүрүү"
      ],
      "term": "3 жума"
    },
    {
      "title": "Кардарларды онлайн жазуу",
      "text": "Кардарлар салонго, клиникага, барбершопко же залга бош убакытка өздөрү жазылышат.",
      "includes": [
        "Календарь жана бош убакыттар",
        "WhatsAppтагы эскертүүлөр",
        "Кызматкерлердин графиги"
      ],
      "term": "2 жума"
    },
    {
      "title": "Мектеп же курстар порталы",
      "text": "Окуучулар, топтор, катышуу жана баалар, ата-энелер үчүн кабинет менен.",
      "includes": [
        "Катышуу жана баалар",
        "Ата-эненин кабинети",
        "Төлөмдөрдү эсепке алуу"
      ],
      "term": "4 жума"
    },
    {
      "title": "Бизнес үчүн AI-чатбот",
      "text": "Сайтта кардарларга сиздин материалдар боюнча жооп берип, татаал суроолорду сизге өткөрөт.",
      "includes": [
        "Сиздин документтер боюнча үйрөтүлгөн",
        "Сайттагы виджет",
        "Тарых жана менеджерге өткөрүү"
      ],
      "term": "1–2 жума"
    },
    {
      "title": "Интернет-дүкөн",
      "text": "Жергиликтүү бренд үчүн товарлар каталогу, себет жана онлайн төлөм.",
      "includes": [
        "Товар карточкалары жана чыпкалар",
        "Себет жана заказ берүү",
        "Заказдарды башкаруу"
      ],
      "term": "3 жума"
    },
    {
      "title": "Кафе жана ресторан үчүн буйрутмалар",
      "text": "Сүрөттөрү менен онлайн меню жана жеткирүү же өзү алып кетүү буйрутмалары.",
      "includes": [
        "Тамактардын сүрөтү менен меню",
        "Жеткирүү жана өзү алып кетүү",
        "Ашкана үчүн буйрутмалар кезеги"
      ],
      "term": "2 жума"
    },
    {
      "title": "Кыймылсыз мүлк порталы",
      "text": "Сүрөттөрү менен жарнамалар, карта жана райондор боюнча издөө, агенттерге арыздар.",
      "includes": [
        "Жарнамалар жана фотогалереялар",
        "Карта жана райондор боюнча фильтр",
        "Агенттерге арыздар"
      ],
      "term": "4 жума"
    },
    {
      "title": "Вакансиялар сайты",
      "text": "Компаниялар кызматкер, ал эми адамдар жумуш тапкан вакансиялар каталогу.",
      "includes": [
        "Вакансияларды издөө жана фильтрлер",
        "Талапкерлердин жооптору",
        "Иш берүүчүлөрдүн кабинеттери"
      ],
      "term": "3 жума"
    },
    {
      "title": "Иш-чараларга билеттер",
      "text": "Афиша, билеттерди онлайн сатуу жана конокторду QR-код менен киргизүү.",
      "includes": [
        "Иш-чаралардын барактары",
        "Билеттерди онлайн төлөө",
        "QR-код менен кирүү"
      ],
      "term": "3 жума"
    },
    {
      "title": "Фитнес-машыктыруучунун тиркемеси",
      "text": "Машыгуу программалары, кардарлардын прогресси жана машыктыруучу менен байланыш.",
      "includes": [
        "Машыгуулар китепканасы",
        "Прогрессти көзөмөлдөө",
        "Машыктыруучу менен чат"
      ],
      "term": "3 жума"
    },
    {
      "title": "Турларды брондоо",
      "text": "Багыттардын галереялары, даталар жана брондоо менен турларды сатуу.",
      "includes": [
        "Турлар каталогу",
        "Даталар жана бош орундар",
        "Брондоо өтүнмөлөрү"
      ],
      "term": "2 жума"
    },
    {
      "title": "Команда үчүн HR-портал",
      "text": "Кызматкерлер, өргүүлөр жана жаңы келгендердин адаптациясы бир кабинетте.",
      "includes": [
        "Кызматкерлер маалымдамасы",
        "Өргүүгө арыздар",
        "Адаптация чек-листтери"
      ],
      "term": "3 жума"
    },
    {
      "title": "Бизнес-аналитика",
      "text": "Сатуу, киреше жана жарнама бир түшүнүктүү панелде.",
      "includes": [
        "Киреше графиктери",
        "Маалыматтарды импорттоо",
        "Отчёттор жана түшүрүү"
      ],
      "term": "3 жума"
    },
    {
      "title": "Адистин портфолиосу",
      "text": "Фотограф, дизайнер же фрилансер үчүн жеке сайт.",
      "includes": [
        "Долбоорлордун галереялары",
        "Кызматтар жана пикирлер",
        "Өтүнмө формасы"
      ],
      "term": "1 жума"
    },
    {
      "title": "Кызматтар маркетплейси",
      "text": "Кардарлар жергиликтүү усталарды жана адистерди таап, арыз калтырган аянтча.",
      "includes": [
        "Адистердин профилдери",
        "Пикирлер жана рейтингдер",
        "Кызматка арыздар"
      ],
      "term": "4 жума"
    }
  ],
  services: [
    {
      title: 'Бир сунуш үчүн лендинг',
      forWhom: 'Бир кызматты, курсту же продуктту саткандарга, акция баштагандарга.',
      task: 'Сунушуңуз тууралуу толук айтып, суроолорго жооп берип, бир максатка — арызга алып барган бир барак. Шилтемени жарнамага жана профилдин башына коюу ыңгайлуу.',
    },
    {
      title: 'Бизнес үчүн кызмат сайты',
      forWhom: 'Салондорго, студияларга, устаканаларга, сервистерге жана чакан компанияларга.',
      task: 'Бардык кызматтарыңызды, иштердин мисалдарын жана байланыштарды бир жерде көрсөтөт. Кардар керектүүсүн өзү таап, сизге жазат, сиз бир эле нерсени кайра-кайра түшүндүрбөйсүз.',
    },
    {
      title: 'Адис үчүн визитка сайт',
      forWhom: 'Психологдорго, юристтерге, репетиторлорго, усталарга, фотографтарга жана эксперттерге.',
      task: 'Сиз тууралуу тыкан барак: эмне менен алектенесиз, ким менен иштейсиз жана кантип жазылса болот. Кесипкөй көрүнүүгө жана биринчи тааныштыктан эле ишеним жаратууга жардам берет.',
    },
    {
      title: 'Интернет-дүкөн',
      forWhom: 'Кийим, косметика, белек, handmade дүкөндөрүнө жана товарды Instagram аркылуу саткандардын баарына.',
      task: 'Сүрөттөрү, баалары жана сүрөттөмөлөрү менен товарлардын каталогу, себет жана онлайн төлөм. Кардар өзү тандап, өзү төлөйт, ал эми сиз директтеги узак кат алышуунун ордуна даяр буйрутма аласыз.',
      imageAlt: 'Кийим дүкөнүнүн каталогу ачык турган ноутбук',
    },
    {
      title: 'Туризм үчүн сайт',
      forWhom: 'Туристтик агенттиктерге, гиддерге, конок үйлөргө, боз үй лагерлерине жана Кыргызстан боюнча тур уюштуруучуларга.',
      task: 'Турларды жана жерлерди кооз көрсөтөт: күн боюнча программа, сүрөттөр, даталар жана баалар, пикирлер. Туристтер, анын ичинде чет өлкөлүктөр, турду өздөрү тандап, арыз калтырышат же онлайн төлөшөт.',
      imageAlt: 'Тоодо рюкзак көтөргөн туристтер',
    },
  ],
  paymentTitle: 'Төлөм кантип жүрөт',
  paymentPoints: [
    'Адегенде тапшырманы талкуулайбыз, мен сайтыңыздын так баасын айтам.',
    'Сиз ишти онлайн төлөйсүз, мен дароо сайтты жасай баштайм.',
    'Макулдашылган оңдоолор баага кирет — натыйжа сизге жакмайынча иштеп чыгам.',
  ],
  steps: [
    {
      title: 'Тапшырманы талкуулайбыз',
      text: 'Сиз мага WhatsApp’ка жазасыз. Ишиңиз, кардарларыңыз жана сайт эмне кылышы керек экени тууралуу суроолорду берем. Ылайыктуу форматты бирге тандайбыз.',
    },
    {
      title: 'Материалдарды чогултабыз',
      text: 'Колуңузда бар нерсени жөнөтөсүз: сүрөттөр, логотип, кызматтардын сүрөттөмөсү, баалар жана байланыштар. Тексттер жок болсо, түзүүгө жардам берем.',
    },
    {
      title: 'Сайтты даярдайм',
      text: 'Түзүлүшүн ойлоп, барактарды жазып, жасалгалайм. Сайт баарынан мурда телефондо ыңгайлуу көрүнгөндөй кылам.',
    },
    {
      title: 'Оңдоолорду макулдашабыз',
      text: 'Даяр вариантты көрсөтөм. Сиз карап, пикириңизди жазасыз, мен натыйжа сизге жакмайынча оңдоп турам.',
    },
    {
      title: 'Жарыялайбыз',
      text: 'Сайтты интернетке жайгаштырып, шилтемелерди жана баскычтарды текшерем. Instagram’га кошуп, кардарларга жөнөтө турган дарек аласыз.',
    },
  ],
  about: {
    photoAlt: 'Kasi тоолордун фонунда ноутбук менен иштеп жатат',
    tagline: 'Бизнес үчүн сайттарды түзөм',
    paragraphs: [
      'Салам! Менин атым Kasi, мен чакан бизнес жана адистер үчүн сайттарды түзөм.',
      'Мен үчүн сайт түшүнүктүү болушу маанилүү: адам Instagram’дан кирип, бир мүнөттө сиз кандай жардам бере аларыңызды жана сиз менен кантип байланышууну түшүнөт. Жөнөкөй тил менен жазып, ашыкчасы жок тыкан жасалга жасайм.',
      'Дайыма үйрөнүп, жаңы куралдарды сынап көрөм, ал эми Instagram’ымда бизнес үчүн сайттар жана технологиялар тууралуу айтып берем.',
    ],
    extrasTitle: 'Дагы эмнени билем',
    extras: [
      {
        title: 'AI-технологиялар',
        text: 'Нейротармактар бизнеске тексттерге, сүрөттөргө жана күнүмдүк иштерге кеткен убакытты кантип үнөмдөйт.',
        cta: 'AI боюнча консультация',
        imageAlt: 'Робот жана AI деген жазуу — бизнес үчүн нейротармактар',
        message: 'Саламатсызбы! Бизнес үчүн AI-технологиялар боюнча консультацияга жазылгым келет. Ал кантип өтөт?',
      },
      {
        title: 'Таргеттелген жарнама',
        text: 'Сунушуңузга кызыккан адамдарды сайтка жана профилге кантип алып келүү керек.',
        cta: 'Таргет боюнча консультация',
        imageAlt: 'Жарнама кабинети ачык турган ноутбук',
        message: 'Саламатсызбы! Таргеттелген жарнама боюнча консультацияга жазылгым келет. Ал кантип өтөт?',
      },
    ],
  },
  contactSection: {
    title: 'Сайтыңызды талкуулайлы',
    text: 'Мага WhatsApp’ка жазыңыз — билдирүү даяр, аны ошол бойдон жөнөтсөңүз же ишиңиз тууралуу бир-эки сөз кошсоңуз болот.',
  },
  ui: {
    nav: { services: 'Кызматтар', portfolio: 'Иштер', process: 'Кантип иштейбиз', about: 'Мен жөнүндө', contacts: 'Байланыш' },
    menuOpen: 'Менюну ачуу',
    menuClose: 'Менюну жабуу',
    themeLight: 'Жарык теманы күйгүзүү',
    themeDark: 'Караңгы теманы күйгүзүү',
    langLabel: 'Тил',
    chooseFormat: 'Бардык кызматтар',
    from: (p) => (p.endsWith(' сом') ? `${p}дон баштап` : `${p} баштап`),
    writeWhatsapp: 'WhatsApp’ка жазуу',
    servicesLabel: 'Кызматтар',
    servicesTitle: 'Сиз үчүн кандай сайт жасай алам',
    projectsLabel: "Ачкычка чейин системалар",
    projectsTitle: "Бизнес үчүн тиркемелер жана системалар",
    projectsText: "Сайттар гана эмес: сатуу, эсеп, жазуу жана команда үчүн иштеген системаларды жасайм. Баалар «баштап», так баасын тапшырманы талкуулагандан кийин айтам.",
    includes: "Камтыйт",
    term: "Мөөнөтү",
    forWhom: 'Кимге ылайыктуу',
    task: 'Кандай маселени чечет',
    cost: 'Баасы',
    prepayment: (pct, amount) => `Алдын ала төлөм ${pct}% — ${amount}`,
    priceNote: 'Баалар «баштап» деп көрсөтүлгөн: так баасы иштин көлөмүнө жана сизде кандай материалдар бар экенине жараша болот.',
    notSure: 'Эмнени тандаарыңызды билбей жатасызбы? Жазыңыз — жардам берем.',
    portfolioLabel: 'Портфолио',
    portfolioTitle: 'Менин иштерим',
    studyProject: 'Окуу долбоору',
    openSite: 'Сайтты ачуу →',
    processLabel: 'Иш кантип жүрөт',
    processTitle: 'Идеядан даяр сайтка чейин беш түшүнүктүү кадам',
    aboutLabel: 'Мен жөнүндө',
    aboutTitle: 'Кардарларыңызга түшүнүктүү сайттарды жасайм',
    contactsLabel: 'Байланыш',
    pay: 'Төлөө',
    prepay: (pct) => `${pct}% алдын ала төлөө`,
    opening: 'Төлөм ачылууда…',
    payError: 'Төлөмдү ачуу мүмкүн болгон жок.',
    orderMessage: (title, price) => `Саламатсызбы! «${title}» (${price}) буйрутма кылгым келет. Кантип төлөсөм болот?`,
    paidOk: 'Рахмат! Төлөм кабыл алынды. Долбоорду баштоо үчүн мага WhatsApp’ка билдирүү жөнөтүңүз.',
    paidCancel: 'Төлөм жокко чыгарылды. Суроолоруңуз болсо — WhatsApp’ка жазыңыз.',
    reportPaid: 'Төлөм тууралуу WhatsApp’ка жазуу',
    paidMsg: (s, a, id) => `Саламатсызбы! «${s}» (${a}) үчүн төлөдүм. Төлөм номери: …${id}. Долбоордун деталдарын талкуулайлы.`,
    paidMsgGeneric: 'Саламатсызбы! Сайтта кызмат үчүн төлөдүм. Долбоордун деталдарын талкуулайлы.',
    finikReturn: 'Рахмат! Төлөм өткөн болсо, WhatsApp’ка жазыңыз, долбооруңузду дароо баштайм.',
    close: 'Жабуу',
    stripeNote: 'Stripe төлөмүнүн тест режими: акча чегерилбейт. Текшерүү үчүн карта 4242 4242 4242 4242.',
    offer: 'Коомдук оферта',
    privacy: 'Купуялык саясаты',
    weAccept: 'Төлөмгө кабыл алабыз',
    inn: 'ИНН',
    qrTitle: 'QR аркылуу төлөө',
    qrAmount: 'Төлөнө турган сумма',
    qrSteps: [
      'Телефондон: «Банк тиркемесин ачуу» баскычын басып, банкыңызды тандаңыз. Компьютерден: банк тиркемесиндеги камера менен QRды сканерлеңиз.',
      'Сумманы жазыңыз. Эгер Kasi менен башка баа макулдашылса, ошону жазыңыз.',
      'Төлөмдү ырастап, «Чекти WhatsAppка жөнөтүү» баскычын басыңыз.',
    ],
    qrOpenBank: 'Банк тиркемесин ачуу',
    qrSendReceipt: 'Чекти WhatsAppка жөнөтүү',
    qrPaidMsg: (title, price) => `Саламатсызбы! «${title}» үчүн QR аркылуу ${price} төлөдүм. Чекти жөнөтөм.`,
    perHour: (p) => p,
    marquee: [
      'Лендингдер',
      'Кызмат сайттары',
      'Визитка сайттар',
      'Интернет-дүкөндөр',
      'Туризм сайттары',
      'Телефондон ыңгайлуу',
      'WhatsApp баскычы',
      'Instagram’да шилтеме',
      'Түшүнүктүү тексттер',
    ],
  },
  chat: {
    title: 'Kasi’нин жардамчысы',
    subtitle: 'Дароо жооп берем, 24/7',
    open: 'Чатты ачуу',
    close: 'Чатты жабуу',
    greeting: 'Саламатсызбы! Сайт тандоого жардам берип, көп берилүүчү суроолорго жооп берем. Төмөндөн суроо тандаңыз же өзүңүз жазыңыз.',
    placeholder: 'Суроо жазыңыз…',
    send: 'Жөнөтүү',
    topics: {
      prices: 'Сайт канча турат?',
      which: 'Мага кайсы сайт туура келет?',
      payment: 'Төлөм кантип жүрөт?',
      timeline: 'Канча убакыт кетет?',
      needs: 'Менден эмне керек?',
      consult: 'AI жана таргет боюнча консультация',
      human: 'Kasi’ге жазуу',
    },
    pricesIntro: 'Баалар (баштап):',
    pricesOutro: 'Так баасын Kasi тапшырманы талкуулагандан кийин айтат.',
    which:
      'Бир сунуш же акция — лендинг. Кызматтар көп болсо — кызмат сайты. Өзүңүз тууралуу адис катары айтып берүү — визитка сайт. Товар сатсаңыз — интернет-дүкөн. Турлар, гиддер, конок үйлөр — туризм сайты. Ишенбей жатсаңыз, Kasi WhatsApp’та кеңеш берет.',
    timeline:
      'Мөөнөтү иштин көлөмүнө жараша: канча барак керек жана тексттер менен сүрөттөр даярбы. Так мөөнөттү Kasi тапшырманы талкуулагандан кийин айтат.',
    consult: 'Kasi бизнес үчүн AI-технологиялар жана таргеттелген жарнама боюнча консультация берет. WhatsApp аркылуу жазылуу үчүн теманы тандаңыз.',
    human: 'Kasi’ге WhatsApp’ка жазыңыз — билдирүү даяр.',
    fallback: 'Бул суроого Kasi өзү жакшыраак жооп берет. Аны WhatsApp’ка жөнөтүңүз — сизге жеке жооп беришет.',
    writeKasi: 'Kasi’ге WhatsApp’ка жазуу',
    askInWhatsapp: 'WhatsApp’та суроо',
  },
};

const en: SiteText = {
  htmlTitle: 'Kasi — websites for business',
  metaDescription:
    'Landing pages, service websites, personal sites, online stores and tourism websites. Let’s discuss your website on WhatsApp.',
  ctaLabel: 'Discuss your website on WhatsApp',
  whatsappMessage: 'Hello! I’d like to order a website. Where do we start?',
  hero: {
    eyebrow: 'Websites for small businesses and specialists',
    title: 'I build websites for business',
    text: 'A website where clients instantly see what you offer and how to reach you. It works together with your Instagram and helps you get more enquiries.',
    note: 'Tell me about your business and I’ll suggest the right format.',
    rotating: ['salons', 'experts', 'craftspeople', 'cafés', 'studios', 'tutors'],
    rotatingPrefix: 'Websites for ',
    rotatingSuffix: '',
  },
  features: [
    { title: 'Mobile-first', text: 'I design the phone version first, because clients come from Instagram.' },
    { title: 'WhatsApp button', text: 'Clients message you in one tap, with the text already written.' },
    { title: 'Help with copy', text: 'No texts yet? We’ll write them together in plain language.' },
  ],
  projects: [
    {
      "title": "CRM system",
      "text": "All clients and deals in one place, so your sales team knows who to call and what to offer.",
      "includes": [
        "Client cards with history",
        "Deal pipeline",
        "Manager and admin roles"
      ],
      "term": "2–3 weeks"
    },
    {
      "title": "Bookkeeping app",
      "text": "Income, expenses and invoices for a small business, without spreadsheets or notebooks.",
      "includes": [
        "Income and expense tracking",
        "PDF invoices",
        "Reports and charts"
      ],
      "term": "3 weeks"
    },
    {
      "title": "Company website",
      "text": "A modern multi-page website: services, portfolio and a request form.",
      "includes": [
        "Responsive design",
        "SEO and fast loading",
        "Request form"
      ],
      "term": "3–7 days"
    },
    {
      "title": "Logistics system (TMS)",
      "text": "Orders, drivers and routes, with every shipment and its status in view.",
      "includes": [
        "Order and cargo register",
        "Driver assignment",
        "Delivery statuses"
      ],
      "term": "4 weeks"
    },
    {
      "title": "Web POS for shops and cafés",
      "text": "Sales, receipts and daily takings right in the browser.",
      "includes": [
        "Product catalogue and barcodes",
        "Receipt printing",
        "Shift and cashier reports"
      ],
      "term": "3–4 weeks"
    },
    {
      "title": "Warehouse and stock",
      "text": "Stock in, stock out and what is left, with alerts when something runs low.",
      "includes": [
        "Stock in and out",
        "Low-stock alerts",
        "Excel export"
      ],
      "term": "3 weeks"
    },
    {
      "title": "Online booking",
      "text": "Clients book a free slot at your salon, clinic, barbershop or gym on their own.",
      "includes": [
        "Calendar and free slots",
        "WhatsApp reminders",
        "Staff schedules"
      ],
      "term": "2 weeks"
    },
    {
      "title": "School or course portal",
      "text": "Students, groups, attendance and grades, plus a parent account.",
      "includes": [
        "Attendance and grades",
        "Parent account",
        "Payment tracking"
      ],
      "term": "4 weeks"
    },
    {
      "title": "AI chatbot for business",
      "text": "Answers clients on your site from your own materials and hands tricky questions to you.",
      "includes": [
        "Trained on your documents",
        "Website widget",
        "History and handover to a manager"
      ],
      "term": "1–2 weeks"
    },
    {
      "title": "Online store",
      "text": "Product catalog, cart and online payment for a local brand.",
      "includes": [
        "Product cards and filters",
        "Cart and checkout",
        "Order management"
      ],
      "term": "3 weeks"
    },
    {
      "title": "Café and restaurant ordering",
      "text": "An online menu with photos and orders for delivery or pickup.",
      "includes": [
        "Menu with dish photos",
        "Delivery and pickup",
        "Kitchen order queue"
      ],
      "term": "2 weeks"
    },
    {
      "title": "Real estate portal",
      "text": "Listings with photos, map and district search, and enquiries to agents.",
      "includes": [
        "Listings and photo galleries",
        "Map and district filters",
        "Enquiries to agents"
      ],
      "term": "4 weeks"
    },
    {
      "title": "Job board",
      "text": "A vacancy catalogue where companies find staff and people find work.",
      "includes": [
        "Job search and filters",
        "Candidate applications",
        "Employer accounts"
      ],
      "term": "3 weeks"
    },
    {
      "title": "Event ticketing",
      "text": "Event listings, online ticket sales and QR-code entry for guests.",
      "includes": [
        "Event pages",
        "Online ticket payment",
        "QR-code entry"
      ],
      "term": "3 weeks"
    },
    {
      "title": "Fitness coach app",
      "text": "Workout plans, client progress and a direct line to the coach.",
      "includes": [
        "Workout library",
        "Progress tracking",
        "Chat with the coach"
      ],
      "term": "3 weeks"
    },
    {
      "title": "Tour booking",
      "text": "Sell tours with destination galleries, dates and booking.",
      "includes": [
        "Tour catalog",
        "Dates and available spots",
        "Booking requests"
      ],
      "term": "2 weeks"
    },
    {
      "title": "HR portal for teams",
      "text": "Staff records, leave requests and onboarding in one place.",
      "includes": [
        "Staff directory",
        "Leave requests",
        "Onboarding checklists"
      ],
      "term": "3 weeks"
    },
    {
      "title": "Business analytics",
      "text": "Sales, revenue and marketing numbers on one clear dashboard.",
      "includes": [
        "Revenue charts",
        "Data import",
        "Reports and export"
      ],
      "term": "3 weeks"
    },
    {
      "title": "Specialist portfolio",
      "text": "A personal website for a photographer, designer or freelancer.",
      "includes": [
        "Project galleries",
        "Services and reviews",
        "Request form"
      ],
      "term": "1 week"
    },
    {
      "title": "Local services marketplace",
      "text": "A platform where clients find local specialists and send requests.",
      "includes": [
        "Specialist profiles",
        "Reviews and ratings",
        "Service requests"
      ],
      "term": "4 weeks"
    }
  ],
  services: [
    {
      title: 'Landing page for one offer',
      forWhom: 'For anyone selling one service, course or product, or running a promotion.',
      task: 'One page that explains your offer in detail, answers questions and leads to one goal: an enquiry. Easy to share in ads and in your profile bio.',
    },
    {
      title: 'Service website for business',
      forWhom: 'For salons, studios, workshops, service companies and small businesses.',
      task: 'Shows all your services, examples of work and contacts in one place. Clients find what they need and message you, and you stop explaining the same things in chat.',
    },
    {
      title: 'Personal website for a specialist',
      forWhom: 'For psychologists, lawyers, tutors, craftspeople, photographers and experts.',
      task: 'A neat page about you: what you do, who you work with and how to book. Helps you look professional and build trust from the first visit.',
    },
    {
      title: 'Online store',
      forWhom: 'For clothing, cosmetics, gift and handmade shops, and anyone selling through Instagram.',
      task: 'A product catalogue with photos, prices and descriptions, a cart and online payment. Clients choose and pay on their own, and you get a ready order instead of a long DM chat.',
      imageAlt: 'Laptop showing a clothing store catalogue',
    },
    {
      title: 'Tourism website',
      forWhom: 'For travel agencies, guides, guesthouses, yurt camps and tour organisers in Kyrgyzstan.',
      task: 'Beautifully presents tours and places: day-by-day itinerary, photos, dates and prices, reviews. Travellers, including those from abroad, pick a tour themselves and send a request or pay online.',
      imageAlt: 'Hikers with backpacks in the mountains',
    },
  ],
  paymentTitle: 'How payment works',
  paymentPoints: [
    'First we discuss your project, and I give you the exact price of your website.',
    'You pay online, and I start building your website right away.',
    'Agreed revisions are included: I keep refining until you’re happy with the result.',
  ],
  steps: [
    {
      title: 'We discuss the project',
      text: 'You message me on WhatsApp. I ask about your business, your clients and what the website should do. Together we choose the right format.',
    },
    {
      title: 'We gather materials',
      text: 'You send what you already have: photos, logo, service descriptions, prices and contacts. If there are no texts, I’ll help write them.',
    },
    {
      title: 'I build the website',
      text: 'I plan the structure, write and design the pages, and make sure the site looks great on a phone first.',
    },
    {
      title: 'We agree on revisions',
      text: 'I show you the finished version. You review it and send comments, and I make changes until you’re happy.',
    },
    {
      title: 'We go live',
      text: 'I publish the website and check every link and button. You get an address to add to Instagram and send to clients.',
    },
  ],
  about: {
    photoAlt: 'Kasi working on a laptop with mountains in the background',
    tagline: 'I build websites for business',
    paragraphs: [
      'Hi! I’m Kasi, and I build websites for small businesses and specialists.',
      'I want every website to be clear: a visitor comes from Instagram and within a minute understands how you can help and how to reach you. I write in plain language and keep the design clean.',
      'I keep learning and trying new tools, and on my Instagram I share tips about websites and technology for business.',
    ],
    extrasTitle: 'I also know about',
    extras: [
      {
        title: 'AI technology',
        text: 'How neural networks help businesses save time on texts, images and routine tasks.',
        cta: 'AI consultation',
        imageAlt: 'Robot and the letters AI — neural networks for business',
        message: 'Hello! I’d like to book a consultation on AI for business. How does it work?',
      },
      {
        title: 'Targeted advertising',
        text: 'How to bring people who are interested in your offer to your website and profile.',
        cta: 'Ads consultation',
        imageAlt: 'Laptop with an ads dashboard open',
        message: 'Hello! I’d like to book a consultation on targeted advertising. How does it work?',
      },
    ],
  },
  contactSection: {
    title: 'Let’s talk about your website',
    text: 'Message me on WhatsApp. The text is ready: send it as is or add a few words about your business.',
  },
  ui: {
    nav: { services: 'Services', portfolio: 'Work', process: 'Process', about: 'About', contacts: 'Contact' },
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    themeLight: 'Switch to light theme',
    themeDark: 'Switch to dark theme',
    langLabel: 'Language',
    chooseFormat: 'All services',
    from: (p) => `from ${p}`,
    writeWhatsapp: 'Message on WhatsApp',
    servicesLabel: 'Services',
    servicesTitle: 'What kind of website I can build for you',
    projectsLabel: "Turnkey systems",
    projectsTitle: "Business apps and systems",
    projectsText: "Not just websites: I build working systems for sales, accounting, booking and teams. Prices are “from”; I’ll give the exact price after we discuss the task.",
    includes: "Includes",
    term: "Timeline",
    forWhom: 'Who it’s for',
    task: 'What it does',
    cost: 'Price',
    prepayment: (pct, amount) => `${pct}% upfront — ${amount}`,
    priceNote: 'Prices are “from”: the exact price depends on the scope and on what materials you already have.',
    notSure: 'Not sure what to choose? Message me and I’ll help.',
    portfolioLabel: 'Portfolio',
    portfolioTitle: 'My work',
    studyProject: 'Study project',
    openSite: 'Open website →',
    processLabel: 'How we work',
    processTitle: 'Five clear steps from idea to finished website',
    aboutLabel: 'About me',
    aboutTitle: 'I build websites your clients understand',
    contactsLabel: 'Contact',
    pay: 'Pay',
    prepay: (pct) => `Pay ${pct}% upfront`,
    opening: 'Opening payment…',
    payError: 'Couldn’t open the payment page.',
    orderMessage: (title, price) => `Hello! I’d like to order “${title}” (${price}). How can I pay?`,
    paidOk: 'Thank you! Payment received. Send me a WhatsApp message so we can start your project.',
    paidCancel: 'Payment cancelled. If you have any questions, message me on WhatsApp.',
    reportPaid: 'Tell Kasi on WhatsApp',
    paidMsg: (s, a, id) => `Hello! I’ve paid for “${s}” (${a}). Payment ID: …${id}. Let’s discuss the project details.`,
    paidMsgGeneric: 'Hello! I’ve paid for a service on your website. Let’s discuss the project details.',
    finikReturn: 'Thank you! If the payment went through, message me on WhatsApp and I’ll start on your project right away.',
    close: 'Close',
    stripeNote: 'Stripe test mode: no money is charged. Test card 4242 4242 4242 4242.',
    offer: 'Public offer',
    privacy: 'Privacy policy',
    weAccept: 'We accept',
    inn: 'Tax ID (INN)',
    qrTitle: 'Pay by QR',
    qrAmount: 'Amount to pay',
    qrSteps: [
      'On a phone: tap “Open bank app” and choose your bank. On a computer: scan the QR with your bank app.',
      'Enter the amount. If you agreed on a different price with Kasi, enter that.',
      'Confirm the payment and tap “Send receipt on WhatsApp”.',
    ],
    qrOpenBank: 'Open bank app',
    qrSendReceipt: 'Send receipt on WhatsApp',
    qrPaidMsg: (title, price) => `Hello! I paid “${title}” by QR, amount ${price}. Sending the receipt.`,
    perHour: (p) => p,
    marquee: [
      'Landing pages',
      'Service websites',
      'Personal websites',
      'Online stores',
      'Tourism websites',
      'Mobile-first',
      'WhatsApp button',
      'Instagram link',
      'Clear copy',
    ],
  },
  chat: {
    title: 'Kasi’s assistant',
    subtitle: 'Instant answers, 24/7',
    open: 'Open chat',
    close: 'Close chat',
    greeting: 'Hello! I can help you choose a website and answer common questions. Pick a question below or type your own.',
    placeholder: 'Type a question…',
    send: 'Send',
    topics: {
      prices: 'How much is a website?',
      which: 'Which website suits me?',
      payment: 'How does payment work?',
      timeline: 'How long does it take?',
      needs: 'What do you need from me?',
      consult: 'AI and ads consultation',
      human: 'Message Kasi',
    },
    pricesIntro: 'Prices start from:',
    pricesOutro: 'Kasi will give you the exact price after discussing your project.',
    which:
      'One offer or a promotion: a landing page. Many services: a service website. Presenting yourself as a specialist: a personal website. Selling products: an online store. Tours, guides, guesthouses: a tourism website. Not sure? Kasi will help on WhatsApp.',
    timeline:
      'It depends on the scope: how many pages you need and whether texts and photos are ready. Kasi will give you an exact timeline after discussing your project.',
    consult: 'Kasi offers consultations on AI for business and on targeted advertising. Pick a topic to book on WhatsApp.',
    human: 'Message Kasi on WhatsApp — the text is ready.',
    fallback: 'Kasi can answer this one best. Send your question on WhatsApp and you’ll get a personal reply.',
    writeKasi: 'Message Kasi on WhatsApp',
    askInWhatsapp: 'Ask on WhatsApp',
  },
};

export const texts: Record<Lang, SiteText> = { ru, ky, en };

type Priced = { price: number; priceSom?: number };

/** Цена услуги: [основная, дополнительная]. Сомы на русском и кыргызском, доллары на английском */
export function priceParts(service: Priced, lang: Lang): [string, string?] {
  const group = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  if (lang !== 'en' && service.priceSom) {
    const som = `${group(service.priceSom)} сом`;
    return [som];
  }
  return [`$${service.price.toLocaleString('en-US')}`];
}

export function priceOf(service: Priced, lang: Lang) {
  const [main, alt] = priceParts(service, lang);
  return alt ? `${main} (${alt})` : main;
}

export function detectLang(): Lang {
  try {
    const param = new URLSearchParams(window.location.search).get('lang');
    if (param === 'ru' || param === 'ky' || param === 'en') return param;
    if (param === 'kg') return 'ky';
    const saved = localStorage.getItem('lang');
    if (saved === 'ru' || saved === 'ky' || saved === 'en') return saved;
    const nav = (navigator.language || '').toLowerCase();
    if (nav.startsWith('ky')) return 'ky';
    if (nav.startsWith('en')) return 'en';
  } catch {
    /* ignore */
  }
  return 'ru';
}
