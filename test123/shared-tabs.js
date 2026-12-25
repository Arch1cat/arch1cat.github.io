(function () {
  'use strict';

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  var ACCENTS = {
    blue: { btn: 'bg-[#043f88] hover:bg-[#03326c] text-white', text: 'text-[#043f88]', hex: '#043f88', soft: 'bg-blue-50 text-[#043f88] border-blue-200', bar: 'border-[#043f88]' },
    cobalt: { btn: 'bg-[#1d4ed8] hover:bg-[#1e40af] text-white', text: 'text-[#1d4ed8]', hex: '#1d4ed8', soft: 'bg-blue-50 text-[#1d4ed8] border-blue-200', bar: 'border-[#1d4ed8]' },
    indigo: { btn: 'bg-[#4338ca] hover:bg-[#3730a3] text-white', text: 'text-[#4338ca]', hex: '#4338ca', soft: 'bg-indigo-50 text-[#4338ca] border-indigo-200', bar: 'border-[#4338ca]' },
    gold: { btn: 'bg-[#d4af7a] hover:bg-[#e0c08f] text-[#070d18]', text: 'text-[#d4af7a]', hex: '#d4af7a', soft: 'bg-[#d4af7a]/15 text-[#e6c694] border-[#d4af7a]/35', bar: 'border-[#d4af7a]' },
    jade: { btn: 'bg-[#059669] hover:bg-[#047857] text-white', text: 'text-[#059669]', hex: '#059669', soft: 'bg-emerald-50 text-[#059669] border-emerald-200', bar: 'border-[#059669]' },
    orange: { btn: 'bg-[#c2410c] hover:bg-[#9a3412] text-white', text: 'text-[#c2410c]', hex: '#c2410c', soft: 'bg-orange-50 text-[#c2410c] border-orange-200', bar: 'border-[#c2410c]' },
    cyan: { btn: 'bg-[#0284c7] hover:bg-[#0369a1] text-white', text: 'text-[#0284c7]', hex: '#0284c7', soft: 'bg-sky-50 text-[#0284c7] border-sky-200', bar: 'border-[#0284c7]' },
    teal: { btn: 'bg-[#0f766e] hover:bg-[#0d625b] text-white', text: 'text-[#0f766e]', hex: '#0f766e', soft: 'bg-teal-50 text-[#0f766e] border-teal-200', bar: 'border-[#0f766e]' },
    terracotta: { btn: 'bg-[#c2410c] hover:bg-[#9a3412] text-white', text: 'text-[#c2410c]', hex: '#c2410c', soft: 'bg-orange-50 text-[#c2410c] border-orange-200', bar: 'border-[#c2410c]' },
    emerald: { btn: 'bg-[#059669] hover:bg-[#047857] text-white', text: 'text-[#059669]', hex: '#059669', soft: 'bg-emerald-50 text-[#059669] border-emerald-200', bar: 'border-[#059669]' },
    sapphire: { btn: 'bg-[#1e40af] hover:bg-[#1e3a8a] text-white', text: 'text-[#1e40af]', hex: '#1e40af', soft: 'bg-blue-50 text-[#1e40af] border-blue-200', bar: 'border-[#1e40af]' },
    steel: { btn: 'bg-[#0369a1] hover:bg-[#075985] text-white', text: 'text-[#0369a1]', hex: '#0369a1', soft: 'bg-sky-50 text-[#0369a1] border-sky-200', bar: 'border-[#0369a1]' }
  };

  function themeClasses(opts) {
    var dark = !!(opts && opts.dark);
    var accentKey = (opts && opts.accent) || (dark ? 'gold' : 'blue');
    var ac = ACCENTS[accentKey] || ACCENTS.blue;
    var radius = (opts && opts.radius) || 'rounded-xl';
    return {
      dark: dark,
      accent: accentKey,
      accentHex: ac.hex,
      accentSoft: ac.soft,
      radius: radius,
      cardCls: dark
        ? 'bg-[#0d1728] border border-[#1e293b] text-slate-100 ' + radius
        : 'bg-white border border-slate-200/90 text-slate-900 ' + radius,
      subCardCls: dark
        ? 'bg-[#111d33] border border-[#1e293b] text-slate-100 ' + radius
        : 'bg-slate-50/90 border border-slate-200/80 text-slate-900 ' + radius,
      mutedText: dark ? 'text-slate-400' : 'text-slate-500',
      titleText: dark ? 'text-slate-50' : 'text-slate-900',
      bodyText: dark ? 'text-slate-300' : 'text-slate-700',
      divider: dark ? 'border-[#1e293b]' : 'border-slate-200/80',
      inputCls: dark
        ? 'bg-[#09111f] border border-[#24334d] text-slate-100 placeholder:text-slate-500 focus:border-[#d4af7a]'
        : 'bg-white border border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-slate-700',
      btnPrimary: ac.btn,
      accentText: ac.text
    };
  }

  function toneBadgeStyles(tone, dark) {
    if (dark) {
      if (tone === 'emerald') return 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35';
      if (tone === 'rose') return 'bg-rose-500/15 text-rose-300 border-rose-500/35';
      if (tone === 'amber') return 'bg-amber-500/15 text-amber-300 border-amber-500/35';
      if (tone === 'blue') return 'bg-sky-500/15 text-sky-300 border-sky-500/35';
      if (tone === 'indigo') return 'bg-indigo-500/15 text-indigo-300 border-indigo-500/35';
      if (tone === 'violet') return 'bg-violet-500/15 text-violet-300 border-violet-500/35';
      return 'bg-slate-800 text-slate-300 border-slate-700';
    }
    if (tone === 'emerald') return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    if (tone === 'rose') return 'bg-rose-50 text-rose-700 border-rose-200';
    if (tone === 'amber') return 'bg-amber-50 text-amber-800 border-amber-200';
    if (tone === 'blue') return 'bg-blue-50 text-blue-700 border-blue-200';
    if (tone === 'indigo') return 'bg-indigo-50 text-indigo-700 border-indigo-200';
    if (tone === 'violet') return 'bg-violet-50 text-violet-700 border-violet-200';
    return 'bg-slate-100 text-slate-700 border-slate-200';
  }

  function renderMatchRing(score, opts) {
    var dark = !!(opts && opts.dark);
    var r = 18;
    var c = 2 * Math.PI * r;
    var off = c * (1 - Math.max(0, Math.min(100, score)) / 100);
    var color = score >= 90 ? (dark ? '#34d399' : '#059669') : score >= 85 ? (dark ? '#d4af7a' : '#2563eb') : (dark ? '#94a3b8' : '#64748b');
    var track = dark ? '#1e293b' : '#e2e8f0';
    return (
      '<div class="relative w-11 h-11 shrink-0 flex items-center justify-center">' +
      '  <svg class="w-11 h-11" viewBox="0 0 44 44" aria-hidden="true">' +
      '    <circle cx="22" cy="22" r="' + r + '" fill="none" stroke="' + track + '" stroke-width="3.5" />' +
      '    <circle cx="22" cy="22" r="' + r + '" fill="none" stroke="' + color + '" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '" class="match-ring-progress" />' +
      '  </svg>' +
      '  <span class="absolute text-[10.5px] font-mono-num font-extrabold ' + (dark ? 'text-white' : 'text-slate-900') + '">' + score + '%</span>' +
      '</div>'
    );
  }

  function renderSparkline(values, opts) {
    var th = themeClasses(opts);
    var max = Math.max.apply(null, values);
    var min = Math.min.apply(null, values);
    var span = Math.max(1, max - min);
    var pts = values.map(function (v, i) {
      var x = (i / (values.length - 1)) * 120;
      var y = 26 - ((v - min) / span) * 20;
      return x.toFixed(1) + ',' + y.toFixed(1);
    }).join(' ');
    var areaPts = '0,28 ' + pts + ' 120,28';
    var stroke = th.dark ? '#d4af7a' : th.accentHex;
    return (
      '<svg viewBox="0 0 120 28" class="w-28 h-7 shrink-0 overflow-visible" aria-hidden="true">' +
      '  <polygon points="' + areaPts + '" fill="' + stroke + '" opacity="0.14" />' +
      '  <polyline points="' + pts + '" fill="none" stroke="' + stroke + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />' +
      '</svg>'
    );
  }

  function renderMarketBar(store, opts) {
    var deal = store.getDeal();
    var mb = store.getData().marketBenchmark;
    var th = themeClasses(opts);
    return (
      '<div class="space-y-1.5">' +
      '  <div class="flex items-center justify-between gap-2 text-[11px]">' +
      '    <span class="font-semibold ' + th.mutedText + '">Позиция к району</span>' +
      '    <span class="font-mono-num font-bold ' + (th.dark ? 'text-emerald-300' : 'text-emerald-700') + '">' + mb.deltaPct + '% выгоднее рынка</span>' +
      '  </div>' +
      '  <div class="relative h-2 rounded-full ' + (th.dark ? 'bg-slate-800' : 'bg-slate-200/80') + ' overflow-visible">' +
      '    <div class="absolute inset-y-0 left-0 rounded-full" style="width:42%;background:' + (th.dark ? '#34d399' : '#10b981') + '"></div>' +
      '    <span class="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full border-2 border-white shadow" style="left:41%;background:' + th.accentHex + '"></span>' +
      '    <span class="absolute top-1/2 -translate-y-1/2 w-0.5 h-3.5 ' + (th.dark ? 'bg-slate-400' : 'bg-slate-500') + '" style="left:58%" title="Среднее по району"></span>' +
      '  </div>' +
      '  <div class="flex items-center justify-between text-[10.5px] font-mono-num ' + th.mutedText + '">' +
      '    <span>#904: ' + esc(deal.pricePerM2) + '</span>' +
      '    <span>Район: ' + esc(deal.districtAvgM2Label) + '</span>' +
      '  </div>' +
      '</div>'
    );
  }

  function renderStageDropdown(store, opts) {
    var st = store.getState();
    var data = store.getData();
    var cur = store.getStage();
    var idx = store.getStageIndex();
    var dark = !!(opts && opts.dark);
    var compact = !!(opts && opts.compact);
    var triggerBg = dark
      ? 'bg-[#111d33] border-[#263651] text-slate-100 hover:border-[#d4af7a]/60'
      : 'bg-white border-slate-200 text-slate-800 hover:border-slate-300 shadow-sm';
    var menuBg = dark
      ? 'bg-[#0d1728] border-[#24334d] text-slate-100 shadow-2xl'
      : 'bg-white border-slate-200 text-slate-800 shadow-xl';

    var itemsHtml = data.stages.map(function (s, i) {
      var active = s.id === cur.id;
      return (
        '<button type="button" data-action="set-stage" data-stage="' + esc(s.id) + '" ' +
        'class="w-full flex items-center justify-between gap-2 px-3 py-2 text-left text-xs font-semibold rounded-lg transition cursor-pointer ' +
        (active ? (dark ? 'bg-[#1a2942] text-white' : 'bg-slate-100 text-slate-950') : (dark ? 'hover:bg-[#132138] text-slate-300' : 'hover:bg-slate-50 text-slate-700')) + '">' +
        '<span class="flex items-center gap-2 min-w-0">' +
        '<span class="w-2 h-2 rounded-full shrink-0" style="background:' + esc(s.color) + '"></span>' +
        '<span class="truncate">' + esc(s.label) + '</span>' +
        '</span>' +
        '<span class="text-[11px] font-mono-num ' + (dark ? 'text-slate-500' : 'text-slate-400') + ' shrink-0">' +
        (active ? '<i data-lucide="check" class="w-3.5 h-3.5 inline"></i>' : (i + 1)) +
        '</span></button>'
      );
    }).join('');

    return (
      '<div class="relative inline-block" data-menu-root="true">' +
      '<button type="button" data-action="toggle-menu" data-menu="stageMenuOpen" ' +
      'class="tap-btn inline-flex items-center gap-2 ' + (compact ? 'h-8 px-2.5 text-[11.5px]' : 'h-9 px-3 text-xs') + ' rounded-lg border font-bold transition whitespace-nowrap cursor-pointer ' + triggerBg + '">' +
      '<span class="w-2 h-2 rounded-full shrink-0" style="background:' + esc(cur.color) + '"></span>' +
      '<span>' + esc(cur.label) + '</span>' +
      '<span class="font-mono-num text-[11px] opacity-60">' + (idx + 1) + '/' + data.stages.length + '</span>' +
      '<i data-lucide="chevron-down" class="w-3.5 h-3.5 opacity-70 ' + (st.stageMenuOpen ? 'rotate-180' : '') + ' transition-transform"></i>' +
      '</button>' +
      (st.stageMenuOpen
        ? '<div class="absolute ' + ((opts && opts.align) === 'right' ? 'right-0' : 'left-0') + ' top-full mt-1.5 w-60 p-1.5 rounded-xl border z-50 ' + menuBg + '">' +
          '<div class="px-2.5 py-1.5 text-[10.5px] font-bold uppercase tracking-wider opacity-60">Этап воронки</div>' +
          '<div class="max-h-72 overflow-y-auto slim-scroll space-y-0.5">' + itemsHtml + '</div>' +
          '</div>'
        : '') +
      '</div>'
    );
  }

  function renderActionsMenu(store, opts) {
    var st = store.getState();
    var dark = !!(opts && opts.dark);
    var btnCls = dark
      ? 'bg-[#111d33] border-[#263651] text-slate-200 hover:border-[#d4af7a]/60'
      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50';
    var menuCls = dark
      ? 'bg-[#0d1728] border-[#24334d] text-slate-200 shadow-2xl'
      : 'bg-white border-slate-200 text-slate-700 shadow-xl';
    var rowCls = 'w-full flex items-center gap-2.5 px-3 py-2 text-left text-xs font-semibold rounded-lg transition cursor-pointer ' +
      (dark ? 'hover:bg-[#162540] text-slate-200' : 'hover:bg-slate-50 text-slate-700');

    return (
      '<div class="relative inline-block" data-menu-root="true">' +
      '<button type="button" data-action="toggle-menu" data-menu="actionsMenuOpen" aria-label="Дополнительные действия" ' +
      'class="tap-btn h-8 w-8 rounded-lg border inline-flex items-center justify-center transition cursor-pointer ' + btnCls + '">' +
      '<i data-lucide="more-horizontal" class="w-4 h-4"></i></button>' +
      (st.actionsMenuOpen
        ? '<div class="absolute right-0 top-full mt-1.5 w-56 p-1.5 rounded-xl border z-50 ' + menuCls + '">' +
          '<button type="button" data-action="toggle-cmd-palette" class="' + rowCls + '"><i data-lucide="command" class="w-3.5 h-3.5 opacity-70"></i><span>Команды (⌘K)</span></button>' +
          '<button type="button" data-action="set-tab" data-tab="presentation" class="' + rowCls + '"><i data-lucide="presentation" class="w-3.5 h-3.5 opacity-70"></i><span>PDF-презентация</span></button>' +
          '<button type="button" data-action="set-tab" data-tab="relations" class="' + rowCls + '"><i data-lucide="link-2" class="w-3.5 h-3.5 opacity-70"></i><span>Связи и сделки</span></button>' +
          '<button type="button" data-action="copy-link" class="' + rowCls + '"><i data-lucide="link-2" class="w-3.5 h-3.5 opacity-70"></i><span>Скопировать ссылку</span></button>' +
          '<button type="button" data-action="demo-toast" data-msg="Создан черновик копии #904 (демо)" class="' + rowCls + '"><i data-lucide="copy-plus" class="w-3.5 h-3.5 opacity-70"></i><span>Дублировать объект</span></button>' +
          '<div class="my-1 border-t ' + (dark ? 'border-[#1e293b]' : 'border-slate-100') + '"></div>' +
          (st.isArchived
            ? '<button type="button" data-action="restore-object" class="w-full flex items-center gap-2.5 px-3 py-2 text-left text-xs font-bold rounded-lg text-emerald-500 hover:bg-emerald-500/10 cursor-pointer"><i data-lucide="rotate-ccw" class="w-3.5 h-3.5"></i><span>Восстановить из архива</span></button>'
            : '<button type="button" data-action="archive-object" class="w-full flex items-center gap-2.5 px-3 py-2 text-left text-xs font-bold rounded-lg text-rose-500 hover:bg-rose-500/10 cursor-pointer"><i data-lucide="archive" class="w-3.5 h-3.5"></i><span>Закрыть в архив</span></button>') +
          '</div>'
        : '') +
      '</div>'
    );
  }

  function renderMessengerIcons(phone, opts) {
    var dark = !!(opts && opts.dark);
    var box = dark
      ? 'w-7 h-7 rounded-lg border border-[#263651] bg-[#0a1322] text-slate-300 hover:text-white hover:border-[#38a8ff]/60 flex items-center justify-center transition cursor-pointer'
      : 'w-7 h-7 rounded-lg border border-slate-200 bg-white text-slate-600 hover:text-slate-950 hover:border-slate-300 flex items-center justify-center transition cursor-pointer';
    return (
      '<div class="flex items-center gap-1 shrink-0">' +
      '<button type="button" data-action="demo-toast" data-msg="Демо-звонок на ' + esc(phone) + '" title="Позвонить" class="' + box + '"><i data-lucide="phone" class="w-3.5 h-3.5"></i></button>' +
      '<button type="button" data-action="demo-toast" data-msg="Открыть чат в Telegram (демо)" title="Telegram" class="w-7 h-7 rounded-lg border ' + (dark ? 'border-sky-500/30 bg-sky-500/10 text-sky-400 hover:bg-sky-500 hover:text-white' : 'border-sky-200 bg-sky-50 text-sky-600 hover:bg-sky-500 hover:text-white') + ' flex items-center justify-center transition cursor-pointer"><i data-lucide="send" class="w-3.5 h-3.5"></i></button>' +
      '<button type="button" data-action="demo-toast" data-msg="Открыть чат в Viber (демо)" title="Viber" class="w-7 h-7 rounded-lg border ' + (dark ? 'border-indigo-500/30 bg-indigo-500/10 text-indigo-300 hover:bg-indigo-500 hover:text-white' : 'border-indigo-200 bg-indigo-50 text-indigo-600 hover:bg-indigo-600 hover:text-white') + ' flex items-center justify-center transition cursor-pointer"><i data-lucide="phone-forwarded" class="w-3.5 h-3.5"></i></button>' +
      '<button type="button" data-action="demo-toast" data-msg="Открыть чат в WhatsApp (демо)" title="WhatsApp" class="w-7 h-7 rounded-lg border ' + (dark ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500 hover:text-white' : 'border-emerald-200 bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white') + ' flex items-center justify-center transition cursor-pointer"><i data-lucide="message-circle" class="w-3.5 h-3.5"></i></button>' +
      '</div>'
    );
  }

  function renderCallCheckBlock(store, opts) {
    var st = store.getState();
    var c = st.call;
    var th = themeClasses(opts);
    var missed = c.consecutiveMissed;
    var warn = missed >= 3;
    var compact = !!(opts && opts.compact);

    var badgeHtml;
    if (st.isArchived) {
      badgeHtml = '<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold border ' + (th.dark ? 'bg-slate-800 border-slate-700 text-slate-300' : 'bg-slate-100 border-slate-200 text-slate-600') + '"><i data-lucide="archive" class="w-3 h-3"></i>В архиве</span>';
    } else if (warn) {
      badgeHtml = '<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold border ' + (th.dark ? 'bg-rose-500/15 border-rose-500/40 text-rose-300' : 'bg-rose-50 border-rose-200 text-rose-700') + '"><i data-lucide="alert-triangle" class="w-3 h-3"></i>Недозвон ' + missed + '/5</span>';
    } else if (missed > 0) {
      badgeHtml = '<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold border ' + (th.dark ? 'bg-amber-500/15 border-amber-500/40 text-amber-300' : 'bg-amber-50 border-amber-200 text-amber-800') + '"><i data-lucide="phone-missed" class="w-3 h-3"></i>Недозвон ' + missed + '/5</span>';
    } else {
      badgeHtml = '<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold border ' + (th.dark ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300' : 'bg-emerald-50 border-emerald-200 text-emerald-700') + '"><i data-lucide="check-circle-2" class="w-3 h-3"></i>Дозвонились</span>';
    }

    var barsHtml = '';
    if (missed > 0 && !st.isArchived) {
      var segs = '';
      for (var i = 0; i < 5; i++) {
        segs += '<span class="h-1.5 flex-1 rounded-full ' + (i < missed ? (warn ? 'bg-rose-500' : 'bg-amber-500') : (th.dark ? 'bg-slate-700' : 'bg-slate-200')) + '"></span>';
      }
      barsHtml =
        '<div class="mt-2 space-y-1">' +
        '  <div class="flex items-center gap-1">' + segs + '</div>' +
        '  <div class="flex items-center justify-between text-[11px] ' + th.mutedText + '">' +
        '    <span>Серия недозвонов: <strong class="' + (warn ? 'text-rose-500' : 'text-amber-500') + '">' + missed + ' / 5</strong></span>' +
        '    <span>' + (missed >= 5 ? 'Порог достигнут' : ('Ещё ' + (5 - missed) + ' до архива')) + '</span>' +
        '  </div>' +
        '</div>';
    }

    var warnBoxHtml = warn && !st.isArchived
      ? '<div data-testid="missed-warning-box" class="mt-2 p-2.5 rounded-lg border flex flex-col gap-2 ' +
        (th.dark ? 'bg-rose-500/10 border-rose-500/35 text-rose-200' : 'bg-rose-50 border-rose-200 text-rose-800') + '">' +
        '<div class="flex items-start gap-1.5 text-[11px] font-semibold leading-snug"><i data-lucide="alert-triangle" class="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5"></i><span>' + missed + ' недозвона подряд — перенесите объект в архив или назначьте повторный звонок.</span></div>' +
        '<button type="button" data-action="archive-object" class="tap-btn w-full h-7 rounded-md bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-bold flex items-center justify-center gap-1.5 cursor-pointer"><i data-lucide="archive" class="w-3 h-3"></i><span>Перенести в архив</span></button>' +
        '</div>'
      : '';

    var reachedBtnCls = th.dark ? 'bg-emerald-500/15 hover:bg-emerald-500/25 border-emerald-500/35 text-emerald-300' : 'bg-emerald-50 hover:bg-emerald-100 border-emerald-200 text-emerald-800';
    var missedBtnCls = warn
      ? (th.dark ? 'bg-rose-500/20 hover:bg-rose-500/30 border-rose-500/40 text-rose-200' : 'bg-rose-50 hover:bg-rose-100 border-rose-200 text-rose-700')
      : (th.dark ? 'bg-amber-500/15 hover:bg-amber-500/25 border-amber-500/35 text-amber-300' : 'bg-amber-50 hover:bg-amber-100 border-amber-200 text-amber-800');

    return (
      '<div class="space-y-2">' +
      '  <div class="flex items-center justify-between gap-2"><span class="text-[11px] font-bold uppercase tracking-wider ' + th.mutedText + '">Прозвон</span>' + badgeHtml + '</div>' +
      '  <div class="grid grid-cols-2 gap-1.5">' +
      '    <button type="button" data-action="call-reached" class="tap-btn ' + (compact ? 'h-8' : 'h-9') + ' px-2 rounded-lg border text-[11.5px] font-bold transition flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer ' + reachedBtnCls + '"><i data-lucide="phone-call" class="w-3.5 h-3.5 shrink-0"></i><span>Дозвонился</span></button>' +
      '    <button type="button" data-action="call-missed" class="tap-btn ' + (compact ? 'h-8' : 'h-9') + ' px-2 rounded-lg border text-[11.5px] font-bold transition flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer ' + missedBtnCls + '"><i data-lucide="phone-missed" class="w-3.5 h-3.5 shrink-0"></i><span>Недозвон</span></button>' +
      '  </div>' +
      barsHtml + warnBoxHtml +
      '  <div class="flex items-center gap-1.5 text-[11px] ' + th.mutedText + '"><i data-lucide="clock" class="w-3 h-3 shrink-0 opacity-75"></i><span class="truncate">Последний: <strong class="' + th.titleText + '">' + esc(c.lastCalledAt) + '</strong> · ' + esc(c.lastCalledBy) + '</span></div>' +
      '</div>'
    );
  }

  function renderAgentBlock(store, opts) {
    var st = store.getState();
    var data = store.getData();
    var ag = store.getAgent();
    var th = themeClasses(opts);
    var menuItems = data.agents.map(function (a) {
      var active = a.id === ag.id;
      return (
        '<button type="button" data-action="transfer-agent" data-agent="' + esc(a.id) + '" ' +
        'class="w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-left text-xs transition cursor-pointer ' +
        (active ? (th.dark ? 'bg-[#1a2942] text-white' : 'bg-slate-100 text-slate-950') : (th.dark ? 'hover:bg-[#132138] text-slate-300' : 'hover:bg-slate-50 text-slate-700')) + '">' +
        '<span class="min-w-0"><span class="font-bold block truncate">' + esc(a.name) + '</span><span class="text-[11px] ' + th.mutedText + '">' + esc(a.shortRole) + '</span></span>' +
        (active ? '<i data-lucide="check" class="w-3.5 h-3.5 text-emerald-500 shrink-0"></i>' : '') +
        '</button>'
      );
    }).join('');

    return (
      '<div class="relative space-y-2" data-menu-root="true">' +
      '  <div class="flex items-center justify-between gap-2">' +
      '    <span class="text-xs font-bold ' + th.mutedText + '">Ответственный агент</span>' +
      '    <button type="button" data-action="toggle-menu" data-menu="transferOpen" class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-bold border transition cursor-pointer ' +
      (th.dark ? 'border-[#263651] bg-[#111d33] text-[#d4af7a] hover:border-[#d4af7a]/60' : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50') + '">' +
      '    <i data-lucide="arrow-right-left" class="w-3 h-3"></i><span>Передать</span></button>' +
      '  </div>' +
      (st.transferOpen ? '<div class="p-1.5 rounded-xl border space-y-0.5 ' + (th.dark ? 'bg-[#09111f] border-[#263651]' : 'bg-white border-slate-200 shadow-lg') + '">' + menuItems + '</div>' : '') +
      '  <div class="flex items-center gap-2.5 min-w-0">' +
      '    <div class="relative w-9 h-9 rounded-full shrink-0 flex items-center justify-center text-xs font-extrabold ' + (th.dark ? 'bg-[#d4af7a] text-[#070d18]' : 'bg-[#0f172a] text-white') + '">' + esc(ag.initials) + '<span class="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ' + (th.dark ? 'ring-[#0d1728]' : 'ring-white') + '"></span></div>' +
      '    <div class="min-w-0"><div class="text-xs font-bold truncate ' + th.titleText + '">' + esc(ag.name) + '</div><div class="text-[11px] truncate ' + th.mutedText + '">' + esc(ag.shortRole) + '</div></div>' +
      '  </div>' +
      '  <div class="flex items-center justify-between gap-2 pt-0.5"><span class="text-xs font-mono-num font-semibold ' + th.titleText + ' whitespace-nowrap">' + esc(ag.phone) + '</span>' + renderMessengerIcons(ag.phone, opts) + '</div>' +
      '</div>'
    );
  }

  function renderOwnerBlock(store, opts) {
    var st = store.getState();
    var data = store.getData();
    var th = themeClasses(opts);
    var visible = st.showCoOwners ? data.owners : data.owners.slice(0, 1);

    var listHtml = visible.map(function (o) {
      return (
        '<div class="space-y-1.5 ' + (o.isPrimary ? '' : 'pt-2.5 border-t ' + th.divider) + '">' +
        '  <div class="flex items-center justify-between gap-2">' +
        '    <div class="flex items-center gap-2.5 min-w-0">' +
        '      <div class="w-8 h-8 rounded-full shrink-0 flex items-center justify-center text-[11px] font-extrabold ' + (th.dark ? 'bg-[#1a2942] text-[#38a8ff]' : 'bg-blue-50 text-[#043f88]') + '">' + esc(o.initials) + '</div>' +
        '      <div class="min-w-0"><div class="text-xs font-bold truncate ' + th.titleText + '">' + esc(o.name) + '</div><div class="text-[11px] ' + th.mutedText + '">' + esc(o.role) + '</div></div>' +
        '    </div>' +
        '    <button type="button" data-action="copy-text" data-text="' + esc(o.phone) + '" data-msg="Телефон владельца скопирован" class="text-[11px] font-semibold px-2 py-1 rounded-md border transition cursor-pointer ' + (th.dark ? 'border-[#263651] text-slate-300 hover:text-white' : 'border-slate-200 text-slate-600 hover:bg-slate-50') + '">Копия</button>' +
        '  </div>' +
        '  <div class="flex items-center justify-between gap-2"><span class="text-xs font-mono-num font-bold ' + th.titleText + ' whitespace-nowrap">' + esc(o.phone) + '</span>' + renderMessengerIcons(o.phone, opts) + '</div>' +
        '</div>'
      );
    }).join('');

    return (
      '<div class="space-y-2.5">' +
      '  <div class="flex items-center justify-between gap-2"><span class="text-xs font-bold ' + th.mutedText + '">Контакт владельца</span><span class="text-[11px] font-semibold ' + th.mutedText + '">2 контакта</span></div>' +
      listHtml +
      '  <button type="button" data-action="toggle-coowners" class="w-full py-1.5 rounded-lg border border-dashed text-[11px] font-semibold flex items-center justify-center gap-1 transition cursor-pointer ' +
      (th.dark ? 'border-[#263651] text-[#38a8ff] hover:bg-[#111d33]' : 'border-slate-300 text-slate-600 hover:bg-slate-50') + '">' +
      '  <i data-lucide="chevron-down" class="w-3.5 h-3.5 ' + (st.showCoOwners ? 'rotate-180' : '') + ' transition-transform"></i>' +
      '  <span>' + (st.showCoOwners ? 'Скрыть сособственника' : 'Показать сособственника (+1)') + '</span></button>' +
      '</div>'
    );
  }

  function renderViewsWidget(store, opts) {
    var v = store.getData().views;
    var th = themeClasses(opts);
    var max = v.bySource[0].views;
    var bars = v.bySource.map(function (s) {
      return (
        '<div class="flex items-center gap-2">' +
        '  <span class="w-16 text-[11px] font-medium truncate ' + th.mutedText + '">' + esc(s.host) + '</span>' +
        '  <div class="flex-1 h-1.5 rounded-full overflow-hidden ' + (th.dark ? 'bg-slate-800' : 'bg-slate-100') + '">' +
        '    <div class="h-full rounded-full" style="width:' + Math.round((s.views / max) * 100) + '%;background:' + th.accentHex + '"></div>' +
        '  </div>' +
        '  <span class="w-8 text-right text-[11px] font-mono-num font-bold ' + th.titleText + '">' + s.views + '</span>' +
        '</div>'
      );
    }).join('');
    return (
      '<div class="space-y-2.5">' +
      '  <div class="flex items-center justify-between"><span class="text-[11px] font-bold uppercase tracking-wider ' + th.mutedText + ' flex items-center gap-1.5"><i data-lucide="eye" class="w-3.5 h-3.5"></i>Просмотры</span><span class="text-[11px] ' + th.mutedText + '">30д / всего</span></div>' +
      '  <div class="flex items-center justify-between gap-2">' +
      '    <div class="flex items-baseline gap-2"><span class="text-2xl font-extrabold font-mono-num leading-none ' + th.titleText + '">' + v.views30d + '</span><span class="text-xs font-mono-num ' + th.mutedText + '">/ ' + v.totalViews.toLocaleString('ru-RU') + '</span></div>' +
      renderSparkline(v.sparkline, opts) +
      '  </div>' +
      '  <div class="space-y-1.5">' + bars + '</div>' +
      '  <div class="flex items-center gap-3 pt-2 border-t ' + th.divider + ' text-[11px] ' + th.mutedText + '">' +
      '    <span class="inline-flex items-center gap-1"><i data-lucide="smartphone" class="w-3 h-3"></i>Мобильные: <strong class="' + th.titleText + '">74%</strong></span>' +
      '    <span class="inline-flex items-center gap-1"><i data-lucide="monitor" class="w-3 h-3"></i>Десктоп: <strong class="' + th.titleText + '">26%</strong></span>' +
      '  </div>' +
      '</div>'
    );
  }

  function renderInteractiveMap(store, opts) {
    var st = store.getState();
    var loc = store.getData().location;
    var th = themeClasses(opts);
    var allPoi = loc.transportPoi.concat(loc.infraPoi);
    var selected = allPoi[0];
    for (var i = 0; i < allPoi.length; i++) {
      if (allPoi[i].id === st.selectedPoiId) { selected = allPoi[i]; break; }
    }
    var bg = th.dark ? '#0b1424' : '#edf2f7';
    var roadMain = th.dark ? '#1e2c44' : '#ffffff';
    var roadSub = th.dark ? '#162338' : '#e2e8f0';
    var blockFill = th.dark ? '#0f1c31' : '#e5ebf2';
    var parkFill = th.dark ? '#0e2c26' : '#d1fae5';
    var waterFill = th.dark ? '#0f2540' : '#dbeafe';
    var pinColor = th.dark ? '#d4af7a' : th.accentHex;

    var poiPins = allPoi.map(function (p) {
      var isSel = selected && p.id === selected.id;
      var fill = p.kind === 'metro' ? '#e11d48' : (p.kind === 'park' ? '#059669' : '#0284c7');
      return (
        '<g class="arch-map-pin" data-action="select-poi" data-poi="' + esc(p.id) + '">' +
        (isSel ? '<circle cx="' + p.x + '%" cy="' + p.y + '%" r="12" fill="' + fill + '" opacity="0.25"></circle>' : '') +
        '<circle cx="' + p.x + '%" cy="' + p.y + '%" r="' + (isSel ? '7' : '5.5') + '" fill="' + fill + '" stroke="' + (th.dark ? '#070d18' : '#ffffff') + '" stroke-width="2"></circle>' +
        '</g>'
      );
    }).join('');

    return (
      '<div class="arch-map-wrap border ' + th.divider + ' ' + ((opts && opts.heightClass) || 'h-64') + '" style="background:' + bg + '">' +
      '<svg class="w-full h-full block" viewBox="0 0 600 320" preserveAspectRatio="xMidYMid slice" aria-label="Схема района (демо-карта)">' +
      '  <rect width="600" height="320" fill="' + bg + '"/>' +
      '  <path d="M360,210 Q430,190 520,230 L600,260 L600,320 L340,320 Z" fill="' + parkFill + '" opacity="0.9"/>' +
      '  <path d="M480,0 Q520,75 600,95 L600,0 Z" fill="' + waterFill + '" opacity="0.8"/>' +
      '  <rect x="42" y="34" width="110" height="62" rx="8" fill="' + blockFill + '"/>' +
      '  <rect x="190" y="36" width="130" height="58" rx="8" fill="' + blockFill + '"/>' +
      '  <rect x="46" y="132" width="120" height="72" rx="8" fill="' + blockFill + '"/>' +
      '  <rect x="206" y="134" width="118" height="70" rx="8" fill="' + blockFill + '"/>' +
      '  <rect x="364" y="42" width="112" height="68" rx="8" fill="' + blockFill + '"/>' +
      '  <rect x="366" y="140" width="90" height="52" rx="8" fill="' + blockFill + '"/>' +
      '  <path d="M0,114 L600,114" stroke="' + roadMain + '" stroke-width="10"/>' +
      '  <path d="M174,0 L174,320" stroke="' + roadMain + '" stroke-width="9"/>' +
      '  <path d="M342,0 L342,320" stroke="' + roadSub + '" stroke-width="6"/>' +
      '  <path d="M0,224 L410,224" stroke="' + roadSub + '" stroke-width="6"/>' +
      '  <path d="M80,0 L80,320" stroke="' + roadSub + '" stroke-width="4" opacity="0.7"/>' +
      '  <path d="M485,0 L485,220" stroke="' + roadSub + '" stroke-width="5" opacity="0.8"/>' +
      '  <text x="192" y="109" fill="#64748b" font-size="10" font-weight="600" font-family="Manrope, sans-serif">ул. Тестовая Архитектурная</text>' +
      '  <text x="412" y="275" fill="' + (th.dark ? '#34d399' : '#047857') + '" font-size="11" font-weight="700" font-family="Manrope, sans-serif">Центральный сквер</text>' +
      '  <g><circle cx="50%" cy="49%" r="22" fill="' + pinColor + '" opacity="0.18"></circle>' +
      '  <circle cx="50%" cy="49%" r="12" fill="' + pinColor + '" stroke="' + (th.dark ? '#070d18' : '#ffffff') + '" stroke-width="3"></circle>' +
      '  <text x="50%" y="50.5%" text-anchor="middle" fill="' + (th.dark ? '#070d18' : '#ffffff') + '" font-size="8.5" font-weight="800" font-family="JetBrains Mono, monospace">904</text></g>' +
      poiPins +
      '</svg>' +
      '<div class="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-lg text-[10.5px] font-bold backdrop-blur-md border ' +
      (th.dark ? 'bg-[#070d18]/85 border-[#24334d] text-slate-300' : 'bg-white/90 border-slate-200 text-slate-600') + '">Демо-карта · условная локация</div>' +
      (selected
        ? '<div class="absolute bottom-2.5 left-2.5 right-2.5 sm:right-auto sm:min-w-[230px] px-3 py-2 rounded-xl backdrop-blur-md border flex items-center justify-between gap-3 ' +
          (th.dark ? 'bg-[#070d18]/90 border-[#263651] text-slate-100' : 'bg-white/95 border-slate-200 text-slate-900 shadow-sm') + '">' +
          '<div class="min-w-0"><div class="text-xs font-bold truncate">' + esc(selected.name) + '</div><div class="text-[11px] ' + th.mutedText + '">' + esc(selected.dist) + ' · ' + esc(selected.time) + ' пешком</div></div>' +
          '<span class="px-2 py-0.5 rounded-md text-[10.5px] font-mono-num font-bold shrink-0 ' + (th.dark ? 'bg-[#1a2942] text-[#d4af7a]' : 'bg-slate-100 text-slate-700') + '">' + esc(selected.time) + '</span></div>'
        : '') +
      '</div>'
    );
  }

  function renderPoiList(store, opts) {
    var st = store.getState();
    var loc = store.getData().location;
    var th = themeClasses(opts);
    function groupHtml(title, items, iconName) {
      return (
        '<div class="space-y-1.5">' +
        '<div class="text-[11px] font-bold uppercase tracking-wider ' + th.mutedText + ' flex items-center gap-1.5"><i data-lucide="' + iconName + '" class="w-3.5 h-3.5"></i>' + title + '</div>' +
        '<div class="flex flex-wrap gap-1.5">' +
        items.map(function (p) {
          var active = st.selectedPoiId === p.id;
          return (
            '<button type="button" data-action="select-poi" data-poi="' + esc(p.id) + '" ' +
            'class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-[11.5px] font-semibold transition cursor-pointer ' +
            (active ? (th.dark ? 'bg-[#162844] border-[#d4af7a] text-white' : 'bg-slate-900 border-slate-900 text-white') : (th.dark ? 'bg-[#0b1424] border-[#1e293b] text-slate-300 hover:border-slate-600' : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100')) + '">' +
            '<span>' + esc(p.name) + '</span><span class="font-mono-num text-[10.5px] opacity-75">' + esc(p.dist) + '</span></button>'
          );
        }).join('') +
        '</div></div>'
      );
    }
    return '<div class="space-y-3">' + groupHtml('Транспорт', loc.transportPoi, 'train-front') + groupHtml('Инфраструктура', loc.infraPoi, 'map-pin') + '</div>';
  }

  function renderSpecsGroups(store, opts) {
    var st = store.getState();
    var groups = store.getData().getSpecGroups(st.dealMode);
    var th = themeClasses(opts);
    if (opts && opts.tabbed) {
      var activeGroup = groups[0];
      for (var i = 0; i < groups.length; i++) {
        if (groups[i].id === st.specTab) { activeGroup = groups[i]; break; }
      }
      return (
        '<div class="space-y-4">' +
        '  <div class="flex flex-wrap gap-1.5 pb-3 border-b ' + th.divider + '">' +
        groups.map(function (g) {
          var isOn = g.id === activeGroup.id;
          return '<button type="button" data-action="set-spec-tab" data-spectab="' + esc(g.id) + '" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition cursor-pointer ' +
            (isOn ? th.btnPrimary : (th.dark ? 'text-slate-400 hover:bg-[#162540] hover:text-slate-200' : 'text-slate-600 hover:bg-slate-100')) + '"><i data-lucide="' + g.icon + '" class="w-3.5 h-3.5"></i><span>' + esc(g.title) + '</span></button>';
        }).join('') +
        '  </div>' +
        '  <dl class="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-0.5">' +
        activeGroup.items.map(function (it) {
          return '<div class="flex items-baseline justify-between gap-4 py-2 border-b ' + th.divider + '"><dt class="text-xs ' + th.mutedText + '">' + esc(it.label) + '</dt><dd class="text-xs font-bold text-right ' + th.titleText + '">' + esc(it.val) + '</dd></div>';
        }).join('') +
        '  </dl></div>'
      );
    }
    return (
      '<div class="grid grid-cols-1 md:grid-cols-2 gap-5">' +
      groups.map(function (g) {
        return (
          '<div class="' + (opts && opts.flat ? 'space-y-2' : th.subCardCls + ' p-4 space-y-2.5') + '">' +
          '  <div class="flex items-center gap-2 pb-2 border-b ' + th.divider + '"><i data-lucide="' + g.icon + '" class="w-4 h-4 ' + th.accentText + '"></i><h4 class="text-xs font-extrabold uppercase tracking-wider ' + th.titleText + '">' + esc(g.title) + '</h4></div>' +
          '  <dl class="divide-y ' + (th.dark ? 'divide-[#1e293b]/80' : 'divide-slate-200/70') + '">' +
          g.items.map(function (it) {
            return '<div class="flex items-baseline justify-between gap-3 py-1.5"><dt class="text-xs ' + th.mutedText + '">' + esc(it.label) + '</dt><dd class="text-xs font-bold text-right ' + th.titleText + '">' + esc(it.val) + '</dd></div>';
          }).join('') +
          '  </dl></div>'
        );
      }).join('') + '</div>'
    );
  }

  function renderAmenitiesBlock(store, opts) {
    var amenities = store.getData().amenities;
    var th = themeClasses(opts);
    return (
      '<div class="grid grid-cols-1 sm:grid-cols-2 gap-4">' +
      amenities.map(function (g) {
        var isHi = g.tone === 'highlight';
        return (
          '<div class="space-y-2"><div class="text-[11px] font-bold uppercase tracking-wider ' + th.mutedText + '">' + esc(g.group) + '</div>' +
          '<div class="flex flex-wrap gap-1.5">' +
          g.items.map(function (it) {
            var cls = isHi
              ? (th.dark ? 'bg-[#d4af7a]/15 border-[#d4af7a]/35 text-[#f0d9b5]' : 'bg-emerald-50 border-emerald-200 text-emerald-800')
              : (th.dark ? 'bg-[#111d33] border-[#24334d] text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-700');
            return '<span class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-semibold ' + cls + '"><i data-lucide="' + it.icon + '" class="w-3.5 h-3.5 shrink-0"></i><span>' + esc(it.label) + '</span></span>';
          }).join('') + '</div></div>'
        );
      }).join('') + '</div>'
    );
  }

  function renderDocumentsBlock(store, opts) {
    var docs = store.getData().documents;
    var th = themeClasses(opts);
    return (
      '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">' +
      docs.map(function (d) {
        return (
          '<button type="button" data-action="demo-toast" data-msg="Предпросмотр документа (демо): ' + esc(d.title) + '" ' +
          'class="flex items-center justify-between gap-3 p-3 rounded-xl border text-left transition cursor-pointer ' +
          (th.dark ? 'bg-[#111d33] border-[#1e293b] hover:border-[#d4af7a]/50' : 'bg-slate-50/80 border-slate-200 hover:bg-slate-100') + '">' +
          '<div class="flex items-center gap-2.5 min-w-0">' +
          '<span class="w-9 h-9 rounded-lg shrink-0 flex items-center justify-center ' + (th.dark ? 'bg-[#1a2942] text-[#d4af7a]' : 'bg-white border border-slate-200 text-slate-700') + '"><i data-lucide="file-text" class="w-4 h-4"></i></span>' +
          '<div class="min-w-0"><div class="text-xs font-bold truncate ' + th.titleText + '">' + esc(d.title) + '</div><div class="text-[11px] truncate ' + th.mutedText + '">' + esc(d.meta) + '</div></div>' +
          '</div><i data-lucide="external-link" class="w-3.5 h-3.5 shrink-0 ' + th.mutedText + '"></i></button>'
        );
      }).join('') + '</div>'
    );
  }

  function renderComplexPeers(store, opts) {
    var st = store.getState();
    var isSale = st.dealMode === 'sale';
    var peers = store.getData().complexPeers;
    var th = themeClasses(opts);
    return (
      '<div class="space-y-2.5">' +
      peers.map(function (peer) {
        return (
          '<button type="button" data-action="demo-toast" data-msg="Демо-переход к аналогу ' + esc(peer.id) + '" ' +
          'class="w-full p-2.5 rounded-xl border flex items-center gap-3 text-left transition cursor-pointer ' +
          (th.dark ? 'bg-[#111d33] border-[#1e293b] hover:border-[#d4af7a]/50' : 'bg-white border-slate-200 hover:border-slate-300') + '">' +
          '<img src="' + esc(peer.photo) + '" alt="" class="w-16 h-12 rounded-lg object-cover shrink-0 bg-slate-200" />' +
          '<div class="min-w-0 flex-1">' +
          '  <div class="flex items-center gap-1.5"><span class="font-mono-num text-[11px] font-bold ' + th.accentText + '">' + esc(peer.id) + '</span><span class="text-xs font-bold truncate ' + th.titleText + '">' + esc(peer.title) + '</span></div>' +
          '  <div class="text-[11px] ' + th.mutedText + ' flex items-center gap-2 mt-0.5"><span class="font-mono-num">' + esc(isSale ? peer.m2Sale : peer.m2Rent) + '</span><span>·</span><span>' + esc(peer.status) + '</span></div>' +
          '</div>' +
          '<div class="text-right shrink-0">' +
          '  <div class="text-xs font-extrabold font-mono-num ' + th.titleText + '">' + esc(isSale ? peer.priceSale : peer.priceRent) + '</div>' +
          '  <div class="text-[10.5px] font-mono-num font-bold ' + ((isSale ? peer.deltaSale : peer.deltaRent).charAt(0) === '+' ? (th.dark ? 'text-emerald-300' : 'text-emerald-700') : (th.dark ? 'text-amber-300' : 'text-amber-700')) + '">' + esc(isSale ? peer.deltaSale : peer.deltaRent) + '</div>' +
          '</div></button>'
        );
      }).join('') + '</div>'
    );
  }

  function renderAuditFooter(store, opts) {
    var a = store.getData().audit;
    var th = themeClasses(opts);
    return (
      '<div class="pt-3 border-t ' + th.divider + ' flex flex-wrap items-center justify-between gap-2 text-[11.5px] ' + th.mutedText + '">' +
      '  <div class="flex flex-wrap items-center gap-2"><i data-lucide="user-check" class="w-3.5 h-3.5 shrink-0"></i><span>Создал в CRM: <strong class="' + th.titleText + '">' + esc(a.createdBy) + '</strong></span><span class="opacity-40">·</span><span class="px-2 py-0.5 rounded-md font-semibold text-[11px] ' + (th.dark ? 'bg-[#162540] text-[#38a8ff]' : 'bg-slate-100 text-slate-700') + '">Передано другому агенту</span></div>' +
      '  <div class="flex items-center gap-3 font-mono-num"><span>Добавлено: ' + esc(a.createdAt) + '</span><span class="font-bold ' + th.titleText + '">' + esc(a.objectNumber) + '</span></div>' +
      '</div>'
    );
  }

  /* =====================================================================
     UPGRADED ЛЕНТА / СТРІЧКА (v2)
     ===================================================================== */
  function eventIcon(type) {
    if (type === 'CALL') return 'phone-call';
    if (type === 'PORTAL') return 'message-square-text';
    if (type === 'CHANGE') return 'git-commit-horizontal';
    if (type === 'SHOWING') return 'camera';
    if (type === 'OFFER') return 'badge-dollar-sign';
    return 'sticky-note';
  }

  function renderFeedTab(store, opts) {
    var st = store.getState();
    var data = store.getData();
    var th = themeClasses(opts);
    var compact = !!(opts && opts.compact);

    var counts = { ALL: st.feed.length, CALL: 0, COMMENT: 0, CHANGE: 0, PORTAL: 0 };
    st.feed.forEach(function (ev) { if (counts[ev.type] != null) counts[ev.type]++; });

    var filters = [
      { id: 'ALL', label: 'Все', count: counts.ALL },
      { id: 'CALL', label: 'Звонки', count: counts.CALL },
      { id: 'COMMENT', label: 'Заметки', count: counts.COMMENT },
      { id: 'CHANGE', label: 'Изменения', count: counts.CHANGE },
      { id: 'PORTAL', label: 'Портал', count: counts.PORTAL }
    ];

    var noteTypes = [
      { id: 'COMMENT', label: 'Заметка', icon: 'sticky-note' },
      { id: 'CALL', label: 'Звонок', icon: 'phone-call' },
      { id: 'SHOWING', label: 'Показ', icon: 'eye' },
      { id: 'OFFER', label: 'Офер', icon: 'badge-dollar-sign' }
    ];

    var filtered = st.feed.filter(function (ev) {
      return st.feedFilter === 'ALL' || ev.type === st.feedFilter;
    });

    function renderEventCard(ev) {
      var badgeCls = toneBadgeStyles(ev.tone, th.dark);
      var diffHtml = '';
      if (ev.priceDiff) {
        diffHtml =
          '<div class="inline-flex flex-wrap items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-mono-num ' +
          (th.dark ? 'bg-[#09111f] border-[#24334d]' : 'bg-white border-slate-200') + '">' +
          '<span class="line-through opacity-55">' + esc(ev.priceDiff.from) + '</span>' +
          '<i data-lucide="arrow-right" class="w-3.5 h-3.5 opacity-60"></i>' +
          '<strong class="' + th.titleText + '">' + esc(ev.priceDiff.to) + '</strong>' +
          '<span class="px-1.5 py-0.5 rounded text-[10.5px] font-bold ' + toneBadgeStyles('emerald', th.dark) + '">' + esc(ev.priceDiff.pct) + '</span>' +
          '</div>';
      }
      if (ev.stageDiff) {
        diffHtml =
          '<div class="inline-flex flex-wrap items-center gap-1.5 text-[11px] font-bold">' +
          '<span class="px-2 py-0.5 rounded-md border ' + (th.dark ? 'bg-[#09111f] border-[#24334d] text-slate-300' : 'bg-white border-slate-200 text-slate-600') + '">' + esc(ev.stageDiff.from) + '</span>' +
          '<i data-lucide="arrow-right" class="w-3.5 h-3.5 opacity-55"></i>' +
          '<span class="px-2 py-0.5 rounded-md border ' + toneBadgeStyles(ev.tone, th.dark) + '">' + esc(ev.stageDiff.to) + '</span>' +
          '</div>';
      }

      var photosHtml = '';
      if (ev.photoIndices && ev.photoIndices.length) {
        photosHtml =
          '<div class="flex items-center gap-1.5 pt-1">' +
          ev.photoIndices.map(function (idx) {
            var p = data.photos[idx];
            if (!p) return '';
            return '<button type="button" data-action="open-lightbox" data-idx="' + idx + '" class="w-16 h-11 rounded-lg overflow-hidden border ' + th.divider + ' cursor-zoom-in hover:opacity-90 transition"><img src="' + esc(p.url) + '" alt="" class="w-full h-full object-cover" /></button>';
          }).join('') +
          '</div>';
      }

      var portalHtml = '';
      if (ev.type === 'PORTAL' && ev.canReply) {
        var draft = (st.replyDrafts && st.replyDrafts[ev.id]) || '';
        portalHtml =
          '<div class="mt-2 pt-2 border-t ' + th.divider + ' space-y-2">' +
          (ev.replied
            ? '<div class="ml-4 p-2.5 rounded-xl rounded-tr-sm border text-xs ' + (th.dark ? 'bg-[#0f2540] border-sky-500/30 text-sky-100' : 'bg-blue-50 border-blue-200 text-blue-950') + '">' +
              '<div class="text-[10.5px] font-bold opacity-70 mb-0.5 flex items-center gap-1"><i data-lucide="check-check" class="w-3 h-3"></i>Вы ответили</div>' +
              '<div>' + esc(ev.replyText) + '</div></div>'
            : '<form data-action="reply-inquiry-form" data-event="' + esc(ev.id) + '" class="flex ' + (compact ? 'flex-col' : 'flex-col sm:flex-row') + ' gap-1.5">' +
              '<input type="text" name="reply" data-reply-input="' + esc(ev.id) + '" value="' + esc(draft) + '" placeholder="Быстрый ответ клиенту…" ' +
              'class="flex-1 h-8 rounded-lg px-2.5 text-xs ' + th.inputCls + '" />' +
              '<button type="submit" class="tap-btn h-8 px-3 rounded-lg text-[11.5px] font-bold shrink-0 inline-flex items-center justify-center gap-1 cursor-pointer ' + th.btnPrimary + '"><i data-lucide="send" class="w-3 h-3"></i><span>Ответить</span></button>' +
              '</form>') +
          '</div>';
      }

      return (
        '<article class="relative pl-8 pb-4 border-l ' + th.divider + ' last:pb-1">' +
        '  <span class="absolute -left-[13px] top-0.5 w-6 h-6 rounded-full border flex items-center justify-center ' + badgeCls + ' shadow-sm">' +
        '    <i data-lucide="' + eventIcon(ev.type) + '" class="w-3.5 h-3.5"></i>' +
        '  </span>' +
        '  <div class="' + (compact ? 'pb-3 border-b ' + th.divider + ' space-y-1.5' : th.subCardCls + ' p-3.5 space-y-2') + '">' +
        '    <div class="flex flex-wrap items-center justify-between gap-2">' +
        '      <span class="text-xs font-extrabold ' + th.titleText + '">' + esc(ev.title) + '</span>' +
        '      <span class="text-[11px] font-mono-num ' + th.mutedText + '">' + esc(ev.time) + '</span>' +
        '    </div>' +
        (ev.type === 'PORTAL'
          ? '<p class="text-xs leading-relaxed p-2.5 rounded-xl rounded-tl-sm border ' + (th.dark ? 'bg-[#09111f] border-[#24334d] text-slate-200' : 'bg-white border-slate-200 text-slate-800') + '">' + esc(ev.desc) + '</p>'
          : '<p class="text-xs leading-relaxed ' + th.bodyText + '">' + esc(ev.desc) + '</p>') +
        diffHtml + photosHtml + portalHtml +
        '    <div class="flex items-center justify-between gap-2 pt-0.5 text-[11px] ' + th.mutedText + '">' +
        '      <span class="font-semibold">' + esc(ev.author) + '</span>' +
        '    </div>' +
        '  </div>' +
        '</article>'
      );
    }

    var todayEvents = filtered.filter(function (e) { return e.dayGroup === 'Сегодня'; });
    var earlierEvents = filtered.filter(function (e) { return e.dayGroup !== 'Сегодня'; });

    var timelineHtml = filtered.length
      ? (todayEvents.length
          ? '<div class="space-y-2"><div class="text-[10.5px] font-extrabold uppercase tracking-wider ' + th.mutedText + '">Сегодня</div><div class="pl-3">' + todayEvents.map(renderEventCard).join('') + '</div></div>'
          : '') +
        (earlierEvents.length
          ? '<div class="space-y-2 ' + (todayEvents.length ? 'pt-2' : '') + '"><div class="text-[10.5px] font-extrabold uppercase tracking-wider ' + th.mutedText + '">Ранее</div><div class="pl-3">' + earlierEvents.map(renderEventCard).join('') + '</div></div>'
          : '')
      : '<div class="py-10 text-center text-xs ' + th.mutedText + '">Событий в этой категории пока нет.</div>';

    return (
      '<div class="space-y-4">' +
      '  <form data-action="submit-comment" class="' + (compact ? 'space-y-2' : th.subCardCls + ' p-3.5 space-y-2.5') + '">' +
      '    <div class="flex flex-wrap items-center justify-between gap-2">' +
      '      <div class="flex flex-wrap gap-1">' +
      noteTypes.map(function (nt) {
        var on = st.commentType === nt.id;
        return '<button type="button" data-action="set-comment-type-pill" data-type="' + nt.id + '" class="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer ' +
          (on ? th.btnPrimary + ' border-transparent' : (th.dark ? 'border-[#24334d] text-slate-400 hover:text-white' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-100')) + '">' +
          '<i data-lucide="' + nt.icon + '" class="w-3 h-3"></i><span>' + nt.label + '</span></button>';
      }).join('') +
      '      </div>' +
      '    </div>' +
      '    <textarea name="comment" rows="' + (compact ? '2' : '2') + '" placeholder="Зафиксируйте результат звонка, показа или важную заметку…"' +
      '     class="w-full rounded-xl px-3 py-2 text-xs resize-none transition ' + th.inputCls + '">' + esc(st.commentDraft) + '</textarea>' +
      '    <div class="flex flex-wrap items-center justify-between gap-2">' +
      '      <div class="flex flex-wrap gap-1">' +
      data.quickNoteTemplates.slice(0, compact ? 2 : 4).map(function (tpl) {
        return '<button type="button" data-action="apply-quick-note" data-tpl="' + esc(tpl) + '" class="px-2 py-1 rounded-md text-[10.5px] font-semibold border transition cursor-pointer ' +
          (th.dark ? 'bg-[#09111f] border-[#24334d] text-slate-300 hover:border-[#d4af7a]' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-100') + '">+ ' + esc(tpl.slice(0, 26)) + (tpl.length > 26 ? '…' : '') + '</button>';
      }).join('') +
      '      </div>' +
      '      <button type="submit" class="tap-btn inline-flex items-center gap-1.5 h-8 px-3.5 rounded-lg text-xs font-bold shrink-0 cursor-pointer ' + th.btnPrimary + '"><i data-lucide="send" class="w-3.5 h-3.5"></i><span>Добавить</span></button>' +
      '    </div>' +
      '  </form>' +

      '  <div class="flex flex-wrap gap-1.5">' +
      filters.map(function (f) {
        var on = st.feedFilter === f.id;
        return '<button type="button" data-action="set-feed-filter" data-filter="' + f.id + '" class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer ' +
          (on ? th.btnPrimary + ' border-transparent' : (th.dark ? 'border-[#1e293b] text-slate-400 hover:text-slate-200' : 'border-slate-200 text-slate-600 hover:bg-slate-50')) + '">' +
          '<span>' + esc(f.label) + '</span><span class="font-mono-num text-[10px] opacity-75">' + f.count + '</span></button>';
      }).join('') +
      '  </div>' +

      '  <div class="space-y-4 pt-1">' + timelineHtml + '</div>' +
      '</div>'
    );
  }

  /* =====================================================================
     UPGRADED СВЯЗИ / ЗВ'ЯЗКИ (v2)
     ===================================================================== */
  function renderRelationsTab(store, opts) {
    var st = store.getState();
    var isSale = st.dealMode === 'sale';
    var data = store.getData();
    var th = themeClasses(opts);
    var rf = st.relationsFilter || 'ALL';
    var openTasks = st.tasks.filter(function (t) { return !t.done; }).length;

    var pills = [
      { id: 'ALL', label: 'Все', count: st.deals.length + st.leads.length + openTasks + st.proposals.length },
      { id: 'DEALS', label: 'Сделки', count: st.deals.length },
      { id: 'LEADS', label: 'Заявки', count: st.leads.length },
      { id: 'TASKS', label: 'Задачи', count: openTasks },
      { id: 'PROPOSALS', label: 'Предложения', count: st.proposals.length }
    ];

    function show(key) { return rf === 'ALL' || rf === key; }

    var dealsHtml = show('DEALS')
      ? '<section class="space-y-2.5">' +
        '  <div class="flex items-center justify-between gap-2">' +
        '    <h4 class="text-xs font-extrabold uppercase tracking-wider ' + th.titleText + ' flex items-center gap-1.5"><i data-lucide="handshake" class="w-4 h-4 ' + th.accentText + '"></i>Активная сделка</h4>' +
        '    <button type="button" data-action="demo-toast" data-msg="Открыта форма создания сделки (демо)" class="text-xs font-bold ' + th.accentText + ' hover:underline cursor-pointer">+ Новая сделка</button>' +
        '  </div>' +
        st.deals.map(function (d) {
          var stepsHtml = d.pipelineSteps.map(function (label, idx) {
            var done = idx < d.stepIndex;
            var cur = idx === d.stepIndex;
            return (
              '<div class="flex-1 min-w-[54px] space-y-1">' +
              '  <div class="h-1.5 rounded-full transition-colors" style="background:' + (done || cur ? th.accentHex : (th.dark ? '#1e293b' : '#e2e8f0')) + ';opacity:' + (done ? '0.5' : '1') + '"></div>' +
              '  <div class="text-[10.5px] font-bold truncate ' + (cur ? th.titleText : th.mutedText) + '">' + esc(label) + '</div>' +
              '</div>'
            );
          }).join('');
          return (
            '<div class="' + th.subCardCls + ' p-4 space-y-3.5">' +
            '  <div class="flex flex-wrap items-start justify-between gap-3">' +
            '    <div class="space-y-1">' +
            '      <div class="flex flex-wrap items-center gap-2">' +
            '        <span class="font-mono-num text-[11px] font-bold px-2 py-0.5 rounded-md border ' + toneBadgeStyles('blue', th.dark) + '">#' + esc(d.id) + '</span>' +
            '        <span class="text-sm font-extrabold ' + th.titleText + '">' + esc(isSale ? d.titleSale : d.title) + '</span>' +
            '      </div>' +
            '      <div class="text-[11.5px] ' + th.mutedText + ' flex flex-wrap items-center gap-2"><span class="inline-flex items-center gap-1"><i data-lucide="calendar" class="w-3 h-3"></i>' + esc(d.nextStep) + '</span><span>·</span><span>' + esc(d.agent) + '</span></div>' +
            '    </div>' +
            '    <div class="flex items-center gap-3">' +
            '      <span class="text-base font-extrabold font-mono-num ' + th.titleText + '">' + esc(isSale ? d.amountSale : d.amountRent) + '</span>' +
            '      <button type="button" data-action="advance-deal" data-deal="' + esc(d.id) + '" class="tap-btn h-8 px-3 rounded-lg text-[11.5px] font-bold inline-flex items-center gap-1 cursor-pointer ' + th.btnPrimary + '"><span>След. этап</span><i data-lucide="arrow-right" class="w-3.5 h-3.5"></i></button>' +
            '    </div>' +
            '  </div>' +
            '  <div class="flex items-start gap-1.5 overflow-x-auto no-scrollbar">' + stepsHtml + '</div>' +
            '</div>'
          );
        }).join('') +
        '</section>'
      : '';

    var leadsHtml = show('LEADS')
      ? '<section class="space-y-2.5">' +
        '  <div class="flex items-center justify-between gap-2">' +
        '    <h4 class="text-xs font-extrabold uppercase tracking-wider ' + th.titleText + ' flex items-center gap-1.5"><i data-lucide="sparkles" class="w-4 h-4 ' + th.accentText + '"></i>Подходящие заявки (' + st.leads.length + ')</h4>' +
        '    <span class="text-[11px] ' + th.mutedText + '">Автоподбор по бюджету и району</span>' +
        '  </div>' +
        '  <div class="grid grid-cols-1 gap-3">' +
        st.leads.map(function (l) {
          return (
            '<div class="' + th.subCardCls + ' p-3.5 flex flex-col sm:flex-row sm:items-center gap-3.5">' +
            '  <div class="flex items-center gap-3 min-w-0 flex-1">' +
            renderMatchRing(l.match, opts) +
            '    <div class="min-w-0 flex-1 space-y-1">' +
            '      <div class="flex flex-wrap items-center gap-2">' +
            '        <span class="text-xs font-extrabold ' + th.titleText + '">' + esc(l.name) + '</span>' +
            '        <span class="px-2 py-0.5 rounded-full text-[10.5px] font-bold border ' + toneBadgeStyles(l.statusTone, th.dark) + '">' + esc(l.status) + '</span>' +
            '        <span class="text-xs font-mono-num font-bold ' + th.titleText + '">' + esc(isSale ? l.budgetSale : l.budget) + '</span>' +
            '      </div>' +
            '      <p class="text-[11.5px] ' + th.mutedText + ' truncate">' + esc(l.note) + ' · <span class="font-mono-num">' + esc(l.phone) + '</span></p>' +
            '      <div class="flex flex-wrap gap-1">' +
            l.matchTags.map(function (tag) {
              return '<span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10.5px] font-semibold border ' + (th.dark ? 'bg-[#09111f] border-[#24334d] text-emerald-300' : 'bg-white border-slate-200 text-emerald-700') + '"><i data-lucide="check" class="w-2.5 h-2.5"></i>' + esc(tag) + '</span>';
            }).join('') +
            '      </div>' +
            '    </div>' +
            '  </div>' +
            '  <div class="flex flex-wrap sm:flex-col lg:flex-row gap-1.5 shrink-0">' +
            (l.id === 'ld1'
              ? '    <button type="button" data-action="open-lead-from-property" data-testid="jump-to-lead-312" class="tap-btn h-8 px-2.5 rounded-lg border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-[11px] font-bold inline-flex items-center justify-center gap-1 cursor-pointer"><i data-lucide="arrow-up-right" class="w-3 h-3"></i><span>Заявка #312</span></button>'
              : '') +
            '    <button type="button" data-action="send-lead-pres" data-lead="' + esc(l.id) + '" class="tap-btn h-8 px-2.5 rounded-lg border text-[11px] font-bold inline-flex items-center justify-center gap-1 cursor-pointer ' +
            (th.dark ? 'border-[#263651] bg-[#09111f] text-slate-200 hover:border-[#d4af7a]' : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100') + '"><i data-lucide="file-text" class="w-3 h-3"></i><span>' + (l.sentPres ? 'Ещё PDF' : 'Отпр. PDF') + '</span></button>' +
            '    <button type="button" data-action="schedule-lead-showing" data-lead="' + esc(l.id) + '" class="tap-btn h-8 px-2.5 rounded-lg text-[11px] font-bold inline-flex items-center justify-center gap-1 cursor-pointer ' + th.btnPrimary + '"><i data-lucide="calendar-plus" class="w-3 h-3"></i><span>' + (l.showingScheduled ? 'Показ ✓' : 'Показ') + '</span></button>' +
            '    <button type="button" data-action="demo-toast" data-msg="Демо-звонок клиенту ' + esc(l.name) + '" aria-label="Позвонить" class="tap-btn h-8 w-8 rounded-lg border flex items-center justify-center cursor-pointer ' + (th.dark ? 'border-[#263651] bg-[#09111f] text-emerald-300' : 'border-slate-200 bg-white text-emerald-700 hover:bg-emerald-50') + '"><i data-lucide="phone" class="w-3.5 h-3.5"></i></button>' +
            '  </div>' +
            '</div>'
          );
        }).join('') +
        '  </div>' +
        '</section>'
      : '';

    var tasksAndProposals = (show('TASKS') || show('PROPOSALS'))
      ? '<div class="grid grid-cols-1 md:grid-cols-2 gap-5">' +
        (show('TASKS')
          ? '<section class="space-y-2.5">' +
            '  <h4 class="text-xs font-extrabold uppercase tracking-wider ' + th.titleText + ' flex items-center gap-1.5"><i data-lucide="check-square" class="w-4 h-4 ' + th.accentText + '"></i>Задачи (' + openTasks + ' активных)</h4>' +
            '  <form data-action="add-task-form" class="flex gap-1.5">' +
            '    <input type="text" name="taskTitle" data-task-input="true" value="' + esc(st.taskDraft) + '" placeholder="Новая задача по объекту…" class="flex-1 h-8 rounded-lg px-2.5 text-xs ' + th.inputCls + '" />' +
            '    <button type="submit" class="tap-btn h-8 px-3 rounded-lg text-xs font-bold shrink-0 cursor-pointer ' + th.btnPrimary + '">+</button>' +
            '  </form>' +
            '  <div class="space-y-2">' +
            st.tasks.map(function (tk) {
              return (
                '<button type="button" data-action="toggle-task" data-task="' + esc(tk.id) + '" class="w-full ' + th.subCardCls + ' p-3 flex items-start gap-2.5 text-left transition cursor-pointer">' +
                '<span class="w-4 h-4 mt-0.5 rounded border shrink-0 flex items-center justify-center ' + (tk.done ? 'bg-emerald-500 border-emerald-500 text-white' : (th.dark ? 'border-slate-600' : 'border-slate-300 bg-white')) + '">' + (tk.done ? '<i data-lucide="check" class="w-3 h-3"></i>' : '') + '</span>' +
                '<span class="min-w-0 flex-1"><span class="text-xs font-bold block ' + (tk.done ? 'line-through opacity-55 ' : '') + th.titleText + '">' + esc(tk.title) + '</span>' +
                '<span class="text-[11px] ' + th.mutedText + ' flex items-center gap-1.5 mt-0.5"><span>' + esc(tk.due) + '</span>' + (tk.priority === 'high' && !tk.done ? '<span class="px-1.5 py-0.2 rounded text-[10px] font-bold ' + toneBadgeStyles('rose', th.dark) + '">Важно</span>' : '') + '</span></span></button>'
              );
            }).join('') +
            '  </div></section>'
          : '') +
        (show('PROPOSALS')
          ? '<section class="space-y-2.5">' +
            '  <h4 class="text-xs font-extrabold uppercase tracking-wider ' + th.titleText + ' flex items-center gap-1.5"><i data-lucide="send" class="w-4 h-4 ' + th.accentText + '"></i>Предложения (' + st.proposals.length + ')</h4>' +
            '  <div class="space-y-2">' +
            st.proposals.map(function (pr) {
              return (
                '<div class="' + th.subCardCls + ' p-3 space-y-2">' +
                '  <div class="flex items-center justify-between gap-2">' +
                '    <div class="min-w-0"><div class="text-xs font-bold truncate ' + th.titleText + '">' + esc(pr.lead) + '</div><div class="text-[11px] ' + th.mutedText + '">' + esc(pr.channel) + ' · ' + esc(pr.time) + '</div></div>' +
                '    <span class="px-2 py-0.5 rounded-full text-[10.5px] font-bold border shrink-0 ' + toneBadgeStyles(pr.tone, th.dark) + '">' + esc(pr.status) + '</span>' +
                '  </div>' +
                '  <div class="flex flex-wrap gap-1 pt-1.5 border-t ' + th.divider + '">' +
                [{ l: 'Заинтересован', t: 'emerald' }, { l: 'Думает', t: 'blue' }, { l: 'Отказ', t: 'rose' }].map(function (opt) {
                  return '<button type="button" data-action="set-proposal-status" data-prop="' + esc(pr.id) + '" data-status="' + opt.l + '" data-tone="' + opt.t + '" class="px-2 py-0.5 rounded text-[10.5px] font-semibold border cursor-pointer ' +
                    (pr.status === opt.l ? toneBadgeStyles(opt.t, th.dark) : (th.dark ? 'border-[#24334d] text-slate-400 hover:text-white' : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-100')) + '">' + opt.l + '</button>';
                }).join('') +
                '  </div></div>'
              );
            }).join('') +
            '  </div></section>'
          : '') +
        '</div>'
      : '';

    var peersHtml = show('PEERS')
      ? '<section class="space-y-2.5"><h4 class="text-xs font-extrabold uppercase tracking-wider ' + th.titleText + ' flex items-center gap-1.5"><i data-lucide="building-2" class="w-4 h-4 ' + th.accentText + '"></i>Аналоги в ЖК «Парковый Квартал»</h4>' + renderComplexPeers(store, opts) + '</section>'
      : '';

    var docsHtml = show('DOCS')
      ? '<section class="space-y-2.5"><h4 class="text-xs font-extrabold uppercase tracking-wider ' + th.titleText + ' flex items-center gap-1.5"><i data-lucide="folder-check" class="w-4 h-4 ' + th.accentText + '"></i>Документы собственности</h4>' + renderDocumentsBlock(store, opts) + '</section>'
      : '';

    return (
      '<div class="space-y-5">' +
      '  <div class="flex flex-wrap gap-1.5 pb-3 border-b ' + th.divider + '">' +
      pills.map(function (p) {
        var on = rf === p.id;
        return '<button type="button" data-action="set-relations-filter" data-filter="' + p.id + '" class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11.5px] font-bold border transition cursor-pointer ' +
          (on ? th.btnPrimary + ' border-transparent' : (th.dark ? 'border-[#1e293b] text-slate-400 hover:text-white' : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50')) + '">' +
          '<span>' + p.label + '</span><span class="font-mono-num text-[10.5px] opacity-75">' + p.count + '</span></button>';
      }).join('') +
      '  </div>' +
      dealsHtml + leadsHtml + tasksAndProposals +
      '</div>'
    );
  }

  /* =====================================================================
     UPGRADED ПРЕЗЕНТАЦИЯ (v2)
     ===================================================================== */
  function renderPresentationTab(store, opts) {
    var st = store.getState();
    var data = store.getData();
    var deal = store.getDeal();
    var ag = store.getAgent();
    var th = themeClasses(opts);
    var pTheme = st.pres.theme || 'light';
    var selPhotos = data.photos.filter(function (p) { return st.pres.photoIds.indexOf(p.id) !== -1; });
    if (!selPhotos.length) selPhotos = [data.photos[0]];

    var pdfBoxCls = pTheme === 'dark'
      ? 'bg-[#0b1322] text-slate-100 border-[#24334d]'
      : pTheme === 'minimal'
      ? 'bg-[#fafafa] text-slate-900 border-slate-300'
      : 'bg-white text-slate-900 border-slate-200';

    return (
      '<div class="grid grid-cols-1 lg:grid-cols-5 gap-6">' +
      '  <div class="lg:col-span-3 space-y-4">' +
      '    <div class="space-y-1.5">' +
      '      <label class="block text-[11px] font-bold uppercase tracking-wider ' + th.mutedText + '">Тема PDF-досье</label>' +
      '      <div class="grid grid-cols-3 gap-2">' +
      [{ id: 'light', l: 'Классика' }, { id: 'dark', l: 'Тёмный люкс' }, { id: 'minimal', l: 'Минимал' }].map(function (tm) {
        var on = pTheme === tm.id;
        return '<button type="button" data-action="set-pres-theme" data-theme="' + tm.id + '" class="h-9 rounded-lg border text-xs font-bold cursor-pointer transition ' +
          (on ? th.btnPrimary + ' border-transparent' : (th.dark ? 'border-[#24334d] text-slate-300' : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50')) + '">' + tm.l + '</button>';
      }).join('') +
      '      </div>' +
      '    </div>' +

      '    <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">' +
      '      <div><label class="block text-[11px] font-bold uppercase tracking-wider ' + th.mutedText + ' mb-1">Контакты</label><select data-action="pres-select" data-field="showContacts" class="w-full h-9 rounded-lg px-2.5 text-xs font-semibold ' + th.inputCls + '"><option value="AGENT"' + (st.pres.showContacts === 'AGENT' ? ' selected' : '') + '>Агент</option><option value="NONE"' + (st.pres.showContacts === 'NONE' ? ' selected' : '') + '>Скрыть</option></select></div>' +
      '      <div><label class="block text-[11px] font-bold uppercase tracking-wider ' + th.mutedText + ' mb-1">Адрес</label><select data-action="pres-select" data-field="showAddress" class="w-full h-9 rounded-lg px-2.5 text-xs font-semibold ' + th.inputCls + '"><option value="YES"' + (st.pres.showAddress === 'YES' ? ' selected' : '') + '>Показывать</option><option value="NO"' + (st.pres.showAddress === 'NO' ? ' selected' : '') + '>Скрыть улицу</option></select></div>' +
      '      <div><label class="block text-[11px] font-bold uppercase tracking-wider ' + th.mutedText + ' mb-1">Водяной знак</label><select data-action="pres-select" data-field="watermarks" class="w-full h-9 rounded-lg px-2.5 text-xs font-semibold ' + th.inputCls + '"><option value="YES"' + (st.pres.watermarks === 'YES' ? ' selected' : '') + '>Включён</option><option value="NO"' + (st.pres.watermarks === 'NO' ? ' selected' : '') + '>Без знака</option></select></div>' +
      '    </div>' +

      '    <div class="space-y-1.5">' +
      '      <label class="block text-[11px] font-bold uppercase tracking-wider ' + th.mutedText + '">Фотографии в PDF (' + selPhotos.length + ')</label>' +
      '      <div class="grid grid-cols-6 gap-2">' +
      data.photos.map(function (p) {
        var picked = st.pres.photoIds.indexOf(p.id) !== -1;
        return '<button type="button" data-action="toggle-pres-photo" data-photo="' + p.id + '" class="relative aspect-[4/3] rounded-lg overflow-hidden border-2 transition cursor-pointer ' +
          (picked ? 'border-emerald-500' : 'border-transparent opacity-45 hover:opacity-80') + '">' +
          '<img src="' + esc(p.url) + '" alt="" class="w-full h-full object-cover" />' +
          (picked ? '<span class="absolute top-1 right-1 w-4 h-4 rounded-full bg-emerald-500 text-white flex items-center justify-center"><i data-lucide="check" class="w-2.5 h-2.5"></i></span>' : '') +
          '</button>';
      }).join('') +
      '      </div>' +
      '    </div>' +

      '    <div><label class="block text-[11px] font-bold uppercase tracking-wider ' + th.mutedText + ' mb-1">Заголовок в PDF</label><input type="text" data-pres-input="title" value="' + esc(st.pres.title) + '" class="w-full h-9 rounded-lg px-3 text-xs font-semibold ' + th.inputCls + '" /></div>' +
      '    <div><label class="block text-[11px] font-bold uppercase tracking-wider ' + th.mutedText + ' mb-1">Описание для клиента</label><textarea data-pres-input="description" rows="3" class="w-full rounded-lg px-3 py-2 text-xs leading-relaxed ' + th.inputCls + '">' + esc(st.pres.description) + '</textarea></div>' +
      '    <div class="flex flex-wrap gap-2"><button type="button" data-action="demo-toast" data-msg="PDF-презентация (' + pTheme + ') собрана (демо)" class="tap-btn h-9 px-4 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ' + th.btnPrimary + '"><i data-lucide="download" class="w-3.5 h-3.5"></i><span>Скачать PDF</span></button><button type="button" data-action="copy-link" class="tap-btn h-9 px-4 rounded-lg text-xs font-bold border inline-flex items-center gap-1.5 cursor-pointer ' + (th.dark ? 'border-[#263651] text-slate-200 hover:bg-[#111d33]' : 'border-slate-300 text-slate-700 hover:bg-slate-50') + '"><i data-lucide="share-2" class="w-3.5 h-3.5"></i><span>Скопировать ссылку</span></button></div>' +
      '  </div>' +

      '  <div class="lg:col-span-2">' +
      '    <div class="rounded-xl border shadow-lg overflow-hidden ' + pdfBoxCls + '">' +
      '      <div class="relative aspect-[16/10] bg-slate-200">' +
      '        <img src="' + esc(selPhotos[0].url) + '" alt="" class="w-full h-full object-cover" />' +
      (st.pres.watermarks === 'YES' ? '<div class="absolute inset-0 flex items-center justify-center pointer-events-none"><span class="text-white/55 font-extrabold tracking-[0.25em] text-lg uppercase -rotate-12 drop-shadow">DEMO AGENCY</span></div>' : '') +
      '        <span class="absolute top-2 left-2 px-2 py-0.5 rounded bg-slate-950/75 text-white text-[10px] font-bold">A4 PDF · ' + esc(pTheme.toUpperCase()) + '</span>' +
      '        <span class="absolute bottom-2 left-2 px-2.5 py-1 rounded-md text-xs font-extrabold font-mono-num ' + (pTheme === 'dark' ? 'bg-[#d4af7a] text-[#070d18]' : 'bg-[#043f88] text-white') + '">' + esc(deal.priceMain) + '</span>' +
      '      </div>' +
      (selPhotos.length > 1
        ? '<div class="grid grid-cols-3 gap-1 p-1.5">' + selPhotos.slice(1, 4).map(function (p) { return '<img src="' + esc(p.url) + '" alt="" class="aspect-[4/3] w-full rounded object-cover" />'; }).join('') + '</div>'
        : '') +
      '      <div class="p-3.5 space-y-2">' +
      '        <div data-pres-preview="title" class="text-xs font-extrabold leading-snug">' + esc(st.pres.title) + '</div>' +
      '        <div class="text-[11px] opacity-70 flex items-center gap-1"><i data-lucide="map-pin" class="w-3 h-3 shrink-0"></i><span>' + esc(st.pres.showAddress === 'YES' ? data.location.compactAddress : 'Киев, Печерский р-н (адрес по запросу)') + '</span></div>' +
      '        <div class="flex items-center gap-2 text-[10.5px] font-mono-num font-bold opacity-80"><span>2 комн</span><span>·</span><span>64 м²</span><span>·</span><span>9/18 эт</span></div>' +
      '        <p data-pres-preview="description" class="text-[11px] opacity-75 leading-relaxed line-clamp-3">' + esc(st.pres.description) + '</p>' +
      (st.pres.showContacts === 'AGENT'
        ? '<div class="pt-2 border-t ' + (pTheme === 'dark' ? 'border-[#24334d]' : 'border-slate-200') + ' flex items-center justify-between text-[11px]"><span class="font-bold">' + esc(ag.name) + '</span><span class="font-mono-num font-bold ' + (pTheme === 'dark' ? 'text-[#d4af7a]' : 'text-[#043f88]') + '">' + esc(ag.phone) + '</span></div>'
        : '<div class="pt-2 border-t ' + (pTheme === 'dark' ? 'border-[#24334d]' : 'border-slate-200') + ' text-[10.5px] opacity-55 italic">Без контактов (white-label)</div>') +
      '      </div>' +
      '    </div>' +
      '  </div>' +
      '</div>'
    );
  }

  /* =====================================================================
     UPGRADED РЕКЛАМА И АНАЛИТИКА (v4)
     ===================================================================== */
  function renderAdsTab(store, opts) {
    var st = store.getState();
    var mb = store.getData().marketBenchmark;
    var th = themeClasses(opts);
    return (
      '<div class="space-y-5">' +
      '  <div class="grid grid-cols-1 xl:grid-cols-12 gap-4">' +
      '    <div class="xl:col-span-7 ' + th.subCardCls + ' p-4 flex flex-col justify-between gap-4">' +
      '      <div class="space-y-2">' +
      '        <div class="flex items-center justify-between text-xs"><span class="font-extrabold ' + th.titleText + '">Готовность карточки к выгрузке</span><span class="font-mono-num font-extrabold ' + th.accentText + '">' + mb.readinessPct + '%</span></div>' +
      '        <div class="h-2.5 rounded-full overflow-hidden bg-slate-200"><div class="h-full rounded-full transition-all" style="width:' + mb.readinessPct + '%;background:' + th.accentHex + '"></div></div>' +
      '        <div class="flex flex-wrap gap-2 pt-1 text-[11px] font-semibold text-emerald-700"><span class="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200"><i data-lucide="check" class="w-3 h-3"></i>6 фото HD</span><span class="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200"><i data-lucide="check" class="w-3 h-3"></i>Видео 2:14</span><span class="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200"><i data-lucide="check" class="w-3 h-3"></i>Геометка</span></div>' +
      '      </div>' +
      '      <div class="flex flex-wrap items-center justify-between gap-2 pt-3 border-t ' + th.divider + ' text-[11px] ' + th.mutedText + '"><span class="inline-flex items-center gap-1.5"><i data-lucide="refresh-cw" class="w-3.5 h-3.5"></i>Синхронизировано ' + esc(mb.lastSync) + '</span><span>В рекламе: <strong class="' + th.titleText + '">' + mb.daysOnMarket + ' дн.</strong></span></div>' +
      '    </div>' +
      '    <div class="xl:col-span-5 ' + th.subCardCls + ' p-4">' + renderViewsWidget(store, opts) + '</div>' +
      '  </div>' +
      '  <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">' +
      st.ads.map(function (ad) {
        return (
          '<div class="' + th.subCardCls + ' p-4 flex flex-col justify-between gap-3">' +
          '  <div class="flex items-start justify-between gap-3">' +
          '    <div class="space-y-1">' +
          '      <div class="flex items-center gap-2"><span class="text-xs font-extrabold ' + th.titleText + '">' + esc(ad.name) + '</span><span class="px-1.5 py-0.5 rounded text-[10px] font-bold border ' + (ad.enabled ? toneBadgeStyles('emerald', th.dark) : toneBadgeStyles('slate', th.dark)) + '">' + (ad.enabled ? 'Вкл.' : 'Выкл.') + '</span></div>' +
          '      <p class="text-[11.5px] leading-snug ' + th.mutedText + '">' + esc(ad.desc) + '</p>' +
          '    </div>' +
          '    <button type="button" data-action="toggle-ad" data-ad="' + esc(ad.id) + '" aria-pressed="' + (ad.enabled ? 'true' : 'false') + '" class="relative w-10 h-6 rounded-full transition-colors shrink-0 cursor-pointer ' + (ad.enabled ? 'bg-emerald-500' : 'bg-slate-300') + '"><span class="absolute top-1 left-1 w-4 h-4 rounded-full bg-white shadow transition-transform ' + (ad.enabled ? 'translate-x-4' : '') + '"></span></button>' +
          '  </div>' +
          '  <div class="flex items-center justify-between gap-2 pt-2 border-t ' + th.divider + ' text-[11px]">' +
          '    <div class="flex items-center gap-3 font-mono-num ' + th.mutedText + '"><span>Просм.: <strong class="' + th.titleText + '">' + ad.views + '</strong></span><span>CTR: <strong class="' + th.titleText + '">' + esc(ad.ctr) + '</strong></span></div>' +
          (ad.feedPath
            ? '<button type="button" data-action="copy-xml" data-path="' + esc(ad.feedPath) + '" class="inline-flex items-center gap-1 font-bold ' + th.accentText + ' hover:underline cursor-pointer"><i data-lucide="copy" class="w-3 h-3"></i><span>XML-фид</span></button>'
            : '<button type="button" data-action="demo-toast" data-msg="Опубликован демо-пост в Telegram" class="font-bold ' + th.accentText + ' hover:underline cursor-pointer">Опубликовать</button>') +
          '  </div></div>'
        );
      }).join('') +
      '  </div></div>'
    );
  }

  /* =====================================================================
     NEW v4 MODULAR SECTIONS
     ===================================================================== */
  function getNavCounts(store) {
    var st = store.getState();
    var data = store.getData();
    var openTasks = st.tasks.filter(function (t) { return !t.done; }).length;
    return {
      media: data.photos.length + data.documents.length,
      relations: st.leads.length + st.deals.length + openTasks,
      feed: st.feed.length
    };
  }

  function renderGroupedNav(store, opts) {
    opts = opts || {};
    var st = store.getState();
    var groups = store.getData().navGroups;
    var counts = getNavCounts(store);
    var ac = ACCENTS[opts.accent] || ACCENTS.blue;
    var activeTab = opts.activeTab || st.activeTab;
    var navStyle = opts.navStyle || 'soft';
    var hideIds = opts.hideIds || [];
    var safe = !!opts.safe;

    function itemCls(on) {
      if (navStyle === 'pill') {
        return on
          ? ac.btn + ' shadow-sm border border-transparent'
          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950 border border-transparent';
      }
      if (navStyle === 'bar') {
        return on
          ? 'bg-slate-100/90 text-slate-950 border-l-2 ' + ac.bar + ' rounded-l-none'
          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-950 border-l-2 border-transparent rounded-l-none';
      }
      return on
        ? ac.soft + ' border font-bold shadow-sm'
        : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-950 border border-transparent';
    }

    function countBadgeCls(on) {
      if (navStyle === 'pill' && on) return 'bg-white/20 text-white';
      return on ? 'bg-white text-slate-800 border border-slate-200/80' : 'bg-slate-100 text-slate-500';
    }

    var desktopHtml = groups.map(function (grp) {
      var visible = grp.items.filter(function (it) {
        if (hideIds.indexOf(it.id) !== -1) return false;
        if (safe && it.private) return false;
        return true;
      });
      if (!visible.length) return '';
      return (
        '<div class="' + (grp.title ? 'pt-2.5' : '') + ' space-y-0.5">' +
        (grp.title ? '<div class="px-2.5 pb-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-slate-400">' + esc(grp.title) + '</div>' : '') +
        visible.map(function (it) {
          var on = activeTab === it.id;
          var cnt = it.countKey ? counts[it.countKey] : null;
          return (
            '<button type="button" data-action="set-tab" data-tab="' + it.id + '" ' +
            'class="w-full h-8 px-2.5 rounded-lg inline-flex items-center justify-between gap-2 text-[12px] font-semibold whitespace-nowrap transition cursor-pointer ' + itemCls(on) + '">' +
            '  <span class="inline-flex items-center gap-2 min-w-0"><i data-lucide="' + it.icon + '" class="w-3.5 h-3.5 shrink-0"></i><span class="truncate">' + esc(it.label) + '</span></span>' +
            (cnt != null ? '<span class="font-mono-num text-[10px] font-bold px-1.5 py-0.5 rounded-md shrink-0 ' + countBadgeCls(on) + '">' + cnt + '</span>' : '') +
            '</button>'
          );
        }).join('') +
        '</div>'
      );
    }).join('');

    var flatItems = [];
    groups.forEach(function (grp) {
      grp.items.forEach(function (it) {
        if (hideIds.indexOf(it.id) !== -1) return;
        if (safe && it.private) return;
        flatItems.push(it);
      });
    });

    var mobileHtml =
      '<div class="flex lg:hidden gap-1 overflow-x-auto no-scrollbar w-full py-0.5">' +
      flatItems.map(function (it) {
        var on = activeTab === it.id;
        var cnt = it.countKey ? counts[it.countKey] : null;
        return (
          '<button type="button" data-action="set-tab" data-tab="' + it.id + '" ' +
          'class="h-8 px-2.5 rounded-lg inline-flex items-center gap-1.5 text-[11.5px] font-bold whitespace-nowrap shrink-0 transition cursor-pointer ' + itemCls(on) + '">' +
          '<i data-lucide="' + it.icon + '" class="w-3.5 h-3.5 shrink-0"></i>' +
          '<span>' + esc(it.shortLabel) + '</span>' +
          (cnt != null ? '<span class="font-mono-num text-[10px] opacity-80">' + cnt + '</span>' : '') +
          '</button>'
        );
      }).join('') +
      '</div>';

    return (opts.desktopOnly ? '' : mobileHtml) +
      '<div class="hidden lg:flex lg:flex-col w-full">' + desktopHtml + '</div>';
  }

  function renderObjectInfoTab(store, opts) {
    var st = store.getState();
    var data = store.getData();
    var deal = store.getDeal();
    var th = themeClasses(opts);
    var safe = !!(opts && opts.safe);
    var descMode = safe ? 'public' : (st.descMode || 'public');

    var kpis = [
      { label: 'Комнат', val: '2', sub: 'Раздельная + студия' },
      { label: 'Общая площадь', val: '64 м²', sub: 'Бизнес-планировка' },
      { label: 'Жилая / кухня', val: '36 / 14', sub: 'м² по техпаспорту' },
      { label: 'Этаж', val: '9 / 18', sub: '2 лифта в секции' },
      { label: 'Потолки', val: '2.85 м', sub: 'Панорамные окна' },
      { label: 'Дом', val: '2021', sub: 'Бизнес-класс' }
    ];

    return (
      '<div class="space-y-5">' +
      '  <section class="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-2.5">' +
      kpis.map(function (k) {
        return (
          '<div class="' + th.subCardCls + ' p-3 space-y-0.5">' +
          '  <div class="text-[10.5px] font-semibold ' + th.mutedText + '">' + esc(k.label) + '</div>' +
          '  <div class="text-lg font-extrabold font-mono-num ' + th.titleText + ' leading-tight">' + esc(k.val) + '</div>' +
          '  <div class="text-[10.5px] ' + th.mutedText + ' truncate">' + esc(k.sub) + '</div>' +
          '</div>'
        );
      }).join('') +
      '  </section>' +

      '  <section class="space-y-2.5">' +
      '    <div class="flex flex-wrap items-center justify-between gap-2">' +
      '      <h4 class="text-xs font-extrabold uppercase tracking-wider ' + th.titleText + ' flex items-center gap-1.5"><i data-lucide="align-left" class="w-4 h-4 ' + th.accentText + '"></i>Описание объекта</h4>' +
      (!safe
        ? '<div class="inline-flex p-0.5 rounded-lg bg-slate-100 border border-slate-200">' +
          '  <button type="button" data-action="set-desc-mode" data-mode="public" class="px-2.5 py-1 rounded-md text-[11px] font-bold cursor-pointer transition ' + (descMode === 'public' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800') + '">Для клиента</button>' +
          '  <button type="button" data-action="set-desc-mode" data-mode="internal" class="px-2.5 py-1 rounded-md text-[11px] font-bold cursor-pointer transition ' + (descMode === 'internal' ? 'bg-amber-500 text-white shadow-sm' : 'text-slate-500 hover:text-slate-800') + '">Служебная заметка</button>' +
          '</div>'
        : '') +
      '    </div>' +
      (descMode === 'internal' && !safe
        ? '<div class="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 space-y-1.5">' +
          '  <div class="text-[11px] font-extrabold uppercase tracking-wider text-amber-800 flex items-center gap-1.5"><i data-lucide="lock" class="w-3.5 h-3.5"></i>Только для агентов (не попадает в PDF и рекламу)</div>' +
          '  <p class="text-[13px] leading-relaxed">' + esc(data.internalDescription) + '</p>' +
          '</div>'
        : '<div class="' + th.subCardCls + ' p-4"><p class="text-[13.5px] leading-relaxed max-w-[75ch] ' + th.bodyText + '">' + esc(deal.description) + '</p></div>') +
      '  </section>' +

      '  <section class="space-y-3">' +
      '    <h4 class="text-xs font-extrabold uppercase tracking-wider ' + th.titleText + ' flex items-center gap-1.5"><i data-lucide="sliders-horizontal" class="w-4 h-4 ' + th.accentText + '"></i>Технические характеристики</h4>' +
      renderSpecsGroups(store, Object.assign({}, opts, { flat: false })) +
      '  </section>' +

      '  <section class="space-y-3">' +
      '    <h4 class="text-xs font-extrabold uppercase tracking-wider ' + th.titleText + ' flex items-center gap-1.5"><i data-lucide="zap" class="w-4 h-4 ' + th.accentText + '"></i>Автономность и удобства</h4>' +
      '    <div class="' + th.subCardCls + ' p-4">' + renderAmenitiesBlock(store, opts) + '</div>' +
      '  </section>' +
      '</div>'
    );
  }

  function renderMediaFilesTab(store, opts) {
    var st = store.getState();
    var data = store.getData();
    var th = themeClasses(opts);
    var safe = !!(opts && opts.safe);
    var pf = st.photoFilter || 'all';

    var counts = {
      all: data.photos.length,
      interior: data.photos.filter(function (p) { return p.group === 'interior'; }).length,
      facade: data.photos.filter(function (p) { return p.group === 'facade'; }).length
    };

    var filtered = data.photos.map(function (p, idx) { return { p: p, idx: idx }; }).filter(function (x) {
      return pf === 'all' || x.p.group === pf;
    });

    return (
      '<div class="space-y-5">' +
      '  <div class="flex flex-wrap items-center justify-between gap-2.5 pb-3 border-b ' + th.divider + '">' +
      '    <div class="flex flex-wrap gap-1.5">' +
      [{ id: 'all', l: 'Все фото', c: counts.all }, { id: 'interior', l: 'Интерьер', c: counts.interior }, { id: 'facade', l: 'Фасад и ЖК', c: counts.facade }].map(function (f) {
        var on = pf === f.id;
        return '<button type="button" data-action="set-photo-filter" data-filter="' + f.id + '" class="h-8 px-3 rounded-lg text-xs font-bold border inline-flex items-center gap-1.5 cursor-pointer transition ' +
          (on ? th.btnPrimary + ' border-transparent' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50') + '"><span>' + f.l + '</span><span class="font-mono-num text-[10.5px] opacity-80">' + f.c + '</span></button>';
      }).join('') +
      '    </div>' +
      '    <div class="flex items-center gap-2">' +
      '      <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-[11px] font-bold"><i data-lucide="video" class="w-3.5 h-3.5 ' + th.accentText + '"></i>Видеообзор · ' + esc(data.videoDuration) + ' · Full HD</span>' +
      '      <button type="button" data-action="open-lightbox" data-idx="' + st.activePhotoIdx + '" class="tap-btn h-8 px-3 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 inline-flex items-center gap-1.5 cursor-pointer"><i data-lucide="maximize-2" class="w-3.5 h-3.5"></i><span>Слайдшоу</span></button>' +
      '    </div>' +
      '  </div>' +

      '  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">' +
      filtered.map(function (item) {
        var isCover = item.idx === (st.coverPhotoIdx || 0);
        return (
          '<article class="' + th.subCardCls + ' overflow-hidden flex flex-col justify-between group">' +
          '  <div class="relative h-40 bg-slate-200 overflow-hidden cursor-zoom-in" data-action="open-lightbox" data-idx="' + item.idx + '">' +
          '    <img src="' + esc(item.p.url) + '" alt="' + esc(item.p.caption) + '" class="w-full h-full object-cover transition duration-300 group-hover:scale-[1.03]" />' +
          '    <span class="absolute top-2 left-2 px-2 py-0.5 rounded-md text-[10.5px] font-mono-num font-bold ' + (isCover ? th.btnPrimary : 'bg-slate-950/75 text-white') + '">' + (isCover ? 'Обложка' : ('#' + (item.idx + 1))) + '</span>' +
          '  </div>' +
          '  <div class="p-3 flex items-center justify-between gap-2">' +
          '    <span class="text-xs font-semibold truncate ' + th.titleText + '">' + esc(item.p.caption) + '</span>' +
          (isCover
            ? '<span class="text-[10.5px] font-bold text-emerald-700 shrink-0 inline-flex items-center gap-1"><i data-lucide="check" class="w-3 h-3"></i>Активна</span>'
            : '<button type="button" data-action="set-cover-photo" data-idx="' + item.idx + '" class="px-2 py-1 rounded-md border border-slate-200 bg-white hover:bg-slate-100 text-[10.5px] font-bold text-slate-700 shrink-0 cursor-pointer">Сделать обложкой</button>') +
          '  </div>' +
          '</article>'
        );
      }).join('') +
      '  </div>' +

      (!safe
        ? '<section class="space-y-3 pt-2 border-t ' + th.divider + '">' +
          '  <div class="flex items-center justify-between"><h4 class="text-xs font-extrabold uppercase tracking-wider ' + th.titleText + ' flex items-center gap-1.5"><i data-lucide="folder-check" class="w-4 h-4 ' + th.accentText + '"></i>Документы собственности</h4><span class="text-[11px] font-semibold text-emerald-700 inline-flex items-center gap-1"><i data-lucide="shield-check" class="w-3.5 h-3.5"></i>Проверены</span></div>' +
          renderDocumentsBlock(store, opts) +
          '</section>'
        : '') +
      '</div>'
    );
  }

  function renderLocationTab(store, opts) {
    var data = store.getData();
    var loc = data.location;
    var th = themeClasses(opts);
    var safe = !!(opts && opts.safe);

    var addrRows = safe
      ? [
          { l: 'Город', v: loc.city },
          { l: 'Район', v: loc.district },
          { l: 'Метро', v: loc.metro + ' · ' + loc.metroWalk },
          { l: 'Ориентир', v: loc.landmark }
        ]
      : [
          { l: 'Город / область', v: loc.city + ', ' + loc.region },
          { l: 'Район', v: loc.district },
          { l: 'Улица и дом', v: loc.street + ', ' + loc.house },
          { l: 'Подъезд / квартира', v: 'Подъезд ' + loc.entrance + ', кв. ' + loc.apartment },
          { l: 'Индекс', v: loc.postalCode },
          { l: 'Метро', v: 'м. ' + loc.metro + ' (' + loc.metroWalk + ')' }
        ];

    return (
      '<div class="space-y-5">' +
      '  <section class="space-y-3">' +
      '    <div class="flex flex-wrap items-center justify-between gap-2">' +
      '      <div><h4 class="text-xs font-extrabold uppercase tracking-wider ' + th.titleText + '">Карта и инфраструктура</h4><p class="text-xs ' + th.mutedText + ' mt-0.5">' + esc(safe ? (loc.city + ', ' + loc.district) : loc.shortAddress) + '</p></div>' +
      (!safe ? '<button type="button" data-action="copy-text" data-text="' + esc(loc.shortAddress) + '" data-msg="Полный адрес скопирован" class="tap-btn h-8 px-3 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 inline-flex items-center gap-1.5 cursor-pointer"><i data-lucide="copy" class="w-3.5 h-3.5"></i><span>Скопировать адрес</span></button>' : '') +
      '    </div>' +
      renderInteractiveMap(store, Object.assign({}, opts, { heightClass: 'h-72' })) +
      renderPoiList(store, opts) +
      '  </section>' +

      '  <section class="' + th.subCardCls + ' p-4 space-y-2.5">' +
      '    <h4 class="text-xs font-extrabold uppercase tracking-wider ' + th.titleText + '">Структурированный адрес</h4>' +
      '    <dl class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">' +
      addrRows.map(function (r) {
        return '<div class="p-2.5 rounded-lg bg-white border border-slate-200/80"><dt class="text-[10.5px] ' + th.mutedText + '">' + esc(r.l) + '</dt><dd class="text-xs font-bold ' + th.titleText + ' mt-0.5">' + esc(r.v) + '</dd></div>';
      }).join('') +
      '    </dl>' +
      '  </section>' +

      (!safe
        ? '<section class="space-y-3"><h4 class="text-xs font-extrabold uppercase tracking-wider ' + th.titleText + ' flex items-center gap-1.5"><i data-lucide="building-2" class="w-4 h-4 ' + th.accentText + '"></i>Аналоги в ЖК «Парковый Квартал»</h4>' + renderComplexPeers(store, opts) + '</section>'
        : '') +
      '</div>'
    );
  }

  function renderContactsCallTab(store, opts) {
    var st = store.getState();
    var data = store.getData();
    var kv = data.keysAndViewing;
    var th = themeClasses(opts);
    var callLogs = st.feed.filter(function (ev) { return ev.type === 'CALL'; });

    return (
      '<div class="grid grid-cols-1 xl:grid-cols-12 gap-5">' +
      '  <div class="xl:col-span-7 space-y-4">' +
      '    <section class="' + th.subCardCls + ' p-4 space-y-3">' +
      '      <div class="flex items-center justify-between"><h4 class="text-xs font-extrabold uppercase tracking-wider ' + th.titleText + '">Собственники объекта</h4><span class="text-[11px] font-semibold ' + th.mutedText + '">2 контакта</span></div>' +
      data.owners.map(function (o, i) {
        return (
          '<div class="p-3 rounded-xl bg-white border border-slate-200/80 flex flex-wrap items-center justify-between gap-3 ' + (i === 0 ? '' : '') + '">' +
          '  <div class="flex items-center gap-3 min-w-0">' +
          '    <div class="w-9 h-9 rounded-full shrink-0 flex items-center justify-center text-xs font-extrabold ' + (o.isPrimary ? acSoftOrFallback(opts) : 'bg-slate-100 text-slate-700') + '">' + esc(o.initials) + '</div>' +
          '    <div class="min-w-0"><div class="text-xs font-extrabold ' + th.titleText + ' truncate">' + esc(o.name) + ' <span class="font-normal ' + th.mutedText + '">· ' + esc(o.role) + '</span></div><div class="text-xs font-mono-num font-bold ' + th.titleText + ' mt-0.5">' + esc(o.phone) + '</div></div>' +
          '  </div>' +
          '  <div class="flex items-center gap-1.5">' +
          '    <button type="button" data-action="copy-text" data-text="' + esc(o.phone) + '" data-msg="Телефон скопирован" class="h-7 px-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-[11px] font-semibold text-slate-700 cursor-pointer">Копия</button>' +
          renderMessengerIcons(o.phone, opts) +
          '  </div>' +
          '</div>'
        );
      }).join('') +
      '    </section>' +

      '    <section class="' + th.subCardCls + ' p-4 space-y-2.5">' +
      '      <h4 class="text-xs font-extrabold uppercase tracking-wider ' + th.titleText + ' flex items-center gap-1.5"><i data-lucide="key-round" class="w-4 h-4 ' + th.accentText + '"></i>Ключи и условия показа</h4>' +
      '      <dl class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">' +
      [
        { l: 'Где ключи', v: kv.keysLocation },
        { l: 'Окна показов', v: kv.viewingWindow },
        { l: 'Уведомление', v: kv.advanceNotice },
        { l: 'Торг и условия', v: kv.bargainPolicy },
        { l: 'Питомцы', v: kv.petsPolicy }
      ].map(function (r) {
        return '<div class="p-2.5 rounded-lg bg-white border border-slate-200/80"><dt class="text-[10.5px] ' + th.mutedText + '">' + esc(r.l) + '</dt><dd class="text-xs font-bold ' + th.titleText + ' mt-0.5">' + esc(r.v) + '</dd></div>';
      }).join('') +
      '      </dl>' +
      '    </section>' +

      '    <section class="' + th.subCardCls + ' p-4">' + renderAgentBlock(store, opts) + '</section>' +
      '  </div>' +

      '  <div class="xl:col-span-5 space-y-4">' +
      '    <section class="' + th.subCardCls + ' p-4">' + renderCallCheckBlock(store, opts) + '</section>' +
      '    <section class="' + th.subCardCls + ' p-4 space-y-2.5">' +
      '      <div class="flex items-center justify-between"><h4 class="text-xs font-extrabold uppercase tracking-wider ' + th.titleText + '">История прозвонов</h4><span class="font-mono-num text-[11px] font-bold ' + th.mutedText + '">' + callLogs.length + '</span></div>' +
      (callLogs.length
        ? '<div class="space-y-2">' + callLogs.map(function (ev) {
            return '<div class="p-2.5 rounded-lg bg-white border border-slate-200/80 space-y-1"><div class="flex items-center justify-between gap-2"><span class="text-xs font-bold ' + th.titleText + '">' + esc(ev.title) + '</span><span class="font-mono-num text-[10.5px] ' + th.mutedText + '">' + esc(ev.time) + '</span></div><p class="text-[11.5px] ' + th.mutedText + '">' + esc(ev.desc) + '</p></div>';
          }).join('') + '</div>'
        : '<div class="py-4 text-center text-xs ' + th.mutedText + '">Звонков пока нет</div>') +
      '    </section>' +
      '  </div>' +
      '</div>'
    );
  }

  function acSoftOrFallback(opts) {
    var ac = ACCENTS[(opts && opts.accent) || 'blue'] || ACCENTS.blue;
    return ac.soft + ' border';
  }

  function renderAccessTab(store, opts) {
    var st = store.getState();
    var th = themeClasses(opts);
    var rows = [
      { key: 'portalVisible', title: 'Публиковать на витрине сайта', desc: 'Объект доступен посетителям каталога и в поиске.' },
      { key: 'colleaguesEdit', title: 'Разрешить правки коллегам АН', desc: 'Другие агенты смогут редактировать цену и описание.' },
      { key: 'watermarkOnExport', title: 'Водяной знак при экспорте', desc: 'Автоматически накладывать логотип на фото в фидах.' },
      { key: 'hideFlatNumber', title: 'Скрывать номер квартиры от партнёров', desc: 'Отображается только ответственным и руководителю.' }
    ];
    return (
      '<div class="space-y-4">' +
      '  <h4 class="text-xs font-extrabold uppercase tracking-wider ' + th.titleText + '">Права доступа и видимость</h4>' +
      '  <div class="divide-y ' + (th.dark ? 'divide-[#1e293b]' : 'divide-slate-200') + ' border ' + th.divider + ' rounded-xl overflow-hidden">' +
      rows.map(function (r) {
        var on = !!st.access[r.key];
        return (
          '<div class="p-3.5 flex items-center justify-between gap-4 ' + (th.dark ? 'bg-[#0b1424]' : 'bg-white') + '">' +
          '  <div><div class="text-xs font-bold ' + th.titleText + '">' + esc(r.title) + '</div><div class="text-[11.5px] ' + th.mutedText + ' mt-0.5">' + esc(r.desc) + '</div></div>' +
          '  <button type="button" data-action="toggle-access" data-field="' + r.key + '" aria-pressed="' + (on ? 'true' : 'false') + '" class="relative w-10 h-6 rounded-full transition-colors shrink-0 cursor-pointer ' + (on ? 'bg-emerald-500' : (th.dark ? 'bg-slate-700' : 'bg-slate-300')) + '"><span class="absolute top-1 left-1 w-4 h-4 rounded-full bg-white shadow transition-transform ' + (on ? 'translate-x-4' : '') + '"></span></button>' +
          '</div>'
        );
      }).join('') +
      '  </div>' + renderAuditFooter(store, opts) + '</div>'
    );
  }

  function renderLightbox(store) {
    var st = store.getState();
    if (!st.lightboxOpen) return '';
    var photos = store.getData().photos;
    var cur = photos[st.activePhotoIdx] || photos[0];
    return (
      '<div class="fixed inset-0 z-[100] bg-slate-950/95 backdrop-blur-md flex flex-col items-center justify-center p-4" data-action="close-lightbox-backdrop">' +
      '  <div class="w-full max-w-5xl flex items-center justify-between text-white mb-3">' +
      '    <span class="text-xs font-mono-num font-bold">' + (st.activePhotoIdx + 1) + ' / ' + photos.length + ' · ' + esc(cur.caption) + '</span>' +
      '    <button type="button" data-action="close-lightbox" aria-label="Закрыть" class="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"><i data-lucide="x" class="w-5 h-5"></i></button>' +
      '  </div>' +
      '  <div class="relative w-full max-w-5xl flex items-center justify-center">' +
      '    <button type="button" data-action="photo-prev" aria-label="Предыдущее фото" class="absolute left-2 sm:left-4 z-10 w-10 h-10 rounded-full bg-slate-950/70 hover:bg-slate-900 text-white border border-white/20 flex items-center justify-center cursor-pointer"><i data-lucide="chevron-left" class="w-5 h-5"></i></button>' +
      '    <img src="' + esc(cur.url) + '" alt="' + esc(cur.caption) + '" class="max-h-[72vh] w-auto max-w-full rounded-xl object-contain shadow-2xl" />' +
      '    <button type="button" data-action="photo-next" aria-label="Следующее фото" class="absolute right-2 sm:right-4 z-10 w-10 h-10 rounded-full bg-slate-950/70 hover:bg-slate-900 text-white border border-white/20 flex items-center justify-center cursor-pointer"><i data-lucide="chevron-right" class="w-5 h-5"></i></button>' +
      '  </div>' +
      '  <div class="mt-4 flex items-center gap-2 overflow-x-auto max-w-full pb-1">' +
      photos.map(function (p, i) {
        return '<button type="button" data-action="set-photo" data-idx="' + i + '" class="shrink-0 w-16 h-11 rounded-lg overflow-hidden border-2 transition cursor-pointer ' + (i === st.activePhotoIdx ? 'border-white scale-105' : 'border-transparent opacity-60 hover:opacity-100') + '"><img src="' + esc(p.url) + '" alt="" class="w-full h-full object-cover" /></button>';
      }).join('') +
      '  </div></div>'
    );
  }

  function renderInfoModal(store) {
    var st = store.getState();
    if (!st.infoModalOpen) return '';
    var meta = store.getData().protoMeta[st.proto];
    return (
      '<div class="fixed inset-0 z-[95] bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4" data-action="close-info-backdrop">' +
      '  <div class="bg-white text-slate-900 rounded-2xl border border-slate-200 shadow-2xl max-w-lg w-full p-5 space-y-4">' +
      '    <div class="flex items-start justify-between gap-3">' +
      '      <div><span class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-mono-num text-[11px] font-bold"><span class="w-2 h-2 rounded-full" style="background:' + meta.accentHex + '"></span>Прототип ' + esc(meta.num) + ' · ' + esc(meta.themeTag || '') + '</span>' +
      '      <h3 class="text-base font-extrabold mt-1.5">' + esc(meta.title) + '</h3><p class="text-xs text-slate-500 mt-0.5">' + esc(meta.subtitle) + '</p></div>' +
      '      <button type="button" data-action="close-info" aria-label="Закрыть" class="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center cursor-pointer"><i data-lucide="x" class="w-4 h-4"></i></button>' +
      '    </div>' +
      '    <ul class="space-y-2">' +
      meta.changes.map(function (c) {
        return '<li class="flex items-start gap-2 text-xs text-slate-700 leading-relaxed"><i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"></i><span>' + esc(c) + '</span></li>';
      }).join('') +
      '    </ul>' +
      '    <div class="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500"><span>Хоткеи: 1–9, 0 · ⌘K команды</span><button type="button" data-action="close-info" class="px-3 py-1.5 rounded-lg bg-slate-900 text-white font-bold cursor-pointer">Понятно</button></div>' +
      '  </div></div>'
    );
  }

  function renderAllProtosModal(store) {
    var st = store.getState();
    if (!st.allProtosOpen) return '';
    var meta = store.getData().protoMeta;
    var ids = Object.keys(meta);
    var isLead = st.entity === 'lead';
    function groupGrid(groupKey, heading) {
      var list = ids.map(function (k) { return meta[k]; }).filter(function (m) { return m.group === groupKey; });
      return (
        '<div class="space-y-2.5">' +
        '  <div class="text-xs font-bold text-slate-500">' + heading + '</div>' +
        '  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">' +
        list.map(function (m) {
          var active = st.proto === m.id;
          return (
            '<div class="p-3 rounded-xl border transition flex flex-col justify-between gap-2.5 ' +
            (active ? 'bg-slate-900 border-slate-900 text-white shadow-md' : 'bg-slate-50 hover:bg-white border-slate-200 text-slate-900') + '">' +
            '  <button type="button" data-action="set-proto" data-proto="' + m.id + '" class="text-left cursor-pointer space-y-1">' +
            '    <div class="flex items-center justify-between"><span class="font-mono-num text-[11px] font-bold opacity-75">' + m.num + '</span><span class="w-3 h-3 rounded-full border border-white/40" style="background:' + m.accentHex + '"></span></div>' +
            '    <div class="text-xs font-extrabold leading-tight">' + esc(m.shortName) + '</div>' +
            '    <div class="text-[10.5px] leading-snug opacity-70">' + esc(m.subtitle) + '</div>' +
            '  </button>' +
            '  <div class="grid grid-cols-2 gap-1 pt-2 border-t ' + (active ? 'border-white/15' : 'border-slate-200/80') + '">' +
            '    <button type="button" data-action="jump-proto-entity" data-proto="' + m.id + '" data-entity="property" class="h-6 rounded-md text-[10px] font-bold cursor-pointer ' + (active && !isLead ? 'bg-white text-slate-900' : (active ? 'bg-white/15 text-slate-200 hover:bg-white/25' : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100')) + '">Объект</button>' +
            '    <button type="button" data-action="jump-proto-entity" data-proto="' + m.id + '" data-entity="lead" class="h-6 rounded-md text-[10px] font-bold cursor-pointer ' + (active && isLead ? 'bg-white text-slate-900' : (active ? 'bg-white/15 text-slate-200 hover:bg-white/25' : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100')) + '">Заявка</button>' +
            '  </div>' +
            '</div>'
          );
        }).join('') +
        '  </div></div>'
      );
    }
    return (
      '<div class="fixed inset-0 z-[96] bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4" data-action="close-all-protos-backdrop">' +
      '  <div role="dialog" aria-modal="true" aria-label="Выбор прототипа" class="bg-white text-slate-900 rounded-2xl border border-slate-200 shadow-2xl max-w-5xl w-full p-5 sm:p-6 space-y-5 max-h-[88vh] overflow-y-auto slim-scroll">' +
      '    <div class="flex flex-wrap items-center justify-between gap-3">' +
      '      <div><h3 class="text-base font-extrabold">10 светлых архитектур (Объект + Заявка · v6)</h3><p class="text-xs text-slate-500 mt-0.5">Единая система для карточки объекта #904 и заявки клиента #L-312</p></div>' +
      '      <div class="flex items-center gap-2">' +
      '        <div class="inline-flex p-0.5 rounded-lg bg-slate-100 border border-slate-200">' +
      '          <button type="button" data-action="set-entity" data-entity="property" class="h-7 px-2.5 rounded-md text-[11px] font-bold cursor-pointer ' + (!isLead ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600') + '">Объект #904</button>' +
      '          <button type="button" data-action="set-entity" data-entity="lead" class="h-7 px-2.5 rounded-md text-[11px] font-bold cursor-pointer ' + (isLead ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600') + '">Заявка #312</button>' +
      '        </div>' +
      '        <button type="button" data-action="close-all-protos" aria-label="Закрыть" class="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center cursor-pointer"><i data-lucide="x" class="w-4 h-4"></i></button>' +
      '      </div>' +
      '    </div>' +
      groupGrid('side', 'Боковые панели и сплит-экраны (01, 02, 06, 07, 09)') +
      groupGrid('open', 'Без левого сайдбара: верх, низ, плитки (03, 04, 05, 08, 10)') +
      '  </div></div>'
    );
  }

  function getCmdItems(store) {
    var data = store.getData();
    var isLead = store.getState().entity === 'lead';
    var items = isLead
      ? [
          { id: 'switch_property', label: 'Переключить на Объект #904', icon: 'building-2', hint: 'Сущность' },
          { id: 'lead_summary', label: 'Заявка: Сводка', icon: 'layout-dashboard', hint: 'Заявка' },
          { id: 'lead_brief', label: 'Заявка: Параметры и бриф', icon: 'clipboard-list', hint: 'Запрос' },
          { id: 'lead_location', label: 'Заявка: Локация поиска', icon: 'map-pin', hint: 'Запрос' },
          { id: 'lead_client', label: 'Заявка: Клиент и прозвон', icon: 'phone-call', hint: 'Запрос' },
          { id: 'lead_matches', label: 'Заявка: Подборка объектов', icon: 'building-2', hint: 'Работа' },
          { id: 'lead_relations', label: 'Заявка: Сделки, оферы и задачи', icon: 'handshake', hint: 'Работа' },
          { id: 'lead_feed', label: 'Заявка: Лента событий', icon: 'activity', hint: 'Работа' },
          { id: 'lead_presentation', label: 'Заявка: Подборка клиенту', icon: 'presentation', hint: 'Клиенту' },
          { id: 'lead_access', label: 'Заявка: Доступ и история', icon: 'shield', hint: 'Клиенту' },
          { id: 'lead_call_ok', label: 'Клиент: Дозвонился', icon: 'phone-call', hint: 'Прозвон' },
          { id: 'lead_call_miss', label: 'Клиент: Недозвон', icon: 'phone-missed', hint: 'Прозвон' },
          { id: 'toggle_safe', label: 'Переключить «Режим клиента»', icon: 'eye-off', hint: 'Приватность' }
        ]
      : [
          { id: 'switch_lead', label: 'Переключить на Заявку #L-312 (Ирина Мельник)', icon: 'user-search', hint: 'Сущность' },
          { id: 'go_detail', label: 'Перейти: Сводка объекта', icon: 'layout-dashboard', hint: 'Раздел' },
          { id: 'go_info', label: 'Перейти: Об объекте (параметры и описание)', icon: 'file-sliders', hint: 'Объект' },
          { id: 'go_media', label: 'Перейти: Медиа и файлы (фото, видео, БТИ)', icon: 'images', hint: 'Объект' },
          { id: 'go_location', label: 'Перейти: Локация (карта, POI, аналоги в ЖК)', icon: 'map-pin', hint: 'Объект' },
          { id: 'go_contacts', label: 'Перейти: Контакты, ключи и прозвон', icon: 'phone-call', hint: 'Работа' },
          { id: 'go_rel', label: 'Перейти: Связи, сделка #D-418 и заявки', icon: 'link-2', hint: 'Работа' },
          { id: 'go_feed', label: 'Перейти: Лента событий и чат OLX', icon: 'activity', hint: 'Работа' },
          { id: 'go_pres', label: 'Перейти: Конструктор PDF-презентации', icon: 'presentation', hint: 'Продвижение' },
          { id: 'go_ads', label: 'Перейти: Реклама и аналитика просмотров', icon: 'bar-chart-3', hint: 'Продвижение' },
          { id: 'go_access', label: 'Перейти: Доступ и история', icon: 'shield', hint: 'Продвижение' },
          { id: 'call_ok', label: 'Зафиксировать: Дозвонился', icon: 'phone-call', hint: 'Прозвон' },
          { id: 'call_miss', label: 'Зафиксировать: Недозвон', icon: 'phone-missed', hint: 'Прозвон' },
          { id: 'toggle_safe', label: 'Переключить «Режим клиента»', icon: 'eye-off', hint: 'Приватность' },
          { id: 'copy_link', label: 'Скопировать демо-ссылку объекта', icon: 'copy', hint: 'Действие' }
        ];
    Object.keys(data.protoMeta).forEach(function (k) {
      var m = data.protoMeta[k];
      items.push({ id: 'proto_' + k, label: 'Прототип ' + m.num + ' · ' + m.shortName, icon: 'layout', hint: m.themeTag || '' });
    });
    return items;
  }

  function renderCmdPalette(store) {
    var st = store.getState();
    if (!st.cmdPaletteOpen) return '';
    var q = String(st.cmdQuery || '').toLowerCase();
    var items = getCmdItems(store).filter(function (it) {
      return !q || it.label.toLowerCase().indexOf(q) !== -1 || it.hint.toLowerCase().indexOf(q) !== -1;
    });
    return (
      '<div class="fixed inset-0 z-[98] bg-slate-950/60 backdrop-blur-sm flex items-start justify-center pt-[12vh] p-4" data-action="close-cmd-backdrop">' +
      '  <div class="bg-white text-slate-900 rounded-2xl border border-slate-200 shadow-2xl max-w-lg w-full overflow-hidden">' +
      '    <div class="flex items-center gap-2.5 px-4 border-b border-slate-200">' +
      '      <i data-lucide="search" class="w-4 h-4 text-slate-400 shrink-0"></i>' +
      '      <input type="text" data-cmd-input="true" value="' + esc(st.cmdQuery) + '" placeholder="Команда или номер прототипа (например: Связи, 07, Недозвон)…" class="w-full h-12 text-sm bg-transparent outline-none" autofocus />' +
      '      <kbd class="px-1.5 py-0.5 rounded bg-slate-100 text-slate-500 text-[10px] font-mono-num font-bold">ESC</kbd>' +
      '    </div>' +
      '    <div data-cmd-list="true" class="max-h-72 overflow-y-auto slim-scroll p-1.5">' +
      (items.length
        ? items.map(function (it) {
            return '<button type="button" data-action="cmd-run" data-cmd="' + esc(it.id) + '" class="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-left text-xs font-semibold hover:bg-slate-100 transition cursor-pointer">' +
              '<span class="flex items-center gap-2.5 min-w-0"><i data-lucide="' + it.icon + '" class="w-3.5 h-3.5 text-slate-500 shrink-0"></i><span class="truncate">' + esc(it.label) + '</span></span>' +
              '<span class="text-[10.5px] font-mono-num text-slate-400 shrink-0">' + esc(it.hint) + '</span></button>';
          }).join('')
        : '<div class="py-6 text-center text-xs text-slate-400">Ничего не найдено</div>') +
      '    </div></div></div>'
    );
  }

  function renderSecondaryTab(store, opts) {
    var tab = store.getState().activeTab;
    if (tab === 'info') return renderObjectInfoTab(store, opts);
    if (tab === 'media') return renderMediaFilesTab(store, opts);
    if (tab === 'location') return renderLocationTab(store, opts);
    if (tab === 'contacts') return renderContactsCallTab(store, opts);
    if (tab === 'feed') return renderFeedTab(store, opts);
    if (tab === 'relations') return renderRelationsTab(store, opts);
    if (tab === 'presentation') return renderPresentationTab(store, opts);
    if (tab === 'ads') return renderAdsTab(store, opts);
    if (tab === 'access') return renderAccessTab(store, opts);
    return null;
  }

  window.CRM_SHARED = {
    esc: esc,
    themeClasses: themeClasses,
    toneBadgeStyles: toneBadgeStyles,
    getNavCounts: getNavCounts,
    renderGroupedNav: renderGroupedNav,
    renderMatchRing: renderMatchRing,
    renderSparkline: renderSparkline,
    renderMarketBar: renderMarketBar,
    renderStageDropdown: renderStageDropdown,
    renderActionsMenu: renderActionsMenu,
    renderMessengerIcons: renderMessengerIcons,
    renderCallCheckBlock: renderCallCheckBlock,
    renderAgentBlock: renderAgentBlock,
    renderOwnerBlock: renderOwnerBlock,
    renderViewsWidget: renderViewsWidget,
    renderInteractiveMap: renderInteractiveMap,
    renderPoiList: renderPoiList,
    renderSpecsGroups: renderSpecsGroups,
    renderAmenitiesBlock: renderAmenitiesBlock,
    renderDocumentsBlock: renderDocumentsBlock,
    renderComplexPeers: renderComplexPeers,
    renderAuditFooter: renderAuditFooter,
    renderObjectInfoTab: renderObjectInfoTab,
    renderMediaFilesTab: renderMediaFilesTab,
    renderLocationTab: renderLocationTab,
    renderContactsCallTab: renderContactsCallTab,
    renderFeedTab: renderFeedTab,
    renderRelationsTab: renderRelationsTab,
    renderPresentationTab: renderPresentationTab,
    renderAdsTab: renderAdsTab,
    renderAccessTab: renderAccessTab,
    renderSecondaryTab: renderSecondaryTab,
    renderLightbox: renderLightbox,
    renderInfoModal: renderInfoModal,
    renderAllProtosModal: renderAllProtosModal,
    renderCmdPalette: renderCmdPalette,
    getCmdItems: getCmdItems
  };
})();
