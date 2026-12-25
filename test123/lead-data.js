(function () {
  'use strict';

  var store = window.CRM_PROTO_STORE;
  var baseData = window.CRM_PROTO_DATA;
  if (!store || !baseData) return;

  var LEAD_STAGES = [
    { id: 'NEW', label: 'Новая', color: '#3b82f6' },
    { id: 'INFO_REQUEST', label: 'Запрос инфо', color: '#0284c7' },
    { id: 'NEEDS_DISCOVERY', label: 'Потребность', color: '#6366f1' },
    { id: 'PROPERTY_SELECTION', label: 'Подбор', color: '#8b5cf6' },
    { id: 'SHOWING', label: 'Показ', color: '#f59e0b' },
    { id: 'NEGOTIATION', label: 'Переговоры', color: '#ec4899' },
    { id: 'DEPOSIT', label: 'Задаток', color: '#14b8a6' },
    { id: 'DEAL', label: 'Сделка', color: '#10b981' }
  ];

  var LEAD_NAV_GROUPS = [
    {
      id: 'overview',
      title: '',
      items: [
        { id: 'lead_summary', label: 'Сводка', shortLabel: 'Сводка', icon: 'layout-dashboard', group: 'overview' }
      ]
    },
    {
      id: 'request',
      title: 'Запрос',
      icon: 'clipboard-list',
      items: [
        { id: 'lead_brief', label: 'Параметры и бриф', shortLabel: 'Бриф', icon: 'clipboard-list', group: 'request' },
        { id: 'lead_location', label: 'Локация поиска', shortLabel: 'Локация', icon: 'map-pin', group: 'request' },
        { id: 'lead_client', label: 'Клиент и прозвон', shortLabel: 'Клиент', icon: 'phone-call', group: 'request', private: true }
      ]
    },
    {
      id: 'work',
      title: 'Работа',
      icon: 'briefcase',
      items: [
        { id: 'lead_matches', label: 'Подборка объектов', shortLabel: 'Подборка', icon: 'building-2', group: 'work', countKey: 'matches' },
        { id: 'lead_relations', label: 'Сделки и задачи', shortLabel: 'Сделки', icon: 'handshake', group: 'work', countKey: 'relations', private: true },
        { id: 'lead_feed', label: 'Лента событий', shortLabel: 'Лента', icon: 'activity', group: 'work', countKey: 'feed', private: true }
      ]
    },
    {
      id: 'client',
      title: 'Клиенту',
      icon: 'send',
      items: [
        { id: 'lead_presentation', label: 'Подборка клиенту', shortLabel: 'Клиенту', icon: 'presentation', group: 'client' },
        { id: 'lead_access', label: 'Доступ и история', shortLabel: 'Доступ', icon: 'shield', group: 'client', private: true }
      ]
    }
  ];

  var INITIAL_MATCHED_PROPS = [
    {
      id: 'mp_904',
      code: '#904',
      title: '2-комн. 64 м² с панорамными окнами · ЖК «Парковый Квартал»',
      shortTitle: '2-комн. 64 м² · ЖК «Парковый Квартал»',
      price: '24 500 UAH',
      priceM2: '383 UAH/м²',
      floor: '9 / 18 эт.',
      area: '64 м²',
      rooms: '2 комн.',
      match: 96,
      photoIdx: 0,
      photoUrl: './assets/photo-1.jpg',
      address: 'ул. Тестовая Архитектурная, 14Б · м. Дворец Спорта (6 мин)',
      isMain: true,
      hasDeal: true,
      showingStatus: 'SCHEDULED',
      showingDate: 'Завтра, 14:00',
      offerAmount: '24 000 UAH',
      reaction: 'LIKE',
      canOpenObject: true,
      mapX: 62,
      mapY: 42,
      tags: ['Генератор', 'Укрытие', 'С котом', 'GPON']
    },
    {
      id: 'mp_912',
      code: '#912',
      title: '2-комн. 68 м² с лоджией · ЖК «Парковый Квартал»',
      shortTitle: '2-комн. 68 м² · ЖК «Парковый Квартал»',
      price: '25 800 UAH',
      priceM2: '379 UAH/м²',
      floor: '12 / 18 эт.',
      area: '68 м²',
      rooms: '2 комн.',
      match: 91,
      photoIdx: 2,
      photoUrl: './assets/photo-3.jpg',
      address: 'ул. Тестовая Архитектурная, 14А · м. Дворец Спорта (7 мин)',
      isMain: false,
      hasDeal: false,
      showingStatus: 'DONE',
      showingDate: 'Вчера, 18:30',
      offerAmount: null,
      reaction: 'THINKING',
      canOpenObject: false,
      mapX: 48,
      mapY: 56,
      tags: ['Генератор', '12/18 эт', 'Свежий ремонт']
    },
    {
      id: 'mp_871',
      code: '#871',
      title: '2-комн. 58 м² в тихом дворе · ЖК «Центральный»',
      shortTitle: '2-комн. 58 м² · ЖК «Центральный»',
      price: '23 000 UAH',
      priceM2: '396 UAH/м²',
      floor: '6 / 14 эт.',
      area: '58 м²',
      rooms: '2 комн.',
      match: 84,
      photoIdx: 1,
      photoUrl: './assets/photo-2.jpg',
      address: 'ул. Примерная Парковая, 8 · м. Олимпийская (9 мин)',
      isMain: false,
      hasDeal: false,
      showingStatus: 'NONE',
      showingDate: null,
      offerAmount: null,
      reaction: 'NONE',
      canOpenObject: false,
      mapX: 30,
      mapY: 46,
      tags: ['Бюджет ниже', 'Закрытый двор']
    }
  ];

  var CANDIDATE_MATCH_PROPS = [
    {
      id: 'mp_945',
      code: '#945',
      title: '2-комн. 61 м² с террасой · ЖК «Солнечный Двор»',
      shortTitle: '2-комн. 61 м² · ЖК «Солнечный Двор»',
      price: '22 500 UAH',
      priceM2: '369 UAH/м²',
      floor: '7 / 16 эт.',
      area: '61 м²',
      rooms: '2 комн.',
      match: 86,
      photoIdx: 3,
      photoUrl: './assets/photo-4.jpg',
      address: 'ул. Светлая Тестовая, 5 · м. Дворец Спорта (10 мин)',
      isMain: false,
      hasDeal: false,
      showingStatus: 'NONE',
      showingDate: null,
      offerAmount: null,
      reaction: 'NONE',
      canOpenObject: false,
      mapX: 70,
      mapY: 60,
      tags: ['Выгодно', 'GPON', 'С котом']
    },
    {
      id: 'mp_930',
      code: '#930',
      title: '2-комн. 71 м² видовая · ЖК «Олимпийский Парк»',
      shortTitle: '2-комн. 71 м² · ЖК «Олимпийский Парк»',
      price: '25 900 UAH',
      priceM2: '365 UAH/м²',
      floor: '14 / 22 эт.',
      area: '71 м²',
      rooms: '2 комн.',
      match: 79,
      photoIdx: 4,
      photoUrl: './assets/photo-5.jpg',
      address: 'бул. Демонстрационный, 22 · м. Олимпийская (5 мин)',
      isMain: false,
      hasDeal: false,
      showingStatus: 'NONE',
      showingDate: null,
      offerAmount: null,
      reaction: 'NONE',
      canOpenObject: false,
      mapX: 25,
      mapY: 36,
      tags: ['Панорама', 'Паркинг', 'Охрана']
    }
  ];

  var INITIAL_LEAD_OFFERS = [
    {
      id: 'of_1',
      propId: 'mp_904',
      propCode: '#904',
      propTitle: '2-комн. 64 м² · ЖК «Парковый Квартал»',
      clientName: 'Ирина Мельник',
      amount: '24 000 UAH',
      comment: 'Готова заселиться до 1 января при фиксации цены на 12 месяцев.',
      status: 'В процессе',
      tone: 'amber',
      date: 'Сегодня, 11:20'
    }
  ];

  var INITIAL_LEAD_TASKS = [
    { id: 'lt_1', title: 'Подтвердить показ #904 за 2 часа с владельцем', due: 'Завтра, 12:00', done: false, priority: 'high' },
    { id: 'lt_2', title: 'Выслать Ирине планировку БТИ по #904', due: 'Сегодня, 18:00', done: false, priority: 'normal' },
    { id: 'lt_3', title: 'Уточнить итог просмотра #912 с супругом', due: 'Вчера, 20:00', done: true, priority: 'normal' }
  ];

  var INITIAL_LEAD_FEED = [
    {
      id: 'lf_1',
      dayGroup: 'Сегодня',
      type: 'CALL',
      tone: 'emerald',
      title: 'Прозвон клиента: дозвонились',
      desc: 'Ирина подтвердила показ #904 завтра на 14:00. Просила уточнить условия по коту и паркингу.',
      author: 'Дмитрий Соколов',
      time: '11:05'
    },
    {
      id: 'lf_2',
      dayGroup: 'Сегодня',
      type: 'OFFER',
      tone: 'amber',
      title: 'Черновик офера по объекту #904',
      desc: 'Предложение 24 000 UAH/мес (-500 UAH от цены) при договоре на 12 месяцев.',
      author: 'Дмитрий Соколов',
      time: '11:20'
    },
    {
      id: 'lf_3',
      dayGroup: 'Вчера',
      type: 'SHOWING',
      tone: 'violet',
      title: 'Проведён показ объекта #912',
      desc: 'Квартира понравилась по ремонту, но #904 лучше по виду из окон и этажу. Оставлен статус «Думает».',
      author: 'Дмитрий Соколов',
      time: 'Вчера, 19:15'
    },
    {
      id: 'lf_4',
      dayGroup: 'Ранее',
      type: 'CHANGE',
      tone: 'indigo',
      title: 'Смена этапа воронки заявки',
      desc: 'После формирования подборки из 3 квартир заявка переведена на этап показа.',
      stageDiff: { from: 'Подбор', to: 'Показ' },
      author: 'Дмитрий Соколов',
      time: '20.12, 14:10'
    },
    {
      id: 'lf_5',
      dayGroup: 'Ранее',
      type: 'MESSAGE',
      tone: 'blue',
      title: 'Отправлена веб-подборка клиенту',
      desc: 'Ссылка /p/lead-312 с 3 объектами отправлена в Telegram (@irina_demo).',
      author: 'Елена Мороз',
      time: '19.12, 16:40'
    }
  ];

  var LEAD_ACCESS_ROWS = [
    { id: 'r_all', name: 'Все сотрудники АН', role: 'Отдел аренды', view: true, edit: false },
    { id: 'r_mgr', name: 'Руководители отделов', role: 'Контроль воронки', view: true, edit: true },
    { id: 'r_ag1', name: 'Дмитрий Соколов', role: 'Ответственный агент', view: true, edit: true },
    { id: 'r_ag2', name: 'Елена Мороз', role: 'Создатель заявки', view: true, edit: true },
    { id: 'r_ag3', name: 'Артём Савченко', role: 'Руководитель отдела', view: true, edit: true }
  ];

  var LEAD_CANCEL_REASONS = [
    'Нашла квартиру самостоятельно',
    'Изменился бюджет или район',
    'Отложила переезд на другой срок',
    'Не отвечает на звонки и мессенджеры',
    'Сняла через другое агентство'
  ];

  var LEAD_QUICK_NOTES = [
    'Показ подтверждён, предупредить за 2 часа',
    'Готова на задаток в день просмотра',
    'Согласовать торг с владельцем -500 UAH',
    'Добавить ещё 2 варианта рядом с Олимпийской'
  ];

  var LEAD_DATA = {
    id: 'L-312',
    number: '#L-312',
    shortNumber: '#312',
    title: 'Аренда 2-комн. квартиры в Печерском р-не до 26 000 UAH',
    shortTitle: '2-комн. Печерск · до 26 000 UAH',
    dealLabel: 'Долгосрочная аренда',
    propertyType: 'Квартира',
    category: 'Жилая недвижимость',
    priority: 'Высокий',
    priorityTone: 'rose',
    source: 'OLX · Рекомендация',
    heardFrom: 'Рекомендация друзей',
    timeframe: 'Срочно (до 2 недель)',
    paymentMethod: 'Безнал / наличные + залог 1 мес.',
    residents: 'Пара (2 взр.) + воспитанный кот',
    rentDuration: 'От 12 месяцев',
    createdAt: '18.12.2026, 09:40',
    updatedAt: 'Сегодня, 11:20',
    createdBy: 'Елена Мороз',
    shareUrl: 'https://arch1cat.github.io/test123/#p1/lead',
    presentationUrl: 'https://yotei.demo/p/lead-312',
    budgetMin: 20000,
    budgetMax: 26000,
    budgetLabel: '20 000 — 26 000 UAH',
    budgetShort: '20–26k UAH',
    budgetUsd: '$480 — $625 / мес',
    rooms: '2 комн.',
    area: '55 — 75 м²',
    floor: '5 — 16 эт.',
    buildingType: 'Бизнес / Комфорт (от 2015 г.)',
    city: 'Киев',
    district: 'Печерский р-н',
    metros: ['Дворец Спорта', 'Олимпийская'],
    complexes: ['ЖК «Парковый Квартал»', 'ЖК «Центральный»'],
    mustHave: [
      'Генератор (лифт, вода, отопление)',
      'Укрытие в подземном паркинге',
      'Можно с воспитанным котом',
      'Посудомойка и оптоволокно GPON'
    ],
    dealbreakers: [
      '1-й и последний этажи',
      'Старый фонд (хрущёвка)',
      'Окна на шумный проспект'
    ],
    clients: [
      {
        id: 'cl1',
        name: 'Ирина Мельник',
        role: 'Основной клиент',
        phone: '+38 (063) 000-21-01',
        email: 'irina.demo@example.com',
        telegram: '@irina_demo',
        initials: 'ИМ',
        isPrimary: true
      },
      {
        id: 'cl2',
        name: 'Сергей Мельник',
        role: 'Супруг · Созаявитель',
        phone: '+38 (067) 000-21-09',
        email: 'sergey.demo@example.com',
        telegram: '@sergey_demo',
        initials: 'СМ',
        isPrimary: false
      }
    ],
    agreement: {
      number: '№П-204',
      title: 'Договор подбора (демо)',
      commission: '50% по факту заселения',
      status: 'Подписан',
      date: '18.12.2026'
    },
    stages: LEAD_STAGES,
    navGroups: LEAD_NAV_GROUPS,
    cancelReasons: LEAD_CANCEL_REASONS,
    quickNotes: LEAD_QUICK_NOTES
  };

  window.CRM_LEAD_DATA = LEAD_DATA;

  // Hydrate mutable lead arrays onto existing store state
  var st = store.getState();
  st.leadMatches = INITIAL_MATCHED_PROPS.map(function (m) { return Object.assign({}, m, { tags: m.tags.slice() }); });
  st.leadCandidates = CANDIDATE_MATCH_PROPS.map(function (m) { return Object.assign({}, m, { tags: m.tags.slice() }); });
  st.leadOffers = INITIAL_LEAD_OFFERS.map(function (o) { return Object.assign({}, o); });
  st.leadTasks = INITIAL_LEAD_TASKS.map(function (t) { return Object.assign({}, t); });
  st.leadFeed = INITIAL_LEAD_FEED.map(function (e) { return Object.assign({}, e); });
  st.leadAccessRows = LEAD_ACCESS_ROWS.map(function (r) { return Object.assign({}, r); });

  function getMatchById(propId) {
    for (var i = 0; i < st.leadMatches.length; i++) {
      if (st.leadMatches[i].id === propId) return st.leadMatches[i];
    }
    return null;
  }

  // Attach lead methods onto CRM_PROTO_STORE
  store.getLeadData = function () { return LEAD_DATA; };

  store.getLeadStage = function (id) {
    var target = id || st.leadStageId;
    for (var i = 0; i < LEAD_STAGES.length; i++) {
      if (LEAD_STAGES[i].id === target) return LEAD_STAGES[i];
    }
    return LEAD_STAGES[4];
  };

  store.getLeadStageIndex = function (id) {
    var target = id || st.leadStageId;
    for (var i = 0; i < LEAD_STAGES.length; i++) {
      if (LEAD_STAGES[i].id === target) return i;
    }
    return 4;
  };

  store.setLeadStage = function (stageId) {
    if (st.leadArchived) {
      store.showToast('Восстановите заявку из архива, чтобы менять этап', 'warning');
      return;
    }
    var prev = store.getLeadStage(st.leadStageId);
    var next = store.getLeadStage(stageId);
    st.stageMenuOpen = false;
    if (prev.id === next.id) { store._emit(); return; }
    st.leadStageId = next.id;
    st.leadFeed.unshift({
      id: 'lf_' + Date.now(),
      dayGroup: 'Сегодня',
      type: 'CHANGE',
      tone: 'indigo',
      title: 'Смена этапа заявки',
      desc: 'Этап обновлён вручную из воронки заявки #L-312.',
      stageDiff: { from: prev.label, to: next.label },
      author: store.getAgent().name,
      time: store._nowTime()
    });
    store.showToast('Этап заявки: ' + next.label, 'success');
  };

  store.setLeadTab = function (tabId) {
    st.leadTab = tabId;
    for (var i = 0; i < LEAD_NAV_GROUPS.length; i++) {
      var grp = LEAD_NAV_GROUPS[i];
      for (var j = 0; j < grp.items.length; j++) {
        if (grp.items[j].id === tabId) { st.leadGroup = grp.id; break; }
      }
    }
    st.mobileDrawerOpen = false;
    store._closeMenus();
    store._emit();
  };

  store.setLeadGroup = function (grpId) {
    st.leadGroup = grpId;
    for (var i = 0; i < LEAD_NAV_GROUPS.length; i++) {
      if (LEAD_NAV_GROUPS[i].id === grpId && LEAD_NAV_GROUPS[i].items.length) {
        st.leadTab = LEAD_NAV_GROUPS[i].items[0].id;
        break;
      }
    }
    store._closeMenus();
    store._emit();
  };

  store.recordLeadCall = function (outcome) {
    var agent = store.getAgent();
    var stamp = store._nowLabel();
    st.leadCall.lastOutcome = outcome;
    st.leadCall.lastCalledAt = stamp;
    st.leadCall.lastCalledBy = agent.name;
    if (outcome === 'REACHED') {
      st.leadCall.consecutiveMissed = 0;
      st.leadFeed.unshift({
        id: 'lf_' + Date.now(),
        dayGroup: 'Сегодня',
        type: 'CALL',
        tone: 'emerald',
        title: 'Прозвон клиента: дозвонились',
        desc: 'Актуальность заявки подтверждена в 1 клик.',
        author: agent.name,
        time: store._nowTime()
      });
      store.showToast('Дозвон клиенту зафиксирован', 'success');
    } else {
      st.leadCall.consecutiveMissed = Math.min(5, st.leadCall.consecutiveMissed + 1);
      var cnt = st.leadCall.consecutiveMissed;
      st.leadFeed.unshift({
        id: 'lf_' + Date.now(),
        dayGroup: 'Сегодня',
        type: 'CALL',
        tone: cnt >= 3 ? 'rose' : 'amber',
        title: 'Прозвон клиента: недозвон (' + cnt + '/5)',
        desc: cnt >= 3 ? 'Пора отправить напоминание в Telegram или перенести заявку.' : 'Клиент не ответил. Повторить звонок позже.',
        author: agent.name,
        time: store._nowTime()
      });
      store.showToast('Недозвон клиенту (' + cnt + '/5)', cnt >= 3 ? 'danger' : 'warning');
    }
  };

  store.toggleLeadNoteEdit = function (force) {
    st.leadNoteEditing = typeof force === 'boolean' ? force : !st.leadNoteEditing;
    store._emit();
  };

  store.saveLeadNote = function (text) {
    var val = String(text || '').trim();
    st.leadNote = val || st.leadNote;
    st.leadNoteEditing = false;
    store.showToast('Заметка по заявке сохранена', 'success');
  };

  store.toggleLeadAutoMatch = function (force) {
    st.leadAutoMatchOpen = typeof force === 'boolean' ? force : !st.leadAutoMatchOpen;
    store._emit();
  };

  store.addLeadCandidate = function (propId) {
    var idx = -1;
    for (var i = 0; i < st.leadCandidates.length; i++) {
      if (st.leadCandidates[i].id === propId) { idx = i; break; }
    }
    if (idx === -1) return;
    var item = st.leadCandidates.splice(idx, 1)[0];
    st.leadMatches.push(item);
    if (st.leadPres.propIds.indexOf(item.id) === -1) st.leadPres.propIds.push(item.id);
    st.leadFeed.unshift({
      id: 'lf_' + Date.now(),
      dayGroup: 'Сегодня',
      type: 'CHANGE',
      tone: 'blue',
      title: 'Добавлен объект в подборку: ' + item.code,
      desc: item.shortTitle + ' (совпадение ' + item.match + '%).',
      author: store.getAgent().name,
      time: store._nowTime()
    });
    store.showToast('Объект ' + item.code + ' добавлен в подборку', 'success');
  };

  store.removeLeadMatch = function (propId) {
    if (st.leadMatches.length <= 1) {
      store.showToast('В подборке должен оставаться хотя бы 1 объект', 'warning');
      return;
    }
    var idx = -1;
    for (var i = 0; i < st.leadMatches.length; i++) {
      if (st.leadMatches[i].id === propId) { idx = i; break; }
    }
    if (idx === -1) return;
    var removed = st.leadMatches.splice(idx, 1)[0];
    removed.isMain = false;
    st.leadCandidates.push(removed);
    st.leadPres.propIds = st.leadPres.propIds.filter(function (id) { return id !== propId; });
    if (!st.leadMatches.some(function (m) { return m.isMain; })) {
      st.leadMatches[0].isMain = true;
    }
    store.showToast('Объект ' + removed.code + ' убран из подборки', 'info');
  };

  store.pinMainLeadMatch = function (propId) {
    var found = null;
    for (var i = 0; i < st.leadMatches.length; i++) {
      st.leadMatches[i].isMain = (st.leadMatches[i].id === propId);
      if (st.leadMatches[i].id === propId) found = st.leadMatches[i];
    }
    if (found) {
      store.showToast('Основной объект заявки: ' + found.code, 'success');
    }
  };

  store.scheduleMatchShowing = function (propId) {
    var m = getMatchById(propId);
    if (!m) return;
    m.showingStatus = 'SCHEDULED';
    m.showingDate = 'Послезавтра, 16:00';
    st.leadTasks.unshift({
      id: 'lt_' + Date.now(),
      title: 'Показ ' + m.code + ' для Ирины Мельник',
      due: 'Послезавтра, 16:00',
      done: false,
      priority: 'high'
    });
    st.leadFeed.unshift({
      id: 'lf_' + Date.now(),
      dayGroup: 'Сегодня',
      type: 'SHOWING',
      tone: 'violet',
      title: 'Назначен показ объекта ' + m.code,
      desc: 'Запланирован на послезавтра в 16:00. Создана задача.',
      author: store.getAgent().name,
      time: store._nowTime()
    });
    store.showToast('Показ ' + m.code + ' назначен', 'success');
  };

  store.completeMatchShowingAndOffer = function (propId) {
    var m = getMatchById(propId);
    if (!m) return;
    m.showingStatus = 'DONE';
    m.showingDate = 'Только что';
    var amount = m.offerAmount || m.price;
    m.offerAmount = amount;
    var exists = st.leadOffers.some(function (o) { return o.propId === propId; });
    if (!exists) {
      st.leadOffers.unshift({
        id: 'of_' + Date.now(),
        propId: m.id,
        propCode: m.code,
        propTitle: m.shortTitle,
        clientName: 'Ирина Мельник',
        amount: amount,
        comment: 'Оформлено сразу после успешного показа.',
        status: 'В процессе',
        tone: 'amber',
        date: 'Только что'
      });
    }
    st.leadFeed.unshift({
      id: 'lf_' + Date.now(),
      dayGroup: 'Сегодня',
      type: 'OFFER',
      tone: 'emerald',
      title: 'Показ ' + m.code + ' завершён · создан офер',
      desc: 'Зафиксирована сумма ' + amount + '.',
      author: store.getAgent().name,
      time: store._nowTime()
    });
    store.showToast('Показ ' + m.code + ' завершён, офер создан', 'success');
  };

  store.addLeadOffer = function (propId, amount, comment) {
    var m = getMatchById(propId) || st.leadMatches[0];
    var cleanAmt = String(amount || '').trim() || (m ? m.price : '24 000 UAH');
    if (m) m.offerAmount = cleanAmt;
    st.leadOffers.unshift({
      id: 'of_' + Date.now(),
      propId: m ? m.id : 'mp_904',
      propCode: m ? m.code : '#904',
      propTitle: m ? m.shortTitle : 'Объект из подборки',
      clientName: 'Ирина Мельник',
      amount: cleanAmt,
      comment: String(comment || '').trim() || 'Офер добавлен из карточки заявки.',
      status: 'В процессе',
      tone: 'amber',
      date: 'Только что'
    });
    st.leadOfferDraft = { propId: m ? m.id : 'mp_904', amount: '', comment: '' };
    st.leadFeed.unshift({
      id: 'lf_' + Date.now(),
      dayGroup: 'Сегодня',
      type: 'OFFER',
      tone: 'amber',
      title: 'Новое предложение по ' + (m ? m.code : '#904'),
      desc: 'Сумма: ' + cleanAmt + '.',
      author: store.getAgent().name,
      time: store._nowTime()
    });
    store.showToast('Ценовое предложение добавлено', 'success');
  };

  store.setLeadOfferStatus = function (offerId, status, tone) {
    for (var i = 0; i < st.leadOffers.length; i++) {
      if (st.leadOffers[i].id === offerId) {
        st.leadOffers[i].status = status;
        st.leadOffers[i].tone = tone;
        store.showToast('Статус офера: ' + status, 'info');
        return;
      }
    }
  };

  store.toggleLeadTask = function (taskId) {
    for (var i = 0; i < st.leadTasks.length; i++) {
      if (st.leadTasks[i].id === taskId) {
        st.leadTasks[i].done = !st.leadTasks[i].done;
        store.showToast(st.leadTasks[i].done ? 'Задача выполнена' : 'Задача возвращена в работу', 'info');
        return;
      }
    }
  };

  store.addLeadTask = function (title) {
    var trimmed = String(title || '').trim();
    if (!trimmed) { store.showToast('Введите название задачи', 'warning'); return; }
    st.leadTasks.unshift({
      id: 'lt_' + Date.now(),
      title: trimmed,
      due: 'Завтра, 11:00',
      done: false,
      priority: 'normal'
    });
    st.leadTaskDraft = '';
    st.leadFeed.unshift({
      id: 'lf_' + Date.now(),
      dayGroup: 'Сегодня',
      type: 'COMMENT',
      tone: 'indigo',
      title: 'Создана задача по заявке',
      desc: trimmed,
      author: store.getAgent().name,
      time: store._nowTime()
    });
    store.showToast('Задача добавлена в заявку', 'success');
  };

  store.setLeadFeedFilter = function (f) { st.leadFeedFilter = f; store._emit(); };

  store.addLeadComment = function (text, type) {
    var trimmed = String(text || '').trim();
    if (!trimmed) { store.showToast('Введите текст заметки', 'warning'); return false; }
    var kind = type || st.leadCommentType || 'COMMENT';
    var titles = { CALL: 'Итог звонка клиенту', SHOWING: 'Отчёт о показе', OFFER: 'Заметка по оферу', COMMENT: 'Комментарий агента' };
    var tones = { CALL: 'emerald', SHOWING: 'violet', OFFER: 'amber', COMMENT: 'blue' };
    st.leadFeed.unshift({
      id: 'lf_' + Date.now(),
      dayGroup: 'Сегодня',
      type: kind,
      tone: tones[kind] || 'blue',
      title: titles[kind] || 'Комментарий',
      desc: trimmed,
      author: store.getAgent().name,
      time: store._nowTime()
    });
    st.leadCommentDraft = '';
    store.showToast('Запись добавлена в ленту заявки', 'success');
    return true;
  };

  store.toggleLeadPresProp = function (propId) {
    var arr = st.leadPres.propIds;
    var idx = arr.indexOf(propId);
    if (idx !== -1) {
      if (arr.length <= 1) { store.showToast('В подборке нужно оставить хотя бы 1 объект', 'warning'); return; }
      arr.splice(idx, 1);
    } else {
      arr.push(propId);
    }
    store._emit();
  };

  store.toggleLeadPresOption = function (field) {
    st.leadPres[field] = !st.leadPres[field];
    store._emit();
  };

  store.setMatchReaction = function (propId, reaction) {
    var m = getMatchById(propId);
    if (!m) return;
    m.reaction = (m.reaction === reaction) ? 'NONE' : reaction;
    var labels = { LIKE: 'Нравится', THINKING: 'Думаю', DISLIKE: 'Не подходит', NONE: 'Сброшено' };
    store.showToast('Реакция клиента по ' + m.code + ': ' + labels[m.reaction], 'info');
  };

  store.toggleLeadAccess = function (rowId, col) {
    for (var i = 0; i < st.leadAccessRows.length; i++) {
      if (st.leadAccessRows[i].id === rowId) {
        st.leadAccessRows[i][col] = !st.leadAccessRows[i][col];
        store.showToast('Права доступа обновлены (демо)', 'info');
        return;
      }
    }
  };

  store.toggleLeadCancelModal = function (force) {
    st.leadCancelModalOpen = typeof force === 'boolean' ? force : !st.leadCancelModalOpen;
    if (st.leadCancelModalOpen) {
      st.infoModalOpen = false;
      st.allProtosOpen = false;
      st.cmdPaletteOpen = false;
      store._closeMenus();
    }
    store._emit();
  };

  store.cancelLead = function (reason) {
    st.leadArchived = true;
    st.leadCancelReason = reason || LEAD_CANCEL_REASONS[0];
    st.leadCancelModalOpen = false;
    st.leadFeed.unshift({
      id: 'lf_' + Date.now(),
      dayGroup: 'Сегодня',
      type: 'CHANGE',
      tone: 'rose',
      title: 'Заявка отменена в архив (демо)',
      desc: 'Причина: ' + st.leadCancelReason,
      author: store.getAgent().name,
      time: store._nowTime()
    });
    store.showToast('Заявка перенесена в архив', 'warning');
  };

  store.restoreLead = function () {
    st.leadArchived = false;
    st.leadCancelReason = '';
    st.leadFeed.unshift({
      id: 'lf_' + Date.now(),
      dayGroup: 'Сегодня',
      type: 'CHANGE',
      tone: 'emerald',
      title: 'Заявка восстановлена из архива',
      desc: 'Возвращена на этап «' + store.getLeadStage().label + '».',
      author: store.getAgent().name,
      time: store._nowTime()
    });
    store.showToast('Заявка восстановлена', 'success');
  };

  store.openLeadFromProperty = function () {
    st.entity = 'lead';
    st.leadTab = 'lead_summary';
    st.leadGroup = 'overview';
    store._closeMenus();
    if (typeof window !== 'undefined' && window.location) {
      try { window.history.replaceState(null, '', '#' + st.proto + '/lead'); } catch (e) {}
    }
    store.showToast('Открыта заявка #L-312 · Ирина Мельник', 'info');
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'instant' });
  };

  store.openPropertyFromLead = function () {
    st.entity = 'property';
    st.activeTab = 'detail';
    st.p5Group = 'overview';
    store._closeMenus();
    if (typeof window !== 'undefined' && window.location) {
      try { window.history.replaceState(null, '', '#' + st.proto); } catch (e) {}
    }
    store.showToast('Открыт объект #904 · ЖК «Парковый Квартал»', 'info');
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'instant' });
  };

  store.toggleLeadCoClient = function () {
    st.leadShowCoClient = !st.leadShowCoClient;
    store._emit();
  };

  store.setLeadDockTab = function (tab) {
    st.leadDockTab = tab;
    store._emit();
  };

  store.setLeadMatchesFilter = function (f) {
    st.leadMatchesFilter = f;
    store._emit();
  };

  store.setLeadMapPin = function (id) {
    st.leadMapPinId = id;
    store._emit();
  };
})();
