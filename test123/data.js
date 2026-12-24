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
    { id: 'ph1', url: './assets/photo-1.jpg', caption: 'Гостиная-студия с панорамными окнами', group: 'interior' },
    { id: 'ph2', url: './assets/photo-2.jpg', caption: 'Кухня-столовая с островом и встроенной техникой', group: 'interior' },
    { id: 'ph3', url: './assets/photo-3.jpg', caption: 'Спальня с выходом в гардеробную', group: 'interior' },
    { id: 'ph4', url: './assets/photo-4.jpg', caption: 'Санузел с душевой зоной walk-in', group: 'interior' },
    { id: 'ph5', url: './assets/photo-5.jpg', caption: 'Обеденная зона у окон с видом на зелёный двор', group: 'interior' },
    { id: 'ph6', url: './assets/photo-6.jpg', caption: 'Фасад ЖК «Парковый Квартал» и двор', group: 'facade' }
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
      priceM2Num: 383,
      districtAvgM2Label: '410 UAH/м²',
      currency: 'UAH',
      pricePerM2: '383 UAH/м²',
      priceChange: {
        dir: 'down',
        label: '-1 500 UAH (-6%)',
        from: '26 000 UAH',
        to: '24 500 UAH',
        pct: '-6%'
      },
      conversions: [
        { code: 'USD', value: '$589' },
        { code: 'EUR', value: '€542' }
      ],
      commission: '50% по аренде (единоразово)',
      statePrograms: '—',
      utilities: 'По счётчикам + охрана 850 UAH',
      description:
        'Светлая 2-комнатная квартира в современном доме бизнес-класса ЖК «Парковый Квартал» (демо-объект с вымышленными данными). Выполнена функциональная планировка: просторная кухня-гостиная с островом, отдельная спальня с гардеробной, совмещённый санузел с душевой walk-in и обеденная зона у панорамных окон. Дом оборудован резервным генератором на лифты, воду и отопление; в подземном паркинге предусмотрено сертифицированное укрытие. Полный комплект встроенной техники, скоростной оптоволоконный интернет, возможна аренда с воспитанными питомцами.'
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
      priceM2Num: 1438,
      districtAvgM2Label: '$1 540/м²',
      currency: 'USD',
      pricePerM2: '$1 438/м²',
      priceChange: {
        dir: 'down',
        label: '-$3 000 (-3%)',
        from: '$95 000',
        to: '$92 000',
        pct: '-3%'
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

  var MARKET_BENCHMARK = {
    districtAvgRentM2: 410,
    districtAvgSaleM2: 1540,
    deltaPct: -6.6,
    daysOnMarket: 11,
    stageDays: 5,
    readinessPct: 94,
    lastSync: '14 мин назад'
  };

  var COMPLEX_PEERS = [
    {
      id: '#871',
      title: '1-комн · 46 м² · 6/18 эт',
      priceRent: '19 500 UAH',
      priceSale: '$71 000',
      m2Rent: '424 UAH/м²',
      m2Sale: '$1 543/м²',
      deltaRent: '+10.7% к #904',
      deltaSale: '+7.3% к #904',
      status: 'В работе',
      photo: './assets/photo-2.jpg'
    },
    {
      id: '#912',
      title: '2-комн · 68 м² · 12/18 эт',
      priceRent: '27 000 UAH',
      priceSale: '$98 500',
      m2Rent: '397 UAH/м²',
      m2Sale: '$1 449/м²',
      deltaRent: '+3.7% к #904',
      deltaSale: '+0.8% к #904',
      status: 'Эксклюзив',
      photo: './assets/photo-3.jpg'
    },
    {
      id: '#930',
      title: '3-комн · 89 м² · 15/18 эт',
      priceRent: '34 000 UAH',
      priceSale: '$126 000',
      m2Rent: '382 UAH/м²',
      m2Sale: '$1 416/м²',
      deltaRent: '-0.3% к #904',
      deltaSale: '-1.5% к #904',
      status: 'На прозвоне',
      photo: './assets/photo-5.jpg'
    }
  ];

  var QUICK_NOTE_TEMPLATES = [
    'Ключи у консьержа во 2-м подъезде',
    'Владелец готов к аргументированному торгу',
    'Показ подтверждён, предупредить за 2 часа',
    'Нужен повторный прозвон по цене'
  ];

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
      dayGroup: 'Сегодня',
      type: 'CALL',
      tone: 'emerald',
      title: 'Прозвон: дозвонились до владельца',
      desc: 'Подтвердил актуальность цены и готовность к показам по будням после 17:00.',
      author: 'Дмитрий Соколов',
      time: '10:15'
    },
    {
      id: 'ev2',
      dayGroup: 'Сегодня',
      type: 'PORTAL',
      tone: 'blue',
      title: 'Запрос с портала OLX · Мария Л.',
      desc: 'Добрый день! Можно посмотреть квартиру в пятницу вечером? Ищем на длительный срок, без детей, один кот.',
      author: 'OLX · Входящее сообщение',
      time: '09:42',
      canReply: true,
      replied: false,
      replyText: ''
    },
    {
      id: 'ev3',
      dayGroup: 'Ранее',
      type: 'CHANGE',
      tone: 'amber',
      title: 'Снижение цены по согласованию',
      desc: 'Владелец согласился скорректировать цену для ускорения сдачи.',
      priceDiff: { from: '26 000 UAH', to: '24 500 UAH', pct: '-6%' },
      author: 'Дмитрий Соколов',
      time: '21.12, 16:08'
    },
    {
      id: 'ev4',
      dayGroup: 'Ранее',
      type: 'CHANGE',
      tone: 'indigo',
      title: 'Смена этапа воронки',
      desc: 'Автоматическая запись после подтверждённого прозвона.',
      stageDiff: { from: 'На прозвоне', to: 'В работе аренда' },
      author: 'Елена Мороз',
      time: '19.12, 12:30'
    },
    {
      id: 'ev5',
      dayGroup: 'Ранее',
      type: 'COMMENT',
      tone: 'slate',
      title: 'Заметка агента',
      desc: 'Ключи временно у консьержа во 2-м подъезде на случай срочного показа. Уточнять за 2 часа.',
      author: 'Дмитрий Соколов',
      time: '17.12, 14:11'
    },
    {
      id: 'ev6',
      dayGroup: 'Ранее',
      type: 'SHOWING',
      tone: 'violet',
      title: 'Выполнена фотосъёмка интерьера',
      desc: 'Загружены 6 интерьерных фотографий в карточку и включён водяной знак для презентаций.',
      photoIndices: [0, 1, 2],
      author: 'Елена Мороз',
      time: '14.12, 15:40'
    }
  ];

  var INITIAL_LEADS = [
    {
      id: 'ld1',
      name: 'Ирина Мельник',
      initials: 'ИМ',
      match: 96,
      budget: 'до 26 000 UAH',
      budgetSale: 'до $96 000',
      phone: '+38 (063) 000-21-01',
      note: '2 комн, Печерск, важен генератор',
      matchTags: ['Бюджет', 'Печерск', 'Генератор', '2 комн'],
      status: 'Показ назначен',
      statusTone: 'emerald',
      sentPres: true,
      showingScheduled: true
    },
    {
      id: 'ld2',
      name: 'Виктор Громов',
      initials: 'ВГ',
      match: 89,
      budget: 'до 25 000 UAH',
      budgetSale: 'до $93 000',
      phone: '+38 (050) 000-42-02',
      note: 'Ищет рядом с м. Дворец Спорта',
      matchTags: ['Бюджет', 'Метро рядом', '2 комн'],
      status: 'Презентация отправлена',
      statusTone: 'blue',
      sentPres: true,
      showingScheduled: false
    },
    {
      id: 'ld3',
      name: 'Олег Павленко',
      initials: 'ОП',
      match: 82,
      budget: 'до 24 000 UAH',
      budgetSale: 'до $89 000',
      phone: '+38 (098) 000-63-03',
      note: 'Нужен подземный паркинг и тихий двор',
      matchTags: ['Паркинг', 'Печерск'],
      status: 'Новый подбор',
      statusTone: 'slate',
      sentPres: false,
      showingScheduled: false
    }
  ];

  var INITIAL_DEALS = [
    {
      id: 'D-418',
      title: 'Аренда · Ирина Мельник',
      titleSale: 'Продажа · Ирина Мельник',
      pipelineSteps: ['Подбор', 'Показ', 'Торг', 'Задаток', 'Сделка'],
      stepIndex: 1,
      nextStep: 'Показ завтра в 14:00',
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
      status: 'Думает',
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
      views: 134,
      ctr: '4.8%'
    },
    {
      id: 'domria',
      name: 'DOM.RIA',
      desc: 'Публикация с верификацией площади и геометкой на карте.',
      enabled: true,
      feedPath: '/api/feeds/demo-domria.xml',
      views: 80,
      ctr: '5.2%'
    },
    {
      id: 'lun',
      name: 'ЛУН / Rieltor.ua',
      desc: 'Синхронизация каталога жилых комплексов и актуальной цены.',
      enabled: false,
      feedPath: '/api/feeds/demo-rieltor.xml',
      views: 0,
      ctr: '—'
    },
    {
      id: 'telegram',
      name: 'Telegram канал АН',
      desc: 'Публикация карточки с фото-альбомом и кнопкой записи на просмотр.',
      enabled: true,
      feedPath: '',
      views: 54,
      ctr: '7.1%'
    }
  ];

  var VIEWS = {
    views30d: 412,
    totalViews: 1284,
    sparkline: [28, 35, 31, 46, 52, 48, 63, 59, 71, 68, 82, 78],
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
      id: 'p1', num: '01', group: 'dark', themeTag: 'Тёмный', shortName: 'Midnight Gold',
      title: 'Midnight Gold (эталон #p4)',
      subtitle: 'Navy #070D18 + Champagne Bronze',
      accentHex: '#d4af7a',
      changes: [
        'Твой любимый #p4 в доведённом до идеала виде: тёмный сайдбар с превью объекта, живым этапом и счётчиками.',
        'Hero 60/40 с кино-галереей, рыночным индексом цены (-6.6% выгоднее рынка), автономностью и прозвоном.',
        'Ниже — сбалансированная 8/4 сетка с тёмной картой, характеристиками, контактами и документами.',
        'Полная тёмная тема для обновлённых Связей (золотые match rings) и чат-ленты.'
      ]
    },
    p2: {
      id: 'p2', num: '02', group: 'light', themeTag: 'Гибрид', shortName: 'Hybrid Pro',
      title: 'Hybrid Pro (Dark Rail + Light Canvas)',
      subtitle: 'Тёмный Navy сайдбар + светлая рабочая зона',
      accentHex: '#043f88',
      changes: [
        'Контрастный премиальный гибрид: левое меню как в тёмном приложении, а контент максимально светлый и читаемый.',
        'В сайдбаре: обложка, этап, вертикальное меню, быстрая кнопка звонка владельцу, ⌘K и «Редактировать».',
        'Вместо обычной галереи — архитектурная фото-мозаика 1+3 рядом с белой карточкой цены и прозвона.',
        'Идеальный компромисс для тех, кто любит боковое меню #p4, но работает днём на светлых экранах.'
      ]
    },
    p3: {
      id: 'p3', num: '03', group: 'light', themeTag: 'Светлый', shortName: 'Pure Light',
      title: 'Pure Light App (iPadOS / macOS)',
      subtitle: 'Парящий белый сайдбар + Royal Blue',
      accentHex: '#043f88',
      changes: [
        'Светлая интерпретация нативного приложения: отделённый floating-сайдбар со скруглениями 20px и мягкой тенью.',
        'Внутри меню сразу встроен быстрый звонок владельцу и понятные pill-кнопки разделов со счётчиками.',
        'Под Hero-блоком — чистый 3-колоночный ряд «Владелец | Агент | Горячий лид 96%».',
        'Никакого перегруза: спокойная, дорогая дневная палитра Yotei.'
      ]
    },
    p4: {
      id: 'p4', num: '04', group: 'dark', themeTag: 'Тёмный', shortName: 'Carbon Emerald',
      title: 'Carbon Emerald (Graphite + Jade)',
      subtitle: 'Графитовый #090C10 + изумрудный #10B981',
      accentHex: '#10b981',
      changes: [
        'Финтех-тёмная палитра без синего и золота: глубокий графит + сочный изумрудный акцент.',
        'В левом меню отображается живой статус прозвона и кнопка быстрого перехода к активной сделке #D-418.',
        'Активная секция выделена чёткой изумрудной вертикальной полосой.',
        'Топ-2 подходящие заявки (96% и 89%) выведены прямо на главный экран «Обзор».'
      ]
    },
    p5: {
      id: 'p5', num: '05', group: 'dark', themeTag: 'Тёмный', shortName: 'Dual-Rail',
      title: 'Dual-Rail Studio (2-уровневое меню)',
      subtitle: 'Узкий Icon Dock + меню разделов (Cobalt)',
      accentHex: '#3b82f6',
      changes: [
        'Двухуровневая про-оболочка как в Discord/Slack/VS Code: узкий 54px рельс быстрых иконок + 216px меню разделов.',
        'В сайдбаре встроен 10-сегментный мини-индикатор воронки этапов.',
        'Под широкой галереей 16:9 — горизонтальная лента ключевых метрик (2к · 64м² · 9/18 · 2.85м · -6.6%).',
        'Максимальное ощущение взрослого SaaS-инструмента.'
      ]
    },
    p6: {
      id: 'p6', num: '06', group: 'light', themeTag: 'Светлый', shortName: 'Arctic Glass',
      title: 'Arctic Glass (Frosted Sidebar + Client Mode)',
      subtitle: 'Матовое стекло + сапфир #1E40AF',
      accentHex: '#1e40af',
      changes: [
        'Серебристо-ледяной фон и парящий полупрозрачный сайдбар (frosted glass) с мягкими бликами.',
        'Прямо в боковом меню встроен рабочий тумблер «Режим клиента» (скрывает телефон владельца и внутренние вкладки).',
        'Все кнопки и карточки собраны в единую воздушную «стеклянную» систему.',
        'Отлично подходит для показа квартиры клиентам на iPad или ноутбуке.'
      ]
    },
    p7: {
      id: 'p7', num: '07', group: 'dark', themeTag: 'Тёмный', shortName: 'Warm Studio',
      title: 'Warm Studio Dark (Charcoal + Terracotta)',
      subtitle: 'Тёплый графит #111010 + терракота #EA580C',
      accentHex: '#ea580c',
      changes: [
        'Бутиковая тёмная эстетика: тёплый угольный фон с архитектурным терракотовым акцентом.',
        'В сайдбаре — крупный номер #904, мини-обложка и кликабельные точки прогресса воронки.',
        'Справа от главного фото на первом экране сразу закреплена интерактивная карта района.',
        'Нижняя полоса чисто разделена на Владелец / Прозвон / Агент.'
      ]
    },
    p8: {
      id: 'p8', num: '08', group: 'light', themeTag: 'Светлый', shortName: 'Forest Teal',
      title: 'Forest Teal App (Botanical + Teal)',
      subtitle: 'Светлый #F1F5F4 + глубокий Teal #0F766E',
      accentHex: '#0f766e',
      changes: [
        'Спокойная, доверительная палитра для премиального агентства без лишней агрессии.',
        'В левое меню встроена карточка «Ближайший показ: завтра, 14:00 · Ирина» и тумблер «Режим клиента».',
        'Сбалансированный ряд «Владелец | Агент | Сделка #D-418» сразу под фото-сценой.',
        'Очень комфортно для длительной ежедневной работы риелторов.'
      ]
    },
    p9: {
      id: 'p9', num: '09', group: 'dark', themeTag: 'Тёмный', shortName: 'Triple-Pane',
      title: 'Dark Triple-Pane (Меню + Центр + Лента)',
      subtitle: 'Midnight + Cyan #06B6D4 + живой правый док',
      accentHex: '#06b6d4',
      changes: [
        'Эволюция #p4 для супер-скорости: слева знакомое вертикальное меню, в центре карточка, справа ВСЕГДА живая Лента / Задачи / Лиды.',
        'Не нужно переключаться с «Обзора», чтобы зафиксировать звонок, ответить в OLX или отметить задачу.',
        'Правую панель можно свернуть одной кнопкой в шапке.',
        'Холодный архитектурный акцент Cyan + тёмная контрастная сетка.'
      ]
    },
    p10: {
      id: 'p10', num: '10', group: 'light', themeTag: 'Светлый', shortName: 'Super-App',
      title: 'Native Super-App (iOS / Android feel)',
      subtitle: 'Story-колода + нижний таб-бар на телефоне',
      accentHex: '#059669',
      changes: [
        'Максимально близко к мобильному приложению: крупные тактильные скругления 20px, мягкий фон и сочные кнопки.',
        'На десктопе — парящий сайдбар со Story-обложкой и встроенным мини-прозвоном.',
        'На мобильных (<1024px) автоматически появляется нативный нижний таб-бар «Обзор | Связи | Лента | PDF | Реклама».',
        'Главное фото работает как Instagram Stories с прогресс-полосами сверху.'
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
    marketBenchmark: MARKET_BENCHMARK,
    complexPeers: COMPLEX_PEERS,
    quickNoteTemplates: QUICK_NOTE_TEMPLATES,
    location: LOCATION,
    getSpecGroups: getSpecGroups,
    amenities: AMENITIES,
    documents: DOCUMENTS,
    audit: AUDIT,
    views: VIEWS,
    protoMeta: PROTO_META
  };

  function pad(n) { return n < 10 ? '0' + n : String(n); }
  function nowTime() {
    var d = new Date();
    return pad(d.getHours()) + ':' + pad(d.getMinutes());
  }
  function nowLabel() { return 'Сегодня, ' + nowTime(); }

  var state = {
    proto: 'p1',
    dealMode: 'rent',
    stageId: 'WORK_RENT',
    activeTab: 'detail',
    specTab: 'space',
    relationsFilter: 'ALL',
    photoFilter: 'all',
    p2DockTab: 'feed',
    p6RightMode: 'map',
    p7LeftTab: 'relations',
    p9Tab: 'terminal',
    p9DockTab: 'feed',
    p10Tab: 'actions',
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
    allProtosOpen: false,
    cmdPaletteOpen: false,
    cmdQuery: '',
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
    replyDrafts: {},
    taskDraft: '',
    leads: INITIAL_LEADS.map(function (item) { return Object.assign({}, item, { matchTags: item.matchTags.slice() }); }),
    deals: INITIAL_DEALS.map(function (item) { return Object.assign({}, item, { pipelineSteps: item.pipelineSteps.slice() }); }),
    proposals: INITIAL_PROPOSALS.map(function (item) { return Object.assign({}, item); }),
    tasks: INITIAL_TASKS.map(function (item) { return Object.assign({}, item); }),
    ads: INITIAL_ADS.map(function (item) { return Object.assign({}, item); }),
    pres: {
      showContacts: 'AGENT',
      showAddress: 'YES',
      watermarks: 'YES',
      theme: 'light',
      photoIds: ['ph1', 'ph2', 'ph3'],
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
      try { listeners[i](state); } catch (err) { console.error('CRM_PROTO_STORE error:', err); }
    }
  }

  function showToast(message, tone) {
    state.toast = { message: message, tone: tone || 'info', id: Date.now() };
    if (toastTimer) clearTimeout(toastTimer);
    emit();
    toastTimer = setTimeout(function () {
      state.toast = null;
      emit();
    }, 2700);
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
      return function () { listeners = listeners.filter(function (l) { return l !== fn; }); };
    },
    setProto: function (protoId) {
      if (!PROTO_META[protoId]) return;
      state.proto = protoId;
      closeMenus();
      state.infoModalOpen = false;
      state.allProtosOpen = false;
      state.cmdPaletteOpen = false;
      if (protoId === 'p2' && state.activeTab === 'feed') state.activeTab = 'detail';
      if (typeof window !== 'undefined' && window.location) {
        try { window.history.replaceState(null, '', '#' + protoId); } catch (e) {}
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
        dayGroup: 'Сегодня',
        type: 'CHANGE',
        tone: 'indigo',
        title: 'Смена этапа воронки',
        desc: 'Этап обновлён вручную из карточки объекта.',
        stageDiff: { from: prev.label, to: next.label },
        author: this.getAgent().name,
        time: nowTime()
      });
      showToast('Этап изменён: ' + next.label, 'success');
    },
    setTab: function (tabId) {
      state.activeTab = tabId;
      if (state.proto === 'p7') state.p7LeftTab = tabId === 'feed' ? 'relations' : tabId;
      if (state.proto === 'p9') state.p9Tab = tabId === 'detail' ? 'terminal' : tabId;
      if (state.proto === 'p10') state.p10Tab = tabId === 'detail' ? 'actions' : tabId;
      closeMenus();
      emit();
    },
    setSpecTab: function (id) { state.specTab = id; emit(); },
    setRelationsFilter: function (id) { state.relationsFilter = id; emit(); },
    setPhotoFilter: function (id) { state.photoFilter = id; emit(); },
    setP2DockTab: function (id) { state.p2DockTab = id; emit(); },
    setP6RightMode: function (id) { state.p6RightMode = id; emit(); },
    setP7LeftTab: function (id) { state.p7LeftTab = id; emit(); },
    setP9Tab: function (id) { state.p9Tab = id; emit(); },
    setP9DockTab: function (id) { state.p9DockTab = id; emit(); },
    setP10Tab: function (id) { state.p10Tab = id; emit(); },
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
    closeLightbox: function () { state.lightboxOpen = false; emit(); },
    toggleFavorite: function () {
      state.isFavorite = !state.isFavorite;
      showToast(state.isFavorite ? 'Добавлено в избранное' : 'Убрано из избранного', 'info');
    },
    toggleCoOwners: function () { state.showCoOwners = !state.showCoOwners; emit(); },
    toggleClientSafe: function () {
      state.clientSafe = !state.clientSafe;
      closeMenus();
      showToast(
        state.clientSafe ? 'Режим клиента включён — приватные данные скрыты' : 'Режим риелтора возвращён',
        state.clientSafe ? 'success' : 'info'
      );
    },
    toggleRightDock: function () { state.rightDockOpen = !state.rightDockOpen; emit(); },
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
      if (state.infoModalOpen) { state.allProtosOpen = false; state.cmdPaletteOpen = false; }
      emit();
    },
    toggleAllProtos: function (force) {
      state.allProtosOpen = typeof force === 'boolean' ? force : !state.allProtosOpen;
      if (state.allProtosOpen) { state.infoModalOpen = false; state.cmdPaletteOpen = false; }
      emit();
    },
    toggleCmdPalette: function (force) {
      state.cmdPaletteOpen = typeof force === 'boolean' ? force : !state.cmdPaletteOpen;
      if (state.cmdPaletteOpen) {
        state.infoModalOpen = false;
        state.allProtosOpen = false;
        state.cmdQuery = '';
      }
      emit();
    },
    selectPoi: function (poiId) { state.selectedPoiId = poiId; emit(); },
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
          dayGroup: 'Сегодня',
          type: 'CALL',
          tone: 'emerald',
          title: 'Прозвон: дозвонились до владельца',
          desc: 'Статус актуальности подтверждён в 1 клик.',
          author: agent.name,
          time: nowTime()
        });
        showToast('Звонок зафиксирован: дозвонились', 'success');
      } else {
        state.call.consecutiveMissed = Math.min(5, state.call.consecutiveMissed + 1);
        var count = state.call.consecutiveMissed;
        state.feed.unshift({
          id: 'ev_' + Date.now(),
          dayGroup: 'Сегодня',
          type: 'CALL',
          tone: count >= 3 ? 'rose' : 'amber',
          title: 'Прозвон: недозвон (' + count + '/5)',
          desc: count >= 3
            ? 'Достигнут порог предупреждения. Рекомендуется перенос в архив или повторный звонок завтра.'
            : 'Абонент не отвечает. Повторить попытку позже.',
          author: agent.name,
          time: nowTime()
        });
        showToast(
          count >= 3 ? 'Недозвон ' + count + '/5 — проверьте предупреждение' : 'Зафиксирован недозвон (' + count + '/5)',
          count >= 3 ? 'danger' : 'warning'
        );
      }
    },
    archiveObject: function () {
      state.isArchived = true;
      state.actionsMenuOpen = false;
      state.feed.unshift({
        id: 'ev_' + Date.now(),
        dayGroup: 'Сегодня',
        type: 'CHANGE',
        tone: 'rose',
        title: 'Объект перенесён в архив (демо)',
        desc: 'Причина: серия недозвонов или закрытие по решению агента.',
        stageDiff: { from: this.getStage().label, to: 'Архив' },
        author: this.getAgent().name,
        time: nowTime()
      });
      showToast('Объект перенесён в архив (демо)', 'warning');
    },
    restoreObject: function () {
      state.isArchived = false;
      state.call.consecutiveMissed = 0;
      state.feed.unshift({
        id: 'ev_' + Date.now(),
        dayGroup: 'Сегодня',
        type: 'CHANGE',
        tone: 'emerald',
        title: 'Объект восстановлен из архива (демо)',
        desc: 'Счётчик недозвонов сброшен до 0.',
        author: this.getAgent().name,
        time: nowTime()
      });
      showToast('Объект восстановлен из архива', 'success');
    },
    transferAgent: function (agentId) {
      if (state.agentId === agentId) { state.transferOpen = false; emit(); return; }
      var prevAg = this.getAgent();
      state.agentId = agentId;
      state.transferOpen = false;
      var ag = this.getAgent();
      state.feed.unshift({
        id: 'ev_' + Date.now(),
        dayGroup: 'Сегодня',
        type: 'CHANGE',
        tone: 'indigo',
        title: 'Передача объекта агенту',
        desc: 'Ответственный обновлён.',
        stageDiff: { from: prevAg.name, to: ag.name },
        author: 'Администратор (демо)',
        time: nowTime()
      });
      showToast('Объект передан: ' + ag.name, 'success');
    },
    setFeedFilter: function (filterId) { state.feedFilter = filterId; emit(); },
    addComment: function (text, type) {
      var trimmed = String(text || '').trim();
      if (!trimmed) { showToast('Введите текст заметки', 'warning'); return false; }
      var kind = type || state.commentType || 'COMMENT';
      var titleMap = {
        CALL: 'Итог звонка',
        SHOWING: 'Отчёт о показе',
        OFFER: 'Фиксация офера',
        COMMENT: 'Заметка агента'
      };
      var toneMap = { CALL: 'emerald', SHOWING: 'violet', OFFER: 'amber', COMMENT: 'blue' };
      state.feed.unshift({
        id: 'ev_' + Date.now(),
        dayGroup: 'Сегодня',
        type: kind,
        tone: toneMap[kind] || 'blue',
        title: titleMap[kind] || 'Заметка агента',
        desc: trimmed,
        author: this.getAgent().name,
        time: nowTime()
      });
      state.commentDraft = '';
      showToast('Запись добавлена в ленту', 'success');
      return true;
    },
    replyToInquiry: function (eventId, text) {
      var msg = String(text || '').trim() || 'Добрый день! Да, в пятницу в 18:30 свободно — с питомцем можно. Подтверждаете?';
      for (var i = 0; i < state.feed.length; i++) {
        if (state.feed[i].id === eventId) {
          state.feed[i].replied = true;
          state.feed[i].replyText = msg;
          break;
        }
      }
      state.replyDrafts[eventId] = '';
      showToast('Ответ клиенту отправлен (демо)', 'success');
    },
    sendLeadPresentation: function (leadId) {
      var lead = null;
      for (var i = 0; i < state.leads.length; i++) {
        if (state.leads[i].id === leadId) { lead = state.leads[i]; break; }
      }
      if (!lead) return;
      lead.sentPres = true;
      if (lead.status === 'Новый подбор') {
        lead.status = 'Презентация отправлена';
        lead.statusTone = 'blue';
      }
      state.proposals.unshift({
        id: 'pr_' + Date.now(),
        lead: lead.name,
        channel: 'PDF · Telegram',
        status: 'Отправлено',
        tone: 'blue',
        time: 'Только что'
      });
      state.feed.unshift({
        id: 'ev_' + Date.now(),
        dayGroup: 'Сегодня',
        type: 'SHOWING',
        tone: 'blue',
        title: 'Отправлена PDF-презентация',
        desc: 'Клиент: ' + lead.name + ' (совпадение ' + lead.match + '%).',
        author: this.getAgent().name,
        time: nowTime()
      });
      showToast('Презентация отправлена: ' + lead.name, 'success');
    },
    scheduleLeadShowing: function (leadId) {
      var lead = null;
      for (var i = 0; i < state.leads.length; i++) {
        if (state.leads[i].id === leadId) { lead = state.leads[i]; break; }
      }
      if (!lead) return;
      lead.showingScheduled = true;
      lead.status = 'Показ назначен';
      lead.statusTone = 'emerald';
      state.tasks.unshift({
        id: 'tk_' + Date.now(),
        title: 'Показ с ' + lead.name,
        due: 'Послезавтра, 16:00',
        assignee: this.getAgent().name,
        priority: 'high',
        done: false
      });
      state.feed.unshift({
        id: 'ev_' + Date.now(),
        dayGroup: 'Сегодня',
        type: 'SHOWING',
        tone: 'violet',
        title: 'Назначен показ: ' + lead.name,
        desc: 'Создана задача в календаре на послезавтра в 16:00.',
        author: this.getAgent().name,
        time: nowTime()
      });
      showToast('Показ назначен: ' + lead.name, 'success');
    },
    advanceDealStage: function (dealId) {
      for (var i = 0; i < state.deals.length; i++) {
        var d = state.deals[i];
        if (d.id === dealId) {
          var prev = d.pipelineSteps[d.stepIndex];
          d.stepIndex = (d.stepIndex + 1) % d.pipelineSteps.length;
          var next = d.pipelineSteps[d.stepIndex];
          state.feed.unshift({
            id: 'ev_' + Date.now(),
            dayGroup: 'Сегодня',
            type: 'CHANGE',
            tone: 'emerald',
            title: 'Прогресс сделки #' + d.id,
            desc: 'Обновлён этап воронки по сделке.',
            stageDiff: { from: prev, to: next },
            author: this.getAgent().name,
            time: nowTime()
          });
          showToast('Сделка #' + d.id + ' → ' + next, 'success');
          return;
        }
      }
    },
    setProposalStatus: function (propId, status, tone) {
      for (var i = 0; i < state.proposals.length; i++) {
        if (state.proposals[i].id === propId) {
          state.proposals[i].status = status;
          state.proposals[i].tone = tone;
          showToast('Статус предложения: ' + status, 'info');
          return;
        }
      }
    },
    addTask: function (title, due) {
      var trimmed = String(title || '').trim();
      if (!trimmed) { showToast('Введите название задачи', 'warning'); return; }
      state.tasks.unshift({
        id: 'tk_' + Date.now(),
        title: trimmed,
        due: due || 'Завтра, 12:00',
        assignee: this.getAgent().name,
        priority: 'normal',
        done: false
      });
      state.taskDraft = '';
      state.feed.unshift({
        id: 'ev_' + Date.now(),
        dayGroup: 'Сегодня',
        type: 'COMMENT',
        tone: 'indigo',
        title: 'Создана задача по объекту',
        desc: trimmed,
        author: this.getAgent().name,
        time: nowTime()
      });
      showToast('Задача добавлена', 'success');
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
          showToast(state.ads[i].name + ': ' + (state.ads[i].enabled ? 'включено' : 'выключено'), state.ads[i].enabled ? 'success' : 'info');
          return;
        }
      }
    },
    setPresTheme: function (theme) { state.pres.theme = theme; emit(); },
    togglePresPhoto: function (photoId) {
      var arr = state.pres.photoIds;
      var idx = arr.indexOf(photoId);
      if (idx !== -1) {
        if (arr.length <= 1) { showToast('Нужно оставить хотя бы 1 фото', 'warning'); return; }
        arr.splice(idx, 1);
      } else {
        arr.push(photoId);
      }
      emit();
    },
    updatePresField: function (field, value) { state.pres[field] = value; },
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
