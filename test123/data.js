(function () {
  'use strict';

  var STAGES = [
    { id: 'FREE', label: 'Свободный объект', color: '#10b981' },
    { id: 'OTHER_AN', label: 'Другое АН', color: '#06b6d4' },
    { id: 'MODERATION', label: 'На прозвоне', color: '#f59e0b' },
    { id: 'WORK_RENT', label: 'В работе аренда', color: '#3b82f6' },
    { id: 'WORK_SALE', label: 'В работе продажа', color: '#6366f1' },
    { id: 'VIDEO', label: 'Видеообзор', color: '#8b5cf6' },
    { id: 'EXCLUSIVE', label: 'Эксклюзив', color: '#d946ef' },
    { id: 'DEPOSIT', label: 'Задаток', color: '#ec4899' },
    { id: 'DEAL', label: 'Сделка', color: '#059669' },
    { id: 'POSTPONED', label: 'Отложено', color: '#64748b' }
  ];

  var PHOTOS = [
    {
      id: 'ph1',
      url: './assets/photo-1.jpg',
      caption: 'Гостиная-студия с панорамными окнами'
    },
    {
      id: 'ph2',
      url: './assets/photo-2.jpg',
      caption: 'Кухня-столовая с островом и встроенной техникой'
    },
    {
      id: 'ph3',
      url: './assets/photo-3.jpg',
      caption: 'Спальня с выходом в гардеробную'
    },
    {
      id: 'ph4',
      url: './assets/photo-4.jpg',
      caption: 'Санузел с душевой зоной walk-in'
    },
    {
      id: 'ph5',
      url: './assets/photo-5.jpg',
      caption: 'Обеденная зона у окон с видом на зелёный двор'
    },
    {
      id: 'ph6',
      url: './assets/photo-6.jpg',
      caption: 'Фасад ЖК «Парковый Квартал» и двор'
    }
  ];

  var AGENTS = [
    {
      id: 'ag1',
      name: 'Дмитрий Соколов',
      shortRole: 'Агент по недвижимости',
      phone: '+38 (093) 000-55-66',
      email: 'agent.demo@example.com',
      initials: 'ДС'
    },
    {
      id: 'ag2',
      name: 'Елена Мороз',
      shortRole: 'Старший агент',
      phone: '+38 (066) 000-77-88',
      email: 'elena.demo@example.com',
      initials: 'ЕМ'
    },
    {
      id: 'ag3',
      name: 'Артём Савченко',
      shortRole: 'Руководитель отдела',
      phone: '+38 (097) 000-99-00',
      email: 'artem.demo@example.com',
      initials: 'АС'
    }
  ];

  var OWNERS = [
    {
      id: 'ow1',
      name: 'Андрей Коваленко',
      role: 'Владелец',
      phone: '+38 (050) 000-11-22',
      email: 'owner.demo@example.com',
      initials: 'АК',
      isPrimary: true
    },
    {
      id: 'ow2',
      name: 'Марина Коваленко',
      role: 'Сособственник',
      phone: '+38 (067) 000-33-44',
      email: 'coowner.demo@example.com',
      initials: 'МК',
      isPrimary: false
    }
  ];

  var DEAL_MODES = {
    rent: {
      key: 'rent',
      label: 'Аренда',
      badge: 'Долгосрочная аренда',
      defaultStage: 'WORK_RENT',
      title: '2-комнатная квартира 64 м² с панорамными окнами в ЖК «Парковый Квартал»',
      priceMain: '24 500 UAH',
      priceSuffix: '/ мес',
      priceRaw: 24500,
      currency: 'UAH',
      pricePerM2: '383 UAH/м²',
      priceChange: {
        dir: 'down',
        label: '-1 500 UAH (-6%)',
        from: '26 000 UAH',
        to: '24 500 UAH'
      },
      conversions: [
        { code: 'USD', value: '$589' },
        { code: 'EUR', value: '€542' }
      ],
      commission: '50% по аренде (единоразово)',
      statePrograms: '—',
      utilities: 'По счётчикам + охрана 850 UAH',
      description:
        'Светлая 2-комнатная квартира в современном доме бизнес-класса ЖК «Парковый Квартал» (демо-объект с вымышленными данными). Выполнена функциональная планировка: просторная кухня-гостиная с островом, отдельная спальня с гардеробной, совмещённый санузел с душевой walk-in и утеплённая панорамная лоджия с видом на сквер. Дом оборудован резервным генератором на лифты, воду и отопление; в подземном паркинге предусмотрено сертифицированное укрытие. Полный комплект встроенной техники, скоростной оптоволоконный интернет, возможна аренда с воспитанными питомцами.'
    },
    sale: {
      key: 'sale',
      label: 'Продажа',
      badge: 'Прямая продажа',
      defaultStage: 'WORK_SALE',
      title: 'Продажа 2-комнатной квартиры 64 м² с дизайнерским ремонтом в ЖК «Парковый Квартал»',
      priceMain: '$92 000',
      priceSuffix: '',
      priceRaw: 92000,
      currency: 'USD',
      pricePerM2: '$1 438/м²',
      priceChange: {
        dir: 'down',
        label: '-$3 000 (-3%)',
        from: '$95 000',
        to: '$92 000'
      },
      conversions: [
        { code: 'UAH', value: '3 827 200 ₴' },
        { code: 'EUR', value: '€84 640' }
      ],
      commission: 'Без комиссии для покупателя',
      statePrograms: 'єОселя 3% / 7%, єВідновлення',
      utilities: 'Своя котельная, ОСМД',
      description:
        'Предлагается к продаже видовая 2-комнатная квартира в современном ЖК «Парковый Квартал» (демо-объект с вымышленными данными). Право собственности более 3 лет, документы готовы к быстрой сделке, возможна покупка по программе єОселя. Дизайнерский ремонт в спокойной архитектурной палитре: натуральный светлый дуб, широкоформатный керамогранит, тёплый пол по всей квартире, шумоизоляция стен. Резервное питание дома и подземный паркинг с лифтом прямо на этаж.'
    }
  };

  var LOCATION = {
    region: 'Киевская обл.',
    city: 'Киев',
    district: 'Печерский р-н',
    street: 'ул. Тестовая Архитектурная',
    house: '14Б',
    entrance: '2',
    apartment: '84',
    postalCode: '01001',
    metro: 'Дворец Спорта',
    metroWalk: '6 мин пешком · 480 м',
    landmark: 'Напротив Центрального паркового сквера',
    shortAddress: 'Киев, Печерский р-н, ул. Тестовая Архитектурная, 14Б (подъезд 2, кв. 84)',
    compactAddress: 'ул. Тестовая Архитектурная, 14Б · Печерский р-н',
    transportPoi: [
      { id: 't1', name: 'м. Дворец Спорта', dist: '480 м', time: '6 мин', kind: 'metro', x: 74, y: 27 },
      { id: 't2', name: 'м. Олимпийская', dist: '850 м', time: '11 мин', kind: 'metro', x: 24, y: 74 },
      { id: 't3', name: 'Остановка «Парковая»', dist: '180 м', time: '2 мин', kind: 'bus', x: 40, y: 38 },
      { id: 't4', name: 'Велодорожка (парк)', dist: '120 м', time: '2 мин', kind: 'bike', x: 64, y: 66 }
    ],
    infraPoi: [
      { id: 'i1', name: 'Супермаркет «Фреш»', dist: '210 м', time: '3 мин', kind: 'shop', x: 32, y: 24 },
      { id: 'i2', name: 'Фитнес-клуб Prime', dist: '320 м', time: '4 мин', kind: 'gym', x: 78, y: 58 },
      { id: 'i3', name: 'Лицей №14', dist: '450 м', time: '6 мин', kind: 'school', x: 18, y: 46 },
      { id: 'i4', name: 'Аптека 24/7', dist: '150 м', time: '2 мин', kind: 'health', x: 58, y: 21 },
      { id: 'i5', name: 'Парк и набережная', dist: '190 м', time: '3 мин', kind: 'park', x: 72, y: 78 }
    ]
  };

  function getSpecGroups(dealMode) {
    var d = DEAL_MODES[dealMode] || DEAL_MODES.rent;
    return [
      {
        id: 'space',
        title: 'Пространство',
        icon: 'layout-grid',
        items: [
          { label: 'Категория', val: 'Жилая недвижимость' },
          { label: 'Тип объекта', val: 'Квартира' },
          { label: 'Комнат', val: '2' },
          { label: 'Этаж / этажность', val: '9 / 18' },
          { label: 'Общая площадь', val: '64 м²' },
          { label: 'Жилая площадь', val: '36 м²' },
          { label: 'Кухня', val: '14 м²' },
          { label: 'Высота потолков', val: '2.85 м' },
          { label: 'Планировка', val: 'Раздельная + кухня-гостиная' }
        ]
      },
      {
        id: 'building',
        title: 'Здание и конструктив',
        icon: 'building-2',
        items: [
          { label: 'Жилой комплекс', val: 'ЖК «Парковый Квартал»' },
          { label: 'Класс жилья', val: 'Бизнес' },
          { label: 'Материал стен', val: 'Монолитно-каркасный / керамоблок' },
          { label: 'Год постройки', val: '2021' },
          { label: 'Состояние / ремонт', val: 'Дизайнерский ремонт' },
          { label: 'Лифты', val: 'Пассажирский + грузовой' },
          { label: 'Балкон / лоджия', val: 'Панорамная утеплённая лоджия' }
        ]
      },
      {
        id: 'utility',
        title: 'Коммуникации и комфорт',
        icon: 'zap',
        items: [
          { label: 'Отопление', val: 'Своя котельная + тёплый пол' },
          { label: 'Электричество', val: '12 кВт · резервный генератор' },
          { label: 'Санузел', val: 'Совмещённый, 1 (walk-in душ)' },
          { label: 'Паркинг', val: 'Подземный с лифтом на этаж' },
          { label: 'Мебель и техника', val: 'Полная комплектация' }
        ]
      },
      {
        id: 'legal',
        title: 'Юридика и финансы',
        icon: 'file-check-2',
        items: [
          { label: 'Тип сделки', val: d.label },
          { label: 'Право собственности', val: 'Свидетельство (> 3 лет)' },
          { label: 'Комиссия', val: d.commission },
          { label: 'Коммунальные', val: d.utilities },
          { label: 'Госпрограммы', val: d.statePrograms },
          { label: 'Видеообзор', val: 'Есть (Full HD, 2:14)' }
        ]
      }
    ];
  }

  var AMENITIES = [
    {
      group: 'Безопасность и автономность',
      tone: 'highlight',
      items: [
        { label: 'Резервное питание / Генератор', icon: 'zap' },
        { label: 'Укрытие в подземном паркинге', icon: 'shield-check' },
        { label: 'Закрытый двор и охрана 24/7', icon: 'lock' }
      ]
    },
    {
      group: 'Комфорт',
      tone: 'neutral',
      items: [
        { label: 'Можно с животными', icon: 'paw-print' },
        { label: 'Кондиционер (2 шт.)', icon: 'wind' },
        { label: 'Тёплый пол по всей квартире', icon: 'thermometer' },
        { label: 'Гардеробная комната', icon: 'door-open' },
        { label: 'Панорамные окна', icon: 'maximize-2' }
      ]
    },
    {
      group: 'Бытовая техника',
      tone: 'neutral',
      items: [
        { label: 'Посудомоечная машина', icon: 'check' },
        { label: 'Стирально-сушильная машина', icon: 'check' },
        { label: 'Индукционная плита', icon: 'check' },
        { label: 'Кофемашина и духовой шкаф', icon: 'check' }
      ]
    },
    {
      group: 'Мультимедиа и связь',
      tone: 'neutral',
      items: [
        { label: 'Гигабитное оптоволокно (GPON)', icon: 'wifi' },
        { label: 'Smart TV 55"', icon: 'tv' }
      ]
    }
  ];

  var DOCUMENTS = [
    { id: 'doc1', title: 'Выписка из госреестра (Демо PDF)', meta: 'PDF · 1.4 МБ · Проверено 14.12.2026', kind: 'Реестр' },
    { id: 'doc2', title: 'Технический паспорт БТИ (Демо PDF)', meta: 'PDF · 2.1 МБ · Актуальный план 64 м²', kind: 'Техпаспорт' }
  ];

  var AUDIT = {
    createdBy: 'Елена Мороз',
    createdAt: '14.12.2026, 11:24',
    updatedAt: '24.12.2026, 10:15',
    transferred: true,
    objectNumber: '#904'
  };

  var INITIAL_FEED = [
    {
      id: 'ev1',
      type: 'CALL',
      tone: 'emerald',
      title: 'Прозвон: дозвонились до владельца',
      desc: 'Подтвердил актуальность цены и готовность к показам по будням после 17:00.',
      author: 'Дмитрий Соколов',
      time: 'Сегодня, 10:15'
    },
    {
      id: 'ev2',
      type: 'PORTAL',
      tone: 'blue',
      title: 'Запрос с портала: Мария Л.',
      desc: '«Добрый день! Можно посмотреть квартиру в пятницу вечером? Ищем на длительный срок, без детей, один кот.»',
      author: 'Портал · OLX (демо)',
      time: 'Вчера, 19:42',
      canReply: true,
      replied: false
    },
    {
      id: 'ev3',
      type: 'CHANGE',
      tone: 'amber',
      title: 'Снижение цены (-6%)',
      desc: 'Цена изменена с 26 000 UAH на 24 500 UAH по согласованию с владельцем.',
      author: 'Дмитрий Соколов',
      time: '21.12.2026, 16:08'
    },
    {
      id: 'ev4',
      type: 'CHANGE',
      tone: 'indigo',
      title: 'Смена этапа воронки',
      desc: 'Объект переведён с этапа «На прозвоне» → «В работе аренда».',
      author: 'Елена Мороз',
      time: '19.12.2026, 12:30'
    },
    {
      id: 'ev5',
      type: 'COMMENT',
      tone: 'slate',
      title: 'Заметка агента',
      desc: 'Ключи временно у консьержа во 2-м подъезде на случай срочного показа. Уточнять за 2 часа.',
      author: 'Дмитрий Соколов',
      time: '17.12.2026, 14:11'
    },
    {
      id: 'ev6',
      type: 'TASK',
      tone: 'violet',
      title: 'Выполнена фотосъёмка интерьера',
      desc: 'Загружены 6 интерьерных фотографий в карточку и включён водяной знак для презентаций.',
      author: 'Елена Мороз',
      time: '14.12.2026, 15:40'
    }
  ];

  var INITIAL_LEADS = [
    {
      id: 'ld1',
      name: 'Ирина Мельник',
      match: 96,
      budget: 'до 26 000 UAH',
      budgetSale: 'до $96 000',
      phone: '+38 (063) 000-21-01',
      note: '2 комн, Печерск, важен генератор',
      status: 'Показ назначен',
      statusTone: 'emerald'
    },
    {
      id: 'ld2',
      name: 'Виктор Громов',
      match: 89,
      budget: 'до 25 000 UAH',
      budgetSale: 'до $93 000',
      phone: '+38 (050) 000-42-02',
      note: 'Ищет рядом с м. Дворец Спорта',
      status: 'Презентация отправлена',
      statusTone: 'blue'
    },
    {
      id: 'ld3',
      name: 'Олег Павленко',
      match: 82,
      budget: 'до 24 000 UAH',
      budgetSale: 'до $89 000',
      phone: '+38 (098) 000-63-03',
      note: 'Нужен подземный паркинг',
      status: 'Новый подбор',
      statusTone: 'slate'
    }
  ];

  var INITIAL_DEALS = [
    {
      id: 'D-418',
      title: 'Аренда · Ирина Мельник',
      titleSale: 'Продажа · Ирина Мельник',
      stage: 'Просмотр назначен',
      date: '25.12.2026, 14:00',
      amountRent: '24 500 UAH',
      amountSale: '$92 000',
      agent: 'Дмитрий Соколов'
    }
  ];

  var INITIAL_PROPOSALS = [
    {
      id: 'pr1',
      lead: 'Ирина Мельник',
      channel: 'Telegram',
      status: 'Заинтересован',
      tone: 'emerald',
      time: 'Сегодня, 09:50'
    },
    {
      id: 'pr2',
      lead: 'Виктор Громов',
      channel: 'WhatsApp',
      status: 'Отправлена презентация',
      tone: 'blue',
      time: 'Вчера, 18:20'
    }
  ];

  var INITIAL_TASKS = [
    {
      id: 'tk1',
      title: 'Показ с Ириной Мельник',
      due: 'Завтра, 14:00',
      assignee: 'Дмитрий Соколов',
      priority: 'high',
      done: false
    },
    {
      id: 'tk2',
      title: 'Уточнить ключи у владельца перед показом',
      due: 'Сегодня, 18:00',
      assignee: 'Дмитрий Соколов',
      priority: 'normal',
      done: false
    }
  ];

  var INITIAL_ADS = [
    {
      id: 'olx',
      name: 'OLX Недвижимость',
      desc: 'Автовыгрузка через XML-фид каждые 4 часа с водяным знаком.',
      enabled: true,
      feedPath: '/api/feeds/demo-olx.xml',
      views: 134
    },
    {
      id: 'domria',
      name: 'DOM.RIA',
      desc: 'Публикация с верификацией площади и геометкой на карте.',
      enabled: true,
      feedPath: '/api/feeds/demo-domria.xml',
      views: 80
    },
    {
      id: 'lun',
      name: 'ЛУН / Rieltor.ua',
      desc: 'Синхронизация каталога жилых комплексов и актуальной цены.',
      enabled: false,
      feedPath: '/api/feeds/demo-rieltor.xml',
      views: 0
    },
    {
      id: 'telegram',
      name: 'Telegram канал АН',
      desc: 'Публикация карточки с фото-альбомом и кнопкой записи на просмотр.',
      enabled: true,
      feedPath: '',
      views: 54
    }
  ];

  var VIEWS = {
    views30d: 412,
    totalViews: 1284,
    bySource: [
      { host: 'Сайт АН', views: 198 },
      { host: 'OLX', views: 134 },
      { host: 'DOM.RIA', views: 80 }
    ],
    byDevice: [
      { device: 'Мобильные', pct: 74, views: 305 },
      { device: 'Десктоп', pct: 26, views: 107 }
    ]
  };

  var PROTO_META = {
    p1: {
      id: 'p1',
      num: '01',
      shortName: 'Mosaic Rail',
      title: 'Hero Mosaic + Sticky Command Rail',
      subtitle: 'Эволюция Yotei / PropTech Pro',
      changes: [
        'Дублирование галереи устранено: сверху сразу архитектурная фото-мозаика (1+4 фото) с переходом в лайтбокс.',
        'Стена из 10 цветных пилюль воронки сжата в компактный Dropdown-этап с индикатором прогресса (4/10).',
        'Рабочие инструменты риелтора (цена, прозвон, владелец, агент, просмотры) всегда закреплены справа в sticky-рейле.',
        '9 серых карточек под адрес заменены одной чистой строкой адреса + чипом метро + картой с POI.'
      ]
    },
    p2: {
      id: 'p2',
      num: '02',
      shortName: 'Linear 3-Pane',
      title: 'Three-Pane Split Workspace',
      subtitle: 'Стиль Attio / Linear для скорости',
      changes: [
        'Трёхколоночный рабочий экран: слева плотный Inspector объекта, в центре контент/карта/связи, справа всегда живая Лента + Прозвон.',
        'Не нужно уходить с вкладки «Детально», чтобы написать заметку, ответить клиенту или зафиксировать недозвон.',
        'Ультратонкая шапка (48px) с интерактивным линейным степпером воронки вместо громоздких пилюль.',
        'Жёсткая швейцарская сетка с 1px разделителями без вложенных «матрёшек» и теней.'
      ]
    },
    p3: {
      id: 'p3',
      num: '03',
      shortName: 'Bento OS',
      title: 'Bento Modular Command Grid',
      subtitle: 'Асимметричная приборная панель',
      changes: [
        'Первый экран считывается за 2 секунды без скролла: фото, цена, статус, владелец, прозвон, карта и пульс рекламы.',
        'Миниатюры фото встроены прямо внутрь главного кадра (никакой отдельной полосы ниже).',
        'Выделенная плитка «Пульс и реклама»: просмотры, живые статусы OLX/DOM.RIA/ЛУН и переход к 3 подходящим заявкам.',
        '4 группы характеристик переведены в компактные табы внутри одной карточки.'
      ]
    },
    p4: {
      id: 'p4',
      num: '04',
      shortName: 'Dark Cockpit',
      title: 'Dark Architectural Cockpit',
      subtitle: 'Midnight Navy + Champagne Bronze',
      changes: [
        'Кардинальный отход от шаблона «бело-голубой таблицы 2012 года» на палитру Yotei DESIGN.md (#070D18 + #D4AF7A).',
        'Вертикальный левый навигационный рельс освобождает верх экрана под драматичный Hero-сплит 60/40.',
        'Тёмная интерактивная карта, контрастная типографика tabular-nums и золотистые акценты автономности.',
        'Все 6 вкладок (Лента, Связи, Презентация, Реклама, Доступ) полностью адаптированы под тёмную тему.'
      ]
    },
    p5: {
      id: 'p5',
      num: '05',
      shortName: 'Swiss Dossier',
      title: 'Editorial Swiss Dossier + Client Mode',
      subtitle: 'Чистое досье с режимом показа клиенту',
      changes: [
        'Главная киллер-фича: тумблер «Режим клиента» в 1 клик скрывает телефон владельца, прозвон и внутренние заметки.',
        'Вместо половины экрана из серых карточек — одна компактная горизонтальная панель риелтора.',
        'Журнальная 50/50 шапка объекта и чистый табличный лист характеристик с hairline-разделителями.',
        'Один строгий акцент Deep Forest Teal (#0F766E) и максимум воздуха для работы с ноутбука или планшета.'
      ]
    }
  };

  window.CRM_PROTO_DATA = {
    objectId: 'demo-904',
    objectNumber: '#904',
    shareUrl: 'https://arch1cat.github.io/test123/#demo-904',
    videoDuration: '2:14',
    stages: STAGES,
    photos: PHOTOS,
    agents: AGENTS,
    owners: OWNERS,
    dealModes: DEAL_MODES,
    location: LOCATION,
    getSpecGroups: getSpecGroups,
    amenities: AMENITIES,
    documents: DOCUMENTS,
    audit: AUDIT,
    views: VIEWS,
    protoMeta: PROTO_META
  };

  function pad(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function nowLabel() {
    var d = new Date();
    return 'Сегодня, ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }

  var state = {
    proto: 'p1',
    dealMode: 'rent',
    stageId: 'WORK_RENT',
    activeTab: 'detail',
    specTab: 'space',
    activePhotoIdx: 0,
    lightboxOpen: false,
    isFavorite: false,
    showCoOwners: false,
    clientSafe: false,
    rightDockOpen: true,
    stageMenuOpen: false,
    actionsMenuOpen: false,
    transferOpen: false,
    infoModalOpen: false,
    selectedPoiId: 't1',
    agentId: 'ag1',
    isArchived: false,
    call: {
      lastOutcome: 'REACHED',
      lastCalledAt: 'Сегодня, 10:15',
      lastCalledBy: 'Дмитрий Соколов',
      lastReachedAt: 'Сегодня, 10:15',
      consecutiveMissed: 0
    },
    feedFilter: 'ALL',
    feed: INITIAL_FEED.map(function (item) { return Object.assign({}, item); }),
    commentDraft: '',
    commentType: 'COMMENT',
    leads: INITIAL_LEADS.map(function (item) { return Object.assign({}, item); }),
    deals: INITIAL_DEALS.map(function (item) { return Object.assign({}, item); }),
    proposals: INITIAL_PROPOSALS.map(function (item) { return Object.assign({}, item); }),
    tasks: INITIAL_TASKS.map(function (item) { return Object.assign({}, item); }),
    ads: INITIAL_ADS.map(function (item) { return Object.assign({}, item); }),
    pres: {
      showContacts: 'AGENT',
      showAddress: 'YES',
      watermarks: 'YES',
      title: DEAL_MODES.rent.title,
      description: DEAL_MODES.rent.description.slice(0, 260) + '…'
    },
    access: {
      portalVisible: true,
      colleaguesEdit: false,
      watermarkOnExport: true,
      hideFlatNumber: true
    },
    toast: null
  };

  var listeners = [];
  var toastTimer = null;

  function emit() {
    for (var i = 0; i < listeners.length; i++) {
      try {
        listeners[i](state);
      } catch (err) {
        console.error('CRM_PROTO_STORE listener error:', err);
      }
    }
  }

  function showToast(message, tone) {
    state.toast = { message: message, tone: tone || 'info', id: Date.now() };
    if (toastTimer) clearTimeout(toastTimer);
    emit();
    toastTimer = setTimeout(function () {
      state.toast = null;
      emit();
    }, 2800);
  }

  function closeMenus() {
    state.stageMenuOpen = false;
    state.actionsMenuOpen = false;
    state.transferOpen = false;
  }

  var store = {
    getState: function () { return state; },
    getData: function () { return window.CRM_PROTO_DATA; },
    getDeal: function () { return DEAL_MODES[state.dealMode] || DEAL_MODES.rent; },
    getStage: function (id) {
      var target = id || state.stageId;
      for (var i = 0; i < STAGES.length; i++) {
        if (STAGES[i].id === target) return STAGES[i];
      }
      return STAGES[3];
    },
    getStageIndex: function (id) {
      var target = id || state.stageId;
      for (var i = 0; i < STAGES.length; i++) {
        if (STAGES[i].id === target) return i;
      }
      return 3;
    },
    getAgent: function () {
      for (var i = 0; i < AGENTS.length; i++) {
        if (AGENTS[i].id === state.agentId) return AGENTS[i];
      }
      return AGENTS[0];
    },
    subscribe: function (fn) {
      listeners.push(fn);
      return function () {
        listeners = listeners.filter(function (l) { return l !== fn; });
      };
    },
    setProto: function (protoId) {
      if (!PROTO_META[protoId]) return;
      state.proto = protoId;
      closeMenus();
      state.infoModalOpen = false;
      if (protoId === 'p2' && state.activeTab === 'feed') {
        state.activeTab = 'detail';
      }
      if (typeof window !== 'undefined' && window.location) {
        try {
          window.history.replaceState(null, '', '#' + protoId);
        } catch (e) {}
      }
      emit();
      if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'instant' });
    },
    setDealMode: function (mode) {
      if (!DEAL_MODES[mode] || state.dealMode === mode) return;
      state.dealMode = mode;
      state.stageId = DEAL_MODES[mode].defaultStage;
      state.pres.title = DEAL_MODES[mode].title;
      state.pres.description = DEAL_MODES[mode].description.slice(0, 260) + '…';
      showToast('Режим сделки: ' + DEAL_MODES[mode].label, 'info');
    },
    setStage: function (stageId) {
      var prev = this.getStage(state.stageId);
      var next = this.getStage(stageId);
      state.stageMenuOpen = false;
      if (prev.id === next.id) { emit(); return; }
      state.stageId = next.id;
      state.isArchived = false;
      state.feed.unshift({
        id: 'ev_' + Date.now(),
        type: 'CHANGE',
        tone: 'indigo',
        title: 'Смена этапа воронки',
        desc: 'Этап изменён: «' + prev.label + '» → «' + next.label + '».',
        author: this.getAgent().name,
        time: nowLabel()
      });
      showToast('Этап изменён: ' + next.label, 'success');
    },
    setTab: function (tabId) {
      state.activeTab = tabId;
      closeMenus();
      emit();
    },
    setSpecTab: function (specTabId) {
      state.specTab = specTabId;
      emit();
    },
    setPhoto: function (idx) {
      var len = PHOTOS.length;
      state.activePhotoIdx = ((idx % len) + len) % len;
      emit();
    },
    openLightbox: function (idx) {
      if (typeof idx === 'number') {
        state.activePhotoIdx = ((idx % PHOTOS.length) + PHOTOS.length) % PHOTOS.length;
      }
      state.lightboxOpen = true;
      emit();
    },
    closeLightbox: function () {
      state.lightboxOpen = false;
      emit();
    },
    toggleFavorite: function () {
      state.isFavorite = !state.isFavorite;
      showToast(state.isFavorite ? 'Добавлено в избранное' : 'Убрано из избранного', 'info');
    },
    toggleCoOwners: function () {
      state.showCoOwners = !state.showCoOwners;
      emit();
    },
    toggleClientSafe: function () {
      state.clientSafe = !state.clientSafe;
      closeMenus();
      showToast(
        state.clientSafe
          ? 'Режим клиента включён — контакты владельца скрыты'
          : 'Режим риелтора возвращён',
        state.clientSafe ? 'success' : 'info'
      );
    },
    toggleRightDock: function () {
      state.rightDockOpen = !state.rightDockOpen;
      emit();
    },
    toggleMenu: function (menuKey) {
      var cur = !!state[menuKey];
      closeMenus();
      state[menuKey] = !cur;
      emit();
    },
    closeMenus: function () {
      if (state.stageMenuOpen || state.actionsMenuOpen || state.transferOpen) {
        closeMenus();
        emit();
      }
    },
    toggleInfoModal: function (force) {
      state.infoModalOpen = typeof force === 'boolean' ? force : !state.infoModalOpen;
      emit();
    },
    selectPoi: function (poiId) {
      state.selectedPoiId = poiId;
      emit();
    },
    recordCall: function (outcome) {
      var agent = this.getAgent();
      var stamp = nowLabel();
      state.call.lastOutcome = outcome;
      state.call.lastCalledAt = stamp;
      state.call.lastCalledBy = agent.name;
      if (outcome === 'REACHED') {
        state.call.consecutiveMissed = 0;
        state.call.lastReachedAt = stamp;
        state.feed.unshift({
          id: 'ev_' + Date.now(),
          type: 'CALL',
          tone: 'emerald',
          title: 'Прозвон: дозвонились до владельца',
          desc: 'Статус актуальности подтверждён в 1 клик.',
          author: agent.name,
          time: stamp
        });
        showToast('Звонок зафиксирован: дозвонились', 'success');
      } else {
        state.call.consecutiveMissed = Math.min(5, state.call.consecutiveMissed + 1);
        var count = state.call.consecutiveMissed;
        state.feed.unshift({
          id: 'ev_' + Date.now(),
          type: 'CALL',
          tone: count >= 3 ? 'rose' : 'amber',
          title: 'Прозвон: недозвон (' + count + '/5)',
          desc: count >= 3
            ? 'Достигнут порог предупреждения. Рекомендуется перенос в архив или повторный звонок завтра.'
            : 'Абонент не отвечает. Повторить попытку позже.',
          author: agent.name,
          time: stamp
        });
        showToast(
          count >= 3
            ? 'Недозвон ' + count + '/5 — проверьте предупреждение'
            : 'Зафиксирован недозвон (' + count + '/5)',
          count >= 3 ? 'danger' : 'warning'
        );
      }
    },
    archiveObject: function () {
      state.isArchived = true;
      state.actionsMenuOpen = false;
      state.feed.unshift({
        id: 'ev_' + Date.now(),
        type: 'CHANGE',
        tone: 'rose',
        title: 'Объект перенесён в архив (демо)',
        desc: 'Причина: серия недозвонов или закрытие по решению агента.',
        author: this.getAgent().name,
        time: nowLabel()
      });
      showToast('Объект перенесён в архив (демо)', 'warning');
    },
    restoreObject: function () {
      state.isArchived = false;
      state.call.consecutiveMissed = 0;
      state.feed.unshift({
        id: 'ev_' + Date.now(),
        type: 'CHANGE',
        tone: 'emerald',
        title: 'Объект восстановлен из архива (демо)',
        desc: 'Счётчик недозвонов сброшен до 0.',
        author: this.getAgent().name,
        time: nowLabel()
      });
      showToast('Объект восстановлен из архива', 'success');
    },
    transferAgent: function (agentId) {
      if (state.agentId === agentId) { state.transferOpen = false; emit(); return; }
      state.agentId = agentId;
      state.transferOpen = false;
      var ag = this.getAgent();
      state.feed.unshift({
        id: 'ev_' + Date.now(),
        type: 'CHANGE',
        tone: 'indigo',
        title: 'Передача объекта агенту',
        desc: 'Новый ответственный: ' + ag.name + ' (' + ag.shortRole + ').',
        author: 'Администратор (демо)',
        time: nowLabel()
      });
      showToast('Объект передан: ' + ag.name, 'success');
    },
    setFeedFilter: function (filterId) {
      state.feedFilter = filterId;
      emit();
    },
    addComment: function (text, type) {
      var trimmed = String(text || '').trim();
      if (!trimmed) {
        showToast('Введите текст заметки', 'warning');
        return false;
      }
      var kind = type || state.commentType || 'COMMENT';
      state.feed.unshift({
        id: 'ev_' + Date.now(),
        type: kind,
        tone: kind === 'CALL' ? 'emerald' : 'blue',
        title: kind === 'CALL' ? 'Итог звонка' : 'Заметка агента',
        desc: trimmed,
        author: this.getAgent().name,
        time: nowLabel()
      });
      state.commentDraft = '';
      showToast('Запись добавлена в ленту', 'success');
      return true;
    },
    markInquiryReplied: function (eventId) {
      for (var i = 0; i < state.feed.length; i++) {
        if (state.feed[i].id === eventId) {
          state.feed[i].replied = true;
          break;
        }
      }
      showToast('Ответ клиенту отправлен (демо)', 'success');
    },
    toggleTask: function (taskId) {
      for (var i = 0; i < state.tasks.length; i++) {
        if (state.tasks[i].id === taskId) {
          state.tasks[i].done = !state.tasks[i].done;
          showToast(state.tasks[i].done ? 'Задача выполнена' : 'Задача возвращена в работу', 'info');
          return;
        }
      }
    },
    toggleAd: function (adId) {
      for (var i = 0; i < state.ads.length; i++) {
        if (state.ads[i].id === adId) {
          state.ads[i].enabled = !state.ads[i].enabled;
          showToast(
            state.ads[i].name + ': ' + (state.ads[i].enabled ? 'включено' : 'выключено'),
            state.ads[i].enabled ? 'success' : 'info'
          );
          return;
        }
      }
    },
    updatePresField: function (field, value) {
      state.pres[field] = value;
    },
    toggleAccess: function (field) {
      state.access[field] = !state.access[field];
      showToast('Настройка доступа обновлена (демо)', 'info');
    },
    copyText: function (text, successMsg) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          showToast(successMsg || 'Скопировано в буфер обмена', 'success');
        }).catch(function () {
          showToast(successMsg || 'Скопировано (демо)', 'success');
        });
      } else {
        showToast(successMsg || 'Скопировано (демо)', 'success');
      }
    },
    showToast: showToast
  };

  window.CRM_PROTO_STORE = store;
})();
