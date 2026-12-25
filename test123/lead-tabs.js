(function () {
  'use strict';

  var S = window.CRM_SHARED;
  if (!S) return;
  var esc = S.esc;

  var ACCENTS = {
    blue: { btn: 'bg-[#043f88] hover:bg-[#03326c] text-white', text: 'text-[#043f88]', hex: '#043f88', soft: 'bg-blue-50 text-[#043f88] border-blue-200', bar: 'border-[#043f88]' },
    cobalt: { btn: 'bg-[#1d4ed8] hover:bg-[#1e40af] text-white', text: 'text-[#1d4ed8]', hex: '#1d4ed8', soft: 'bg-blue-50 text-[#1d4ed8] border-blue-200', bar: 'border-[#1d4ed8]' },
    indigo: { btn: 'bg-[#4338ca] hover:bg-[#3730a3] text-white', text: 'text-[#4338ca]', hex: '#4338ca', soft: 'bg-indigo-50 text-[#4338ca] border-indigo-200', bar: 'border-[#4338ca]' },
    teal: { btn: 'bg-[#0f766e] hover:bg-[#0d625b] text-white', text: 'text-[#0f766e]', hex: '#0f766e', soft: 'bg-teal-50 text-[#0f766e] border-teal-200', bar: 'border-[#0f766e]' },
    terracotta: { btn: 'bg-[#c2410c] hover:bg-[#9a3412] text-white', text: 'text-[#c2410c]', hex: '#c2410c', soft: 'bg-orange-50 text-[#c2410c] border-orange-200', bar: 'border-[#c2410c]' },
    emerald: { btn: 'bg-[#059669] hover:bg-[#047857] text-white', text: 'text-[#059669]', hex: '#059669', soft: 'bg-emerald-50 text-[#059669] border-emerald-200', bar: 'border-[#059669]' },
    sapphire: { btn: 'bg-[#1e40af] hover:bg-[#1e3a8a] text-white', text: 'text-[#1e40af]', hex: '#1e40af', soft: 'bg-blue-50 text-[#1e40af] border-blue-200', bar: 'border-[#1e40af]' },
    cyan: { btn: 'bg-[#0284c7] hover:bg-[#0369a1] text-white', text: 'text-[#0284c7]', hex: '#0284c7', soft: 'bg-sky-50 text-[#0284c7] border-sky-200', bar: 'border-[#0284c7]' }
  };

  function getAc(opts) {
    return ACCENTS[(opts && opts.accent) || 'blue'] || ACCENTS.blue;
  }

  function getLeadNavCounts(store) {
    var st = store.getState();
    var openTasks = st.leadTasks.filter(function (t) { return !t.done; }).length;
    return {
      matches: st.leadMatches.length,
      relations: st.deals.length + st.leadOffers.length + openTasks,
      feed: st.leadFeed.length
    };
  }

  function getLeadTabTitles() {
    return {
      lead_summary: 'Сводка заявки',
      lead_brief: 'Параметры и бриф',
      lead_location: 'Локация поиска',
      lead_client: 'Клиент и прозвон',
      lead_matches: 'Подборка объектов',
      lead_relations: 'Сделки, оферы и задачи',
      lead_feed: 'Лента событий',
      lead_presentation: 'Подборка клиенту',
      lead_access: 'Доступ и история'
    };
  }

  function renderLeadArchivedBanner(store) {
    var st = store.getState();
    if (!st.leadArchived) return '';
    return (
      '<div class="rounded-2xl bg-rose-50 border border-rose-200 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-rose-950">' +
      '  <div class="flex items-center gap-2.5 text-xs font-semibold"><i data-lucide="archive" class="w-4 h-4 text-rose-600 shrink-0"></i><span>Заявка в архиве. Причина: <strong>' + esc(st.leadCancelReason || 'Отменена') + '</strong></span></div>' +
      '  <button type="button" data-action="restore-lead" class="tap-btn h-7 px-3 rounded-lg bg-white border border-rose-300 hover:bg-rose-100 text-rose-800 text-[11px] font-bold cursor-pointer">Восстановить</button>' +
      '</div>'
    );
  }

  function renderLeadStageDropdown(store, opts) {
    opts = opts || {};
    var st = store.getState();
    var ld = store.getLeadData();
    var cur = store.getLeadStage();
    var idx = store.getLeadStageIndex();
    var compact = !!opts.compact;

    var itemsHtml = ld.stages.map(function (s, i) {
      var active = s.id === cur.id;
      return (
        '<button type="button" data-action="set-lead-stage" data-stage="' + esc(s.id) + '" ' +
        'class="w-full flex items-center justify-between gap-2 px-3 py-2 text-left text-xs font-semibold rounded-lg transition cursor-pointer ' +
        (active ? 'bg-slate-100 text-slate-950' : 'hover:bg-slate-50 text-slate-700') + '">' +
        '<span class="flex items-center gap-2 min-w-0"><span class="w-2 h-2 rounded-full shrink-0" style="background:' + esc(s.color) + '"></span><span class="truncate">' + esc(s.label) + '</span></span>' +
        '<span class="text-[11px] font-mono-num text-slate-400 shrink-0">' + (active ? '<i data-lucide="check" class="w-3.5 h-3.5 inline"></i>' : (i + 1)) + '</span>' +
        '</button>'
      );
    }).join('');

    return (
      '<div class="relative inline-block" data-menu-root="true">' +
      '<button type="button" data-action="toggle-menu" data-menu="stageMenuOpen" ' +
      'class="tap-btn inline-flex items-center gap-2 ' + (compact ? 'h-8 px-2.5 text-[11.5px]' : 'h-9 px-3 text-xs') + ' rounded-lg border border-slate-200 bg-white text-slate-800 hover:border-slate-300 shadow-sm font-bold whitespace-nowrap cursor-pointer">' +
      '<span class="w-2 h-2 rounded-full shrink-0" style="background:' + esc(st.leadArchived ? '#e11d48' : cur.color) + '"></span>' +
      '<span>' + esc(st.leadArchived ? 'Архив' : cur.label) + '</span>' +
      (!st.leadArchived ? '<span class="font-mono-num text-[11px] opacity-60">' + (idx + 1) + '/' + ld.stages.length + '</span>' : '') +
      '<i data-lucide="chevron-down" class="w-3.5 h-3.5 opacity-70 ' + (st.stageMenuOpen ? 'rotate-180' : '') + ' transition-transform"></i>' +
      '</button>' +
      (st.stageMenuOpen
        ? '<div class="absolute ' + (opts.align === 'right' ? 'right-0' : 'left-0') + ' top-full mt-1.5 w-56 p-1.5 rounded-xl border border-slate-200 bg-white text-slate-800 shadow-xl z-50">' +
          '<div class="px-2.5 py-1.5 text-[11px] font-semibold text-slate-400">Воронка заявки (8 шагов)</div>' +
          '<div class="max-h-72 overflow-y-auto slim-scroll space-y-0.5">' + itemsHtml + '</div>' +
          '</div>'
        : '') +
      '</div>'
    );
  }

  function renderLeadFunnelBar(store, opts) {
    var st = store.getState();
    var ld = store.getLeadData();
    var curIdx = store.getLeadStageIndex();
    var archived = st.leadArchived;

    return (
      '<div class="lead-funnel-scroll" role="group" aria-label="Воронка заявки">' +
      ld.stages.map(function (s, i) {
        var active = !archived && i === curIdx;
        var done = !archived && i < curIdx;
        var styleStr = active
          ? 'background:' + s.color + ';border-color:' + s.color + ';color:#fff;box-shadow:0 4px 12px -4px ' + s.color + '88'
          : done
          ? 'background:' + s.color + '14;border-color:' + s.color + '45;color:' + s.color
          : '';
        return (
          '<button type="button" data-action="set-lead-stage" data-stage="' + esc(s.id) + '" ' +
          (styleStr ? 'style="' + styleStr + '" ' : '') +
          'class="funnel-pill shrink-0 inline-flex items-center gap-1.5 h-8 px-2.5 rounded-xl border text-[11.5px] font-bold whitespace-nowrap cursor-pointer ' +
          (!active && !done ? 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900' : '') + '">' +
          (done
            ? '<span class="w-3.5 h-3.5 rounded-full text-white flex items-center justify-center" style="background:' + s.color + '"><i data-lucide="check" class="w-2.5 h-2.5"></i></span>'
            : '<span class="w-1.5 h-1.5 rounded-full" style="background:' + (active ? '#fff' : s.color) + '"></span>') +
          '<span>' + esc(s.label) + '</span>' +
          '</button>'
        );
      }).join('') +
      '</div>'
    );
  }

  function renderLeadActionsMenu(store, opts) {
    var st = store.getState();
    return (
      '<div class="relative inline-block" data-menu-root="true">' +
      '<button type="button" data-action="toggle-menu" data-menu="actionsMenuOpen" aria-label="Действия по заявке" class="tap-btn h-8 w-8 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 inline-flex items-center justify-center cursor-pointer">' +
      '<i data-lucide="more-horizontal" class="w-4 h-4"></i></button>' +
      (st.actionsMenuOpen
        ? '<div class="absolute right-0 top-full mt-1.5 w-60 p-1.5 rounded-xl border border-slate-200 bg-white text-slate-700 shadow-xl z-50">' +
          '<button type="button" data-action="open-property-from-lead" class="w-full flex items-center gap-2.5 px-3 py-2 text-left text-xs font-semibold rounded-lg hover:bg-slate-50 cursor-pointer"><i data-lucide="building-2" class="w-3.5 h-3.5 text-slate-500"></i><span>Открыть объект #904 →</span></button>' +
          '<button type="button" data-action="set-lead-tab" data-tab="lead_matches" class="w-full flex items-center gap-2.5 px-3 py-2 text-left text-xs font-semibold rounded-lg hover:bg-slate-50 cursor-pointer"><i data-lucide="sparkles" class="w-3.5 h-3.5 text-slate-500"></i><span>Автоподбор объектов</span></button>' +
          '<button type="button" data-action="copy-text" data-text="' + esc(store.getLeadData().presentationUrl) + '" data-msg="Ссылка на подборку /p/lead-312 скопирована" class="w-full flex items-center gap-2.5 px-3 py-2 text-left text-xs font-semibold rounded-lg hover:bg-slate-50 cursor-pointer"><i data-lucide="link-2" class="w-3.5 h-3.5 text-slate-500"></i><span>Ссылка на подборку</span></button>' +
          '<button type="button" data-action="toggle-cmd-palette" class="w-full flex items-center gap-2.5 px-3 py-2 text-left text-xs font-semibold rounded-lg hover:bg-slate-50 cursor-pointer"><i data-lucide="command" class="w-3.5 h-3.5 text-slate-500"></i><span>Команды (⌘K)</span></button>' +
          '<div class="my-1 border-t border-slate-100"></div>' +
          (st.leadArchived
            ? '<button type="button" data-action="restore-lead" class="w-full flex items-center gap-2.5 px-3 py-2 text-left text-xs font-bold rounded-lg text-emerald-700 hover:bg-emerald-50 cursor-pointer"><i data-lucide="rotate-ccw" class="w-3.5 h-3.5"></i><span>Восстановить заявку</span></button>'
            : '<button type="button" data-action="toggle-lead-cancel-modal" class="w-full flex items-center gap-2.5 px-3 py-2 text-left text-xs font-bold rounded-lg text-rose-600 hover:bg-rose-50 cursor-pointer"><i data-lucide="ban" class="w-3.5 h-3.5"></i><span>Отменить заявку…</span></button>') +
          '</div>'
        : '') +
      '</div>'
    );
  }

  function renderLeadCallBlock(store, opts) {
    opts = opts || {};
    var c = store.getState().leadCall;
    var missed = c.consecutiveMissed;
    var warn = missed >= 3;
    var compact = !!opts.compact;

    var badge = warn
      ? '<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold border bg-rose-50 border-rose-200 text-rose-700"><i data-lucide="alert-triangle" class="w-3 h-3"></i>Недозвон ' + missed + '/5</span>'
      : missed > 0
      ? '<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold border bg-amber-50 border-amber-200 text-amber-800">Недозвон ' + missed + '/5</span>'
      : '<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold border bg-emerald-50 border-emerald-200 text-emerald-700"><i data-lucide="check-circle-2" class="w-3 h-3"></i>На связи</span>';

    if (opts.ultraCompact) {
      return (
        '<div class="flex items-center justify-between gap-2">' +
        '  <div class="flex items-center gap-2 min-w-0">' + badge + '<span class="text-[11px] text-slate-400 truncate hidden sm:inline">' + esc(c.lastCalledAt) + '</span></div>' +
        '  <div class="flex items-center gap-1 shrink-0">' +
        '    <button type="button" data-action="lead-call-reached" title="Дозвонился" class="tap-btn h-7 px-2 rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 text-[11px] font-bold cursor-pointer">Дозвон</button>' +
        '    <button type="button" data-action="lead-call-missed" title="Недозвон" class="tap-btn h-7 px-2 rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-800 text-[11px] font-bold cursor-pointer">Недозв.</button>' +
        '  </div>' +
        '</div>'
      );
    }

    return (
      '<div class="space-y-2.5">' +
      '  <div class="flex items-center justify-between gap-2"><span class="text-xs font-bold text-slate-700">Прозвон клиента</span>' + badge + '</div>' +
      '  <div class="grid grid-cols-2 gap-1.5">' +
      '    <button type="button" data-action="lead-call-reached" class="tap-btn ' + (compact ? 'h-8 text-[11px]' : 'h-9 text-xs') + ' rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"><i data-lucide="phone-call" class="w-3.5 h-3.5 shrink-0"></i><span>Дозвон</span></button>' +
      '    <button type="button" data-action="lead-call-missed" class="tap-btn ' + (compact ? 'h-8 text-[11px]' : 'h-9 text-xs') + ' rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-800 font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"><i data-lucide="phone-missed" class="w-3.5 h-3.5 shrink-0"></i><span>Недозвон</span></button>' +
      '  </div>' +
      '  <div class="text-[11px] text-slate-500 flex items-center gap-1.5"><i data-lucide="clock" class="w-3 h-3 text-slate-400 shrink-0"></i><span class="truncate">' + esc(c.lastCalledAt) + ' · ' + esc(c.lastCalledBy) + '</span></div>' +
      '</div>'
    );
  }

  function renderLeadClientBlock(store, opts) {
    opts = opts || {};
    var st = store.getState();
    var ld = store.getLeadData();
    var ac = getAc(opts);
    var primary = ld.clients[0];
    var co = ld.clients[1];
    if (opts.safe) {
      return (
        '<div class="space-y-2">' +
        '  <div class="text-xs font-bold text-slate-700">Параметры клиента</div>' +
        '  <div class="p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-600">Режим показа клиенту активен. Телефон и личные контакты скрыты.</div>' +
        '</div>'
      );
    }

    return (
      '<div class="space-y-2.5">' +
      '  <div class="flex items-center justify-between gap-2"><span class="text-xs font-bold text-slate-700">Клиент</span><span class="text-[11px] font-semibold text-slate-400">' + esc(ld.priority) + ' приоритет</span></div>' +
      '  <div class="flex items-center gap-2.5">' +
      '    <div class="w-9 h-9 rounded-xl border shrink-0 flex items-center justify-center text-xs font-extrabold ' + ac.soft + '">' + esc(primary.initials) + '</div>' +
      '    <div class="min-w-0 flex-1">' +
      '      <div class="text-xs font-extrabold text-slate-900 truncate">' + esc(primary.name) + '</div>' +
      '      <div class="text-[11px] text-slate-500 truncate">' + esc(primary.telegram) + ' · ' + esc(ld.source) + '</div>' +
      '    </div>' +
      '  </div>' +
      '  <div class="flex flex-wrap items-center justify-between gap-2 pt-1">' +
      '    <div class="flex items-center gap-1.5 min-w-0">' +
      '      <span class="text-xs font-mono-num font-bold text-slate-900">' + esc(primary.phone) + '</span>' +
      '      <button type="button" data-action="copy-text" data-text="' + esc(primary.phone) + '" data-msg="Телефон клиента скопирован" class="h-6 px-1.5 rounded border border-slate-200 bg-slate-50 hover:bg-slate-100 text-[10.5px] font-semibold text-slate-600 cursor-pointer">Копия</button>' +
      '    </div>' +
      S.renderMessengerIcons(primary.phone, { dark: false }) +
      '  </div>' +
      (co
        ? '  <button type="button" data-action="toggle-lead-co-client" class="text-[11px] font-semibold ' + ac.text + ' hover:underline inline-flex items-center gap-1 cursor-pointer"><i data-lucide="' + (st.leadShowCoClient ? 'chevron-up' : 'chevron-down') + '" class="w-3 h-3"></i><span>' + (st.leadShowCoClient ? 'Скрыть созаявителя' : 'Показать созаявителя (+1)') + '</span></button>' +
          (st.leadShowCoClient
            ? '<div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-2"><div class="min-w-0"><div class="text-xs font-bold text-slate-900 truncate">' + esc(co.name) + '</div><div class="text-[11px] text-slate-500 font-mono-num">' + esc(co.phone) + '</div></div>' + S.renderMessengerIcons(co.phone, { dark: false }) + '</div>'
            : '')
        : '') +
      '</div>'
    );
  }

  function renderLeadGroupedNav(store, opts) {
    opts = opts || {};
    var st = store.getState();
    var groups = store.getLeadData().navGroups;
    var counts = getLeadNavCounts(store);
    var ac = getAc(opts);
    var activeTab = opts.activeTab || st.leadTab;
    var navStyle = opts.navStyle || 'soft';
    var safe = !!opts.safe;

    function itemCls(on) {
      if (navStyle === 'pill') {
        return on ? ac.btn + ' shadow-sm border border-transparent' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950 border border-transparent';
      }
      if (navStyle === 'bar') {
        return on ? 'bg-slate-100/90 text-slate-950 border-l-2 ' + ac.bar + ' rounded-l-none' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-950 border-l-2 border-transparent rounded-l-none';
      }
      return on ? ac.soft + ' border font-bold shadow-sm' : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-950 border border-transparent';
    }

    function countCls(on) {
      if (navStyle === 'pill' && on) return 'bg-white/20 text-white';
      return on ? 'bg-white text-slate-800 border border-slate-200/80' : 'bg-slate-100 text-slate-500';
    }

    var desktopHtml = groups.map(function (grp) {
      var visible = grp.items.filter(function (it) { return !(safe && it.private); });
      if (!visible.length) return '';
      return (
        '<div class="' + (grp.title ? 'pt-2.5' : '') + ' space-y-0.5">' +
        (grp.title ? '<div class="px-2.5 pb-1 text-[10.5px] font-bold text-slate-400">' + esc(grp.title) + '</div>' : '') +
        visible.map(function (it) {
          var on = activeTab === it.id;
          var cnt = it.countKey ? counts[it.countKey] : null;
          return (
            '<button type="button" data-action="set-lead-tab" data-tab="' + it.id + '" class="w-full h-8 px-2.5 rounded-lg inline-flex items-center justify-between gap-2 text-[12px] font-semibold whitespace-nowrap transition cursor-pointer ' + itemCls(on) + '">' +
            '  <span class="inline-flex items-center gap-2 min-w-0"><i data-lucide="' + it.icon + '" class="w-3.5 h-3.5 shrink-0"></i><span class="truncate">' + esc(it.label) + '</span></span>' +
            (cnt != null ? '<span class="font-mono-num text-[10px] font-bold px-1.5 py-0.5 rounded-md shrink-0 ' + countCls(on) + '">' + cnt + '</span>' : '') +
            '</button>'
          );
        }).join('') +
        '</div>'
      );
    }).join('');

    var flat = [];
    groups.forEach(function (g) { g.items.forEach(function (it) { if (!(safe && it.private)) flat.push(it); }); });

    var mobileHtml =
      '<div class="flex lg:hidden gap-1 overflow-x-auto no-scrollbar w-full py-0.5">' +
      flat.map(function (it) {
        var on = activeTab === it.id;
        var cnt = it.countKey ? counts[it.countKey] : null;
        return (
          '<button type="button" data-action="set-lead-tab" data-tab="' + it.id + '" class="h-8 px-2.5 rounded-lg inline-flex items-center gap-1.5 text-[11.5px] font-bold whitespace-nowrap shrink-0 transition cursor-pointer ' + itemCls(on) + '">' +
          '<i data-lucide="' + it.icon + '" class="w-3.5 h-3.5 shrink-0"></i><span>' + esc(it.shortLabel) + '</span>' +
          (cnt != null ? '<span class="font-mono-num text-[10px] opacity-80">' + cnt + '</span>' : '') +
          '</button>'
        );
      }).join('') +
      '</div>';

    return (opts.desktopOnly ? '' : mobileHtml) + '<div class="hidden lg:flex lg:flex-col w-full">' + desktopHtml + '</div>';
  }

  function renderLeadBriefSummary(store, opts) {
    var ld = store.getLeadData();
    var ac = getAc(opts);
    return (
      '<div class="space-y-3">' +
      '  <div class="flex flex-wrap items-center justify-between gap-2">' +
      '    <div class="flex flex-wrap items-center gap-1.5">' +
      '      <span class="px-2 py-0.5 rounded-lg text-[11px] font-bold border ' + ac.soft + '">' + esc(ld.dealLabel) + '</span>' +
      '      <span class="px-2 py-0.5 rounded-lg text-[11px] font-bold bg-slate-100 text-slate-700">' + esc(ld.propertyType) + '</span>' +
      '      <span class="px-2 py-0.5 rounded-lg text-[11px] font-bold bg-rose-50 border border-rose-200 text-rose-700">' + esc(ld.timeframe) + '</span>' +
      '    </div>' +
      '    <button type="button" data-action="set-lead-tab" data-tab="lead_brief" class="text-[11.5px] font-bold ' + ac.text + ' hover:underline cursor-pointer">Весь бриф →</button>' +
      '  </div>' +
      '  <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">' +
      [
        { l: 'Бюджет', v: ld.budgetShort, s: ld.budgetUsd },
        { l: 'Комнат', v: ld.rooms, s: 'раздельная' },
        { l: 'Площадь', v: ld.area, s: 'ориентир' },
        { l: 'Этаж', v: ld.floor, s: 'не крайний' }
      ].map(function (k) {
        return '<div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200/70"><div class="text-[10.5px] text-slate-500">' + esc(k.l) + '</div><div class="text-sm font-extrabold font-mono-num text-slate-900 mt-0.5">' + esc(k.v) + '</div><div class="text-[10px] text-slate-400 truncate">' + esc(k.s) + '</div></div>';
      }).join('') +
      '  </div>' +
      '  <div class="flex items-start gap-2 text-xs text-slate-700"><i data-lucide="map-pin" class="w-3.5 h-3.5 ' + ac.text + ' shrink-0 mt-0.5"></i><span><strong>' + esc(ld.district) + '</strong> · м. ' + esc(ld.metros.join(', ')) + ' · ' + esc(ld.complexes[0]) + '</span></div>' +
      '  <div class="flex flex-wrap gap-1.5">' +
      ld.mustHave.slice(0, 3).map(function (t) {
        return '<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-semibold"><i data-lucide="check" class="w-3 h-3"></i>' + esc(t) + '</span>';
      }).join('') +
      ld.dealbreakers.slice(0, 2).map(function (t) {
        return '<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-rose-50 border border-rose-200 text-rose-700 text-[11px] font-semibold"><i data-lucide="x" class="w-3 h-3"></i>' + esc(t) + '</span>';
      }).join('') +
      '  </div>' +
      '</div>'
    );
  }

  function renderLeadMatchRowCard(m, opts, store) {
    var ac = getAc(opts);
    var safe = !!(opts && opts.safe);
    var showBadge = m.showingStatus === 'SCHEDULED'
      ? '<span class="px-2 py-0.5 rounded-full text-[10.5px] font-bold bg-amber-50 border border-amber-200 text-amber-800 inline-flex items-center gap-1"><i data-lucide="clock" class="w-3 h-3"></i>Показ: ' + esc(m.showingDate) + '</span>'
      : m.showingStatus === 'DONE'
      ? '<span class="px-2 py-0.5 rounded-full text-[10.5px] font-bold bg-emerald-50 border border-emerald-200 text-emerald-700 inline-flex items-center gap-1"><i data-lucide="check-circle-2" class="w-3 h-3"></i>Показ прошёл</span>'
      : '<span class="px-2 py-0.5 rounded-full text-[10.5px] font-semibold bg-slate-100 text-slate-600">Без показа</span>';

    return (
      '<article class="p-3 rounded-2xl border transition ' + (m.isMain ? 'bg-blue-50/35 border-blue-200' : 'bg-white border-slate-200/80') + ' flex flex-col sm:flex-row sm:items-center gap-3">' +
      '  <div class="flex items-center gap-3 min-w-0 flex-1">' +
      '    <button type="button" data-action="open-lightbox" data-idx="' + m.photoIdx + '" class="relative w-20 h-14 rounded-xl overflow-hidden bg-slate-200 shrink-0 cursor-zoom-in group">' +
      '      <img src="' + esc(m.photoUrl) + '" alt="' + esc(m.shortTitle) + '" class="w-full h-full object-cover transition group-hover:scale-105" />' +
      '      <span class="absolute top-1 left-1 px-1.5 py-0.5 rounded bg-slate-950/75 text-white font-mono-num text-[9.5px] font-bold">' + esc(m.code) + '</span>' +
      '    </button>' +
      S.renderMatchRing(m.match, { dark: false }) +
      '    <div class="min-w-0 flex-1 space-y-1">' +
      '      <div class="flex flex-wrap items-center gap-1.5">' +
      '        <span class="text-xs font-extrabold text-slate-900 truncate">' + esc(m.shortTitle) + '</span>' +
      (m.isMain ? '<span class="px-1.5 py-0.5 rounded bg-white border border-blue-200 text-[#043f88] text-[10px] font-bold inline-flex items-center gap-0.5"><i data-lucide="pin" class="w-2.5 h-2.5"></i>Основной' + (m.hasDeal ? ' · Сделка' : '') + '</span>' : '') +
      '      </div>' +
      '      <div class="text-[11px] text-slate-500 truncate">' + esc(m.address) + '</div>' +
      '      <div class="flex flex-wrap items-center gap-1.5">' +
      '        <span class="font-mono-num text-xs font-extrabold text-slate-900">' + esc(m.price) + '</span>' +
      showBadge +
      (m.offerAmount ? '<span class="px-2 py-0.5 rounded-full text-[10.5px] font-bold bg-violet-50 border border-violet-200 text-violet-700 font-mono-num">Офер: ' + esc(m.offerAmount) + '</span>' : '') +
      '      </div>' +
      '    </div>' +
      '  </div>' +
      (safe
        ? '<div class="flex items-center gap-1.5 shrink-0">' +
          ['LIKE', 'THINKING', 'DISLIKE'].map(function (rk) {
            var active = m.reaction === rk;
            var icon = rk === 'LIKE' ? 'thumbs-up' : rk === 'THINKING' ? 'help-circle' : 'thumbs-down';
            var label = rk === 'LIKE' ? 'Нравится' : rk === 'THINKING' ? 'Думаю' : 'Мимо';
            var cls = active ? (rk === 'LIKE' ? 'bg-emerald-600 text-white border-emerald-600' : rk === 'DISLIKE' ? 'bg-rose-600 text-white border-rose-600' : 'bg-amber-500 text-white border-amber-500') : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50';
            return '<button type="button" data-action="set-match-reaction" data-prop="' + esc(m.id) + '" data-reaction="' + rk + '" class="tap-btn h-8 px-2.5 rounded-lg border text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer ' + cls + '"><i data-lucide="' + icon + '" class="w-3.5 h-3.5"></i><span class="hidden md:inline">' + label + '</span></button>';
          }).join('') +
          '</div>'
        : '<div class="flex flex-wrap sm:flex-col lg:flex-row items-stretch sm:items-end lg:items-center gap-1.5 shrink-0">' +
          (m.showingStatus === 'NONE'
            ? '<button type="button" data-action="schedule-match-showing" data-prop="' + esc(m.id) + '" class="tap-btn h-8 px-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-[11px] font-bold cursor-pointer">Показ</button>'
            : m.showingStatus === 'SCHEDULED'
            ? '<button type="button" data-action="complete-match-showing" data-prop="' + esc(m.id) + '" class="tap-btn h-8 px-2.5 rounded-lg bg-violet-50 hover:bg-violet-100 border border-violet-200 text-violet-800 text-[11px] font-bold cursor-pointer">Завершить + Офер</button>'
            : '') +
          (m.canOpenObject
            ? '<button type="button" data-action="open-property-from-lead" data-testid="jump-to-property-904" class="tap-btn h-8 px-2.5 rounded-lg text-[11px] font-bold cursor-pointer ' + ac.btn + '">Открыть #904 →</button>'
            : (!m.isMain ? '<button type="button" data-action="pin-main-match" data-prop="' + esc(m.id) + '" title="Закрепить основным" class="tap-btn h-8 px-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 text-[11px] font-bold cursor-pointer inline-flex items-center gap-1"><i data-lucide="pin" class="w-3 h-3"></i><span class="hidden lg:inline">Основной</span></button>' : '')) +
          '  <button type="button" data-action="remove-lead-match" data-prop="' + esc(m.id) + '" title="Убрать из подборки" aria-label="Убрать из подборки" class="tap-btn h-8 w-8 rounded-lg border border-slate-200 bg-white hover:bg-rose-50 hover:border-rose-200 text-slate-400 hover:text-rose-600 flex items-center justify-center cursor-pointer"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>' +
          '</div>') +
      '</article>'
    );
  }

  function renderLeadShortlistPreview(store, opts, limit) {
    var st = store.getState();
    var ac = getAc(opts);
    var items = st.leadMatches.slice(0, limit || 3);
    return (
      '<div class="space-y-2.5">' +
      '  <div class="flex items-center justify-between gap-2">' +
      '    <h3 class="text-xs font-extrabold text-slate-800 inline-flex items-center gap-1.5"><i data-lucide="building-2" class="w-4 h-4 ' + ac.text + '"></i>Подборка объектов (' + st.leadMatches.length + ')</h3>' +
      '    <button type="button" data-action="set-lead-tab" data-tab="lead_matches" class="text-[11.5px] font-bold ' + ac.text + ' hover:underline cursor-pointer">Открыть все →</button>' +
      '  </div>' +
      '  <div class="space-y-2">' +
      items.map(function (m) { return renderLeadMatchRowCard(m, opts, store); }).join('') +
      '  </div>' +
      '</div>'
    );
  }

  function renderLeadSearchMap(store, opts) {
    opts = opts || {};
    var st = store.getState();
    var ac = getAc(opts);
    var hCls = opts.heightClass || 'h-56';
    var selId = st.leadMapPinId || 'mp_904';
    var active = st.leadMatches[0];
    for (var i = 0; i < st.leadMatches.length; i++) {
      if (st.leadMatches[i].id === selId) { active = st.leadMatches[i]; break; }
    }

    var pins = st.leadMatches.map(function (m) {
      var on = active && m.id === active.id;
      return (
        '<g class="arch-map-pin" data-action="select-lead-map-pin" data-pin="' + esc(m.id) + '">' +
        '  <circle cx="' + m.mapX + '%" cy="' + m.mapY + '%" r="' + (on ? 17 : 13) + '" fill="' + (on ? ac.hex : '#ffffff') + '" stroke="' + ac.hex + '" stroke-width="2.5" />' +
        '  <text x="' + m.mapX + '%" y="' + m.mapY + '%" dy="3.5" text-anchor="middle" font-size="8.5" font-weight="800" font-family="JetBrains Mono, monospace" fill="' + (on ? '#ffffff' : '#0f172a') + '">' + esc(m.code.replace('#', '')) + '</text>' +
        '</g>'
      );
    }).join('');

    return (
      '<div class="arch-map-wrap ' + hCls + ' border border-slate-200 bg-[#edf2f8]">' +
      '  <svg viewBox="0 0 600 260" class="w-full h-full" preserveAspectRatio="xMidYMid slice">' +
      '    <defs><pattern id="leadGrid" width="36" height="36" patternUnits="userSpaceOnUse"><path d="M 36 0 L 0 0 0 36" fill="none" stroke="#cbd5e1" stroke-width="0.6" opacity="0.55"/></pattern></defs>' +
      '    <rect width="600" height="260" fill="#eef3f9" />' +
      '    <rect width="600" height="260" fill="url(#leadGrid)" />' +
      '    <path d="M 0 190 Q 220 120 600 155" stroke="#ffffff" stroke-width="14" fill="none" />' +
      '    <path d="M 180 0 Q 260 130 340 260" stroke="#ffffff" stroke-width="11" fill="none" />' +
      '    <circle cx="51%" cy="52%" r="128" fill="' + ac.hex + '" opacity="0.08" stroke="' + ac.hex + '" stroke-width="1.5" stroke-dasharray="6 5" />' +
      '    <g><circle cx="72%" cy="28%" r="5" fill="#2563eb" /><text x="72%" y="22%" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">м. Дворец Спорта</text></g>' +
      '    <g><circle cx="24%" cy="74%" r="5" fill="#2563eb" /><text x="24%" y="83%" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">м. Олимпийская</text></g>' +
      pins +
      '  </svg>' +
      '  <div class="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-lg bg-white/95 border border-slate-200 text-[10.5px] font-bold text-slate-700 shadow-sm">Зона поиска · Печерский р-н (радиус 1.2 км)</div>' +
      (active && !opts.compactOverlay
        ? '<div class="absolute bottom-2.5 left-2.5 right-2.5 sm:right-auto sm:max-w-xs px-3 py-2 rounded-xl bg-white/95 border border-slate-200 shadow-md flex items-center justify-between gap-3">' +
          '  <div class="min-w-0"><div class="text-xs font-extrabold text-slate-900 truncate">' + esc(active.code) + ' · ' + esc(active.price) + ' (' + active.match + '%)</div><div class="text-[10.5px] text-slate-500 truncate">' + esc(active.address) + '</div></div>' +
          (active.canOpenObject ? '<button type="button" data-action="open-property-from-lead" class="px-2.5 py-1 rounded-lg text-[10.5px] font-bold shrink-0 cursor-pointer ' + ac.btn + '">Открыть</button>' : '') +
          '</div>'
        : '') +
      '</div>'
    );
  }

  function renderLeadBriefTab(store, opts) {
    var st = store.getState();
    var ld = store.getLeadData();
    var ac = getAc(opts);
    var safe = !!(opts && opts.safe);

    var noteHtml = safe ? '' : (
      '<section class="space-y-2">' +
      '  <div class="flex items-center justify-between gap-2">' +
      '    <h3 class="text-xs font-extrabold text-slate-800 inline-flex items-center gap-1.5"><i data-lucide="sticky-note" class="w-4 h-4 ' + ac.text + '"></i>Заметка по заявке</h3>' +
      '    <button type="button" data-action="toggle-lead-note-edit" class="text-xs font-bold ' + ac.text + ' hover:underline cursor-pointer">' + (st.leadNoteEditing ? 'Отмена' : 'Редактировать') + '</button>' +
      '  </div>' +
      (st.leadNoteEditing
        ? '<form data-action="save-lead-note-form" class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">' +
          '  <textarea name="leadNote" rows="3" class="w-full rounded-lg border border-slate-300 bg-white p-2.5 text-xs text-slate-900">' + esc(st.leadNote) + '</textarea>' +
          '  <div class="flex justify-end"><button type="submit" class="tap-btn h-8 px-3.5 rounded-lg text-xs font-bold cursor-pointer ' + ac.btn + '">Сохранить заметку</button></div>' +
          '</form>'
        : '<button type="button" data-action="toggle-lead-note-edit" class="w-full text-left p-3.5 rounded-xl bg-slate-50 hover:bg-slate-100/80 border border-slate-200/80 text-[13px] leading-relaxed text-slate-700 cursor-pointer">' + esc(st.leadNote) + '</button>') +
      '</section>'
    );

    var groups = [
      {
        title: 'Основные параметры',
        icon: 'layout-grid',
        rows: [
          ['Тип сделки', ld.dealLabel],
          ['Категория', ld.category],
          ['Бюджет', ld.budgetLabel],
          ['Комнат', ld.rooms],
          ['Площадь', ld.area],
          ['Этаж', ld.floor]
        ]
      },
      {
        title: 'Дом и требования',
        icon: 'building-2',
        rows: [
          ['Фонд / класс', ld.buildingType],
          ['Кто проживает', ld.residents],
          ['Срок аренды', ld.rentDuration],
          ['Оплата', ld.paymentMethod]
        ]
      },
      {
        title: 'Локация поиска',
        icon: 'map-pin',
        rows: [
          ['Город', ld.city],
          ['Район', ld.district],
          ['Метро', ld.metros.join(', ')],
          ['Целевые ЖК', ld.complexes.join(', ')]
        ]
      },
      {
        title: 'Служба и источник',
        icon: 'file-check-2',
        rows: [
          ['Срочность', ld.timeframe],
          ['Приоритет', ld.priority],
          ['Источник', ld.source],
          ['Создана', ld.createdAt]
        ]
      }
    ];

    return (
      '<div class="space-y-5">' +
      noteHtml +
      '  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">' +
      groups.map(function (g) {
        return (
          '<section class="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80 space-y-2.5">' +
          '  <h4 class="text-xs font-extrabold text-slate-900 inline-flex items-center gap-1.5"><i data-lucide="' + g.icon + '" class="w-3.5 h-3.5 ' + ac.text + '"></i>' + esc(g.title) + '</h4>' +
          '  <dl class="divide-y divide-slate-200/60">' +
          g.rows.map(function (r) {
            return '<div class="py-1.5 flex items-baseline justify-between gap-3 text-xs"><dt class="text-slate-500">' + esc(r[0]) + '</dt><dd class="font-bold text-slate-900 text-right">' + esc(r[1]) + '</dd></div>';
          }).join('') +
          '  </dl>' +
          '</section>'
        );
      }).join('') +
      '  </div>' +
      '  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">' +
      '    <div class="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200/80 space-y-2">' +
      '      <h4 class="text-xs font-extrabold text-emerald-900 inline-flex items-center gap-1.5"><i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-600"></i>Обязательно должно быть</h4>' +
      '      <div class="flex flex-wrap gap-1.5">' + ld.mustHave.map(function (t) { return '<span class="px-2.5 py-1 rounded-lg bg-white border border-emerald-200 text-xs font-semibold text-emerald-900">' + esc(t) + '</span>'; }).join('') + '</div>' +
      '    </div>' +
      '    <div class="p-4 rounded-2xl bg-rose-50/60 border border-rose-200/80 space-y-2">' +
      '      <h4 class="text-xs font-extrabold text-rose-900 inline-flex items-center gap-1.5"><i data-lucide="ban" class="w-4 h-4 text-rose-600"></i>Категорично не подходит</h4>' +
      '      <div class="flex flex-wrap gap-1.5">' + ld.dealbreakers.map(function (t) { return '<span class="px-2.5 py-1 rounded-lg bg-white border border-rose-200 text-xs font-semibold text-rose-800">' + esc(t) + '</span>'; }).join('') + '</div>' +
      '    </div>' +
      '  </div>' +
      '</div>'
    );
  }

  function renderLeadLocationTab(store, opts) {
    var ld = store.getLeadData();
    var st = store.getState();
    var ac = getAc(opts);
    return (
      '<div class="space-y-4">' +
      '  <div class="flex flex-wrap items-center justify-between gap-2">' +
      '    <div><h3 class="text-sm font-extrabold text-slate-900">Карта зоны поиска</h3><p class="text-xs text-slate-500 mt-0.5">' + esc(ld.city) + ', ' + esc(ld.district) + ' · м. ' + esc(ld.metros.join(', ')) + '</p></div>' +
      '    <span class="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-[11px] font-bold font-mono-num">' + st.leadMatches.length + ' объекта в зоне</span>' +
      '  </div>' +
      renderLeadSearchMap(store, Object.assign({}, opts, { heightClass: 'h-72' })) +
      '  <div class="grid grid-cols-1 md:grid-cols-3 gap-3">' +
      st.leadMatches.map(function (m) {
        return (
          '<button type="button" data-action="select-lead-map-pin" data-pin="' + esc(m.id) + '" class="p-3 rounded-xl border text-left transition cursor-pointer ' +
          (st.leadMapPinId === m.id ? ac.soft + ' border' : 'bg-white border-slate-200 hover:bg-slate-50') + '">' +
          '  <div class="flex items-center justify-between text-xs font-extrabold"><span class="font-mono-num">' + esc(m.code) + '</span><span>' + m.match + '%</span></div>' +
          '  <div class="text-xs font-bold text-slate-900 truncate mt-1">' + esc(m.price) + '</div>' +
          '  <div class="text-[11px] text-slate-500 truncate mt-0.5">' + esc(m.address) + '</div>' +
          '</button>'
        );
      }).join('') +
      '  </div>' +
      '</div>'
    );
  }

  function renderLeadClientTab(store, opts) {
    var st = store.getState();
    var ld = store.getLeadData();
    var calls = st.leadFeed.filter(function (e) { return e.type === 'CALL'; });
    var ac = getAc(opts);

    return (
      '<div class="grid grid-cols-1 xl:grid-cols-12 gap-5">' +
      '  <div class="xl:col-span-7 space-y-4">' +
      '    <section class="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80 space-y-3">' +
      '      <h3 class="text-xs font-extrabold text-slate-900">Контакты клиента и созаявителя</h3>' +
      ld.clients.map(function (cl) {
        return (
          '<div class="p-3 rounded-xl bg-white border border-slate-200/80 flex flex-wrap items-center justify-between gap-3">' +
          '  <div class="flex items-center gap-3 min-w-0">' +
          '    <div class="w-9 h-9 rounded-xl border shrink-0 flex items-center justify-center text-xs font-extrabold ' + (cl.isPrimary ? ac.soft : 'bg-slate-100 text-slate-700 border-slate-200') + '">' + esc(cl.initials) + '</div>' +
          '    <div class="min-w-0"><div class="text-xs font-extrabold text-slate-900">' + esc(cl.name) + ' <span class="font-normal text-slate-500">· ' + esc(cl.role) + '</span></div><div class="text-xs font-mono-num font-bold text-slate-800 mt-0.5">' + esc(cl.phone) + ' <span class="font-sans font-normal text-slate-400">· ' + esc(cl.telegram) + '</span></div></div>' +
          '  </div>' +
          '  <div class="flex items-center gap-1.5"><button type="button" data-action="copy-text" data-text="' + esc(cl.phone) + '" data-msg="Телефон скопирован" class="h-7 px-2 rounded-lg border border-slate-200 bg-slate-50 text-[11px] font-semibold text-slate-700 cursor-pointer">Копия</button>' + S.renderMessengerIcons(cl.phone, { dark: false }) + '</div>' +
          '</div>'
        );
      }).join('') +
      '    </section>' +
      '    <section class="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80">' + S.renderAgentBlock(store, { dark: false, accent: opts.accent }) + '</section>' +
      '  </div>' +
      '  <div class="xl:col-span-5 space-y-4">' +
      '    <section class="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80">' + renderLeadCallBlock(store, opts) + '</section>' +
      '    <section class="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80 space-y-2.5">' +
      '      <div class="flex items-center justify-between"><h3 class="text-xs font-extrabold text-slate-900">История прозвонов</h3><span class="font-mono-num text-[11px] font-bold text-slate-500">' + calls.length + '</span></div>' +
      calls.map(function (ev) {
        return '<div class="p-2.5 rounded-xl bg-white border border-slate-200/80 space-y-1"><div class="flex items-center justify-between text-xs"><strong class="text-slate-900">' + esc(ev.title) + '</strong><span class="font-mono-num text-[10.5px] text-slate-400">' + esc(ev.time) + '</span></div><p class="text-[11.5px] text-slate-600">' + esc(ev.desc) + '</p></div>';
      }).join('') +
      '    </section>' +
      '  </div>' +
      '</div>'
    );
  }

  function renderLeadMatchesTab(store, opts) {
    var st = store.getState();
    var ac = getAc(opts);
    var safe = !!(opts && opts.safe);
    var f = st.leadMatchesFilter || 'ALL';

    var list = st.leadMatches.filter(function (m) {
      if (f === 'SHOWING') return m.showingStatus === 'SCHEDULED' || m.showingStatus === 'DONE';
      if (f === 'OFFER') return !!m.offerAmount;
      return true;
    });

    var autoMatchTray = (!safe && st.leadAutoMatchOpen)
      ? '<div data-testid="automatch-tray" class="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-3">' +
        '  <div class="flex items-center justify-between gap-2">' +
        '    <div class="text-xs font-extrabold text-emerald-950 inline-flex items-center gap-1.5"><i data-lucide="sparkles" class="w-4 h-4 text-emerald-600"></i>Подходящие из базы CRM (' + st.leadCandidates.length + ')</div>' +
        '    <button type="button" data-action="toggle-lead-automatch" class="text-xs font-bold text-emerald-800 hover:underline cursor-pointer">Скрыть</button>' +
        '  </div>' +
        (st.leadCandidates.length
          ? '<div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">' +
            st.leadCandidates.map(function (c) {
              return (
                '<div class="p-3 rounded-xl bg-white border border-emerald-200 flex items-center justify-between gap-3">' +
                '  <div class="flex items-center gap-2.5 min-w-0">' +
                '    <img src="' + esc(c.photoUrl) + '" alt="" class="w-14 h-11 rounded-lg object-cover shrink-0" />' +
                '    <div class="min-w-0"><div class="text-xs font-extrabold text-slate-900 truncate">' + esc(c.code) + ' · ' + esc(c.price) + ' <span class="text-emerald-700 font-mono-num">(' + c.match + '%)</span></div><div class="text-[11px] text-slate-500 truncate">' + esc(c.address) + '</div></div>' +
                '  </div>' +
                '  <button type="button" data-action="add-lead-candidate" data-prop="' + esc(c.id) + '" class="tap-btn h-8 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold shrink-0 cursor-pointer">+ В подборку</button>' +
                '</div>'
              );
            }).join('') +
            '</div>'
          : '<div class="text-xs text-emerald-800/80">Все найденные объекты уже добавлены в подборку.</div>') +
        '</div>'
      : '';

    return (
      '<div class="space-y-4">' +
      '  <div class="flex flex-wrap items-center justify-between gap-2.5 pb-3 border-b border-slate-200/80">' +
      '    <div class="flex flex-wrap gap-1.5">' +
      [
        { id: 'ALL', l: 'Все', c: st.leadMatches.length },
        { id: 'SHOWING', l: 'С показом', c: st.leadMatches.filter(function (m) { return m.showingStatus !== 'NONE'; }).length },
        { id: 'OFFER', l: 'С офером', c: st.leadMatches.filter(function (m) { return !!m.offerAmount; }).length }
      ].map(function (fl) {
        var on = f === fl.id;
        return '<button type="button" data-action="set-lead-matches-filter" data-filter="' + fl.id + '" class="h-8 px-3 rounded-lg text-xs font-bold border inline-flex items-center gap-1.5 cursor-pointer ' + (on ? ac.btn + ' border-transparent' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50') + '"><span>' + fl.l + '</span><span class="font-mono-num text-[10.5px] opacity-80">' + fl.c + '</span></button>';
      }).join('') +
      '    </div>' +
      (!safe
        ? '<div class="flex items-center gap-2">' +
          '  <button type="button" data-action="toggle-lead-automatch" data-testid="automatch-toggle-btn" class="tap-btn h-8 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"><i data-lucide="sparkles" class="w-3.5 h-3.5"></i><span>+ Автоподбор (' + st.leadCandidates.length + ')</span></button>' +
          '  <button type="button" data-action="set-lead-tab" data-tab="lead_presentation" class="tap-btn h-8 px-3 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold cursor-pointer">Отправить клиенту</button>' +
          '</div>'
        : '') +
      '  </div>' +
      autoMatchTray +
      (list.length
        ? '<div class="space-y-2.5">' + list.map(function (m) { return renderLeadMatchRowCard(m, opts, store); }).join('') + '</div>'
        : '<div class="py-10 text-center text-xs text-slate-400">В этом фильтре пока нет объектов.</div>') +
      '</div>'
    );
  }

  function renderLeadRelationsTab(store, opts) {
    var st = store.getState();
    var ld = store.getLeadData();
    var ac = getAc(opts);
    var deal = st.deals[0];
    var openTasks = st.leadTasks.filter(function (t) { return !t.done; }).length;

    return (
      '<div class="space-y-5">' +
      '  <section class="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80 space-y-3">' +
      '    <div class="flex flex-wrap items-center justify-between gap-2">' +
      '      <div><div class="flex items-center gap-2"><span class="font-mono-num text-[11px] font-bold px-2 py-0.5 rounded-md bg-blue-50 text-[#043f88] border border-blue-200">#' + esc(deal.id) + '</span><span class="text-sm font-extrabold text-slate-900">' + esc(deal.title) + '</span></div><p class="text-xs text-slate-500 mt-0.5">' + esc(deal.nextStep) + ' · ' + esc(deal.agent) + '</p></div>' +
      '      <div class="flex items-center gap-2.5"><span class="font-mono-num text-sm font-extrabold text-slate-900">' + esc(deal.amountRent) + '</span><button type="button" data-action="advance-deal" data-deal="' + esc(deal.id) + '" class="tap-btn h-8 px-3 rounded-lg text-xs font-bold cursor-pointer ' + ac.btn + '">След. этап →</button></div>' +
      '    </div>' +
      '    <div class="flex gap-1.5">' + deal.pipelineSteps.map(function (lbl, i) {
        return '<div class="flex-1 min-w-0 space-y-1"><div class="h-1.5 rounded-full" style="background:' + (i <= deal.stepIndex ? ac.hex : '#e2e8f0') + ';opacity:' + (i < deal.stepIndex ? '0.5' : '1') + '"></div><div class="text-[10.5px] font-semibold truncate ' + (i === deal.stepIndex ? 'text-slate-900' : 'text-slate-400') + '">' + esc(lbl) + '</div></div>';
      }).join('') + '</div>' +
      '  </section>' +

      '  <section class="space-y-2.5">' +
      '    <h3 class="text-xs font-extrabold text-slate-900">Ценовые предложения (оферы · ' + st.leadOffers.length + ')</h3>' +
      '    <form data-action="add-lead-offer-form" class="p-3 rounded-xl bg-slate-50 border border-slate-200/80 grid grid-cols-1 sm:grid-cols-12 gap-2">' +
      '      <select name="offerPropId" class="sm:col-span-3 h-8 rounded-lg border border-slate-300 bg-white px-2 text-xs font-semibold">' +
      st.leadMatches.map(function (m) { return '<option value="' + esc(m.id) + '">' + esc(m.code) + ' · ' + esc(m.price) + '</option>'; }).join('') +
      '      </select>' +
      '      <input type="text" name="offerAmount" placeholder="Сумма, напр. 24 000 UAH" class="sm:col-span-3 h-8 rounded-lg border border-slate-300 bg-white px-2.5 text-xs" />' +
      '      <input type="text" name="offerComment" placeholder="Комментарий к оферу…" class="sm:col-span-4 h-8 rounded-lg border border-slate-300 bg-white px-2.5 text-xs" />' +
      '      <button type="submit" class="sm:col-span-2 tap-btn h-8 rounded-lg text-xs font-bold cursor-pointer ' + ac.btn + '">+ Офер</button>' +
      '    </form>' +
      '    <div class="space-y-2">' +
      st.leadOffers.map(function (o) {
        return (
          '<div class="p-3 rounded-xl bg-white border border-slate-200/80 flex flex-wrap items-center justify-between gap-3">' +
          '  <div class="min-w-0 flex-1"><div class="flex items-center gap-2"><span class="font-mono-num text-[11px] font-bold px-1.5 py-0.5 rounded bg-violet-50 text-violet-700">' + esc(o.propCode) + '</span><span class="text-xs font-extrabold text-slate-900 font-mono-num">' + esc(o.amount) + '</span><span class="text-[11px] text-slate-400">' + esc(o.date) + '</span></div><p class="text-xs text-slate-600 mt-1">' + esc(o.comment) + '</p></div>' +
          '  <div class="flex gap-1">' +
          [{ l: 'В процессе', t: 'amber' }, { l: 'Принято', t: 'emerald' }, { l: 'Отклонено', t: 'rose' }].map(function (sOpt) {
            return '<button type="button" data-action="set-lead-offer-status" data-offer="' + esc(o.id) + '" data-status="' + sOpt.l + '" data-tone="' + sOpt.t + '" class="px-2 py-1 rounded-md border text-[10.5px] font-bold cursor-pointer ' + (o.status === sOpt.l ? S.toneBadgeStyles(sOpt.t, false) : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50') + '">' + sOpt.l + '</button>';
          }).join('') +
          '  </div>' +
          '</div>'
        );
      }).join('') +
      '    </div>' +
      '  </section>' +

      '  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">' +
      '    <section class="space-y-2.5">' +
      '      <h3 class="text-xs font-extrabold text-slate-900">Задачи по заявке (' + openTasks + ' активных)</h3>' +
      '      <form data-action="add-lead-task-form" class="flex gap-1.5"><input type="text" name="leadTaskTitle" data-lead-task-input="true" value="' + esc(st.leadTaskDraft) + '" placeholder="Новая задача…" class="flex-1 h-8 rounded-lg border border-slate-300 bg-white px-2.5 text-xs" /><button type="submit" class="tap-btn h-8 px-3 rounded-lg text-xs font-bold cursor-pointer ' + ac.btn + '">+</button></form>' +
      st.leadTasks.map(function (tk) {
        return '<button type="button" data-action="toggle-lead-task" data-task="' + esc(tk.id) + '" class="w-full p-2.5 rounded-xl bg-white border border-slate-200/80 flex items-start gap-2.5 text-left cursor-pointer"><span class="w-4 h-4 mt-0.5 rounded border shrink-0 flex items-center justify-center ' + (tk.done ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-300 bg-white') + '">' + (tk.done ? '<i data-lucide="check" class="w-3 h-3"></i>' : '') + '</span><span class="min-w-0 flex-1"><span class="text-xs font-bold block ' + (tk.done ? 'line-through opacity-55 text-slate-500' : 'text-slate-900') + '">' + esc(tk.title) + '</span><span class="text-[11px] text-slate-400">' + esc(tk.due) + '</span></span></button>';
      }).join('') +
      '    </section>' +
      '    <section class="space-y-2.5">' +
      '      <h3 class="text-xs font-extrabold text-slate-900">Договоры</h3>' +
      '      <div class="p-3.5 rounded-xl bg-emerald-50/60 border border-emerald-200 space-y-1.5">' +
      '        <div class="flex items-center justify-between text-xs"><strong class="text-emerald-950">' + esc(ld.agreement.title) + '</strong><span class="px-2 py-0.5 rounded-full bg-white border border-emerald-200 text-emerald-700 text-[10.5px] font-bold">' + esc(ld.agreement.status) + '</span></div>' +
      '        <div class="text-xs font-mono-num text-emerald-900">' + esc(ld.agreement.number) + ' · ' + esc(ld.agreement.date) + '</div>' +
      '        <div class="text-[11.5px] text-emerald-800">Комиссия: ' + esc(ld.agreement.commission) + '</div>' +
      '      </div>' +
      '    </section>' +
      '  </div>' +
      '</div>'
    );
  }

  function renderLeadFeedTab(store, opts) {
    opts = opts || {};
    var st = store.getState();
    var ld = store.getLeadData();
    var ac = getAc(opts);
    var ff = st.leadFeedFilter || 'ALL';
    var filtered = st.leadFeed.filter(function (ev) { return ff === 'ALL' || ev.type === ff; });

    return (
      '<div class="space-y-4">' +
      '  <div class="flex flex-wrap gap-1.5 pb-2.5 border-b border-slate-200/80">' +
      [
        { id: 'ALL', l: 'Все' },
        { id: 'CALL', l: 'Звонки' },
        { id: 'SHOWING', l: 'Показы' },
        { id: 'OFFER', l: 'Оферы' },
        { id: 'MESSAGE', l: 'Подборки' },
        { id: 'CHANGE', l: 'Изменения' },
        { id: 'COMMENT', l: 'Заметки' }
      ].map(function (fl) {
        var on = ff === fl.id;
        return '<button type="button" data-action="set-lead-feed-filter" data-filter="' + fl.id + '" class="px-2.5 py-1 rounded-lg text-[11.5px] font-bold border cursor-pointer ' + (on ? ac.btn + ' border-transparent' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50') + '">' + fl.l + '</button>';
      }).join('') +
      '  </div>' +

      '  <form data-action="submit-lead-comment" class="p-3 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2.5">' +
      '    <div class="flex flex-wrap gap-1">' +
      [{ id: 'COMMENT', l: 'Заметка' }, { id: 'CALL', l: 'Итог звонка' }, { id: 'SHOWING', l: 'Отчёт о показе' }, { id: 'OFFER', l: 'Офер' }].map(function (tp) {
        var on = st.leadCommentType === tp.id;
        return '<button type="button" data-action="set-lead-comment-type" data-type="' + tp.id + '" class="px-2 py-0.5 rounded-md text-[11px] font-bold border cursor-pointer ' + (on ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-200') + '">' + tp.l + '</button>';
      }).join('') +
      '    </div>' +
      '    <textarea name="leadComment" data-lead-comment-input="true" rows="2" placeholder="Записать комментарий по заявке…" class="w-full rounded-lg border border-slate-300 bg-white p-2.5 text-xs text-slate-900 resize-none">' + esc(st.leadCommentDraft) + '</textarea>' +
      '    <div class="flex flex-wrap items-center justify-between gap-2">' +
      '      <div class="flex flex-wrap gap-1">' +
      (opts.compact ? [] : ld.quickNotes).map(function (q) {
        return '<button type="button" data-action="apply-lead-quick-note" data-tpl="' + esc(q) + '" class="px-2 py-0.5 rounded bg-white border border-slate-200 hover:bg-slate-100 text-[10.5px] font-semibold text-slate-600 cursor-pointer">' + esc(q) + '</button>';
      }).join('') +
      '      </div>' +
      '      <button type="submit" class="tap-btn h-8 px-3.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ' + ac.btn + '"><i data-lucide="send" class="w-3.5 h-3.5"></i><span>Добавить</span></button>' +
      '    </div>' +
      '  </form>' +

      '  <div class="space-y-2.5">' +
      (filtered.length
        ? filtered.map(function (ev) {
            return (
              '<article class="p-3 rounded-xl bg-white border border-slate-200/80 space-y-1.5">' +
              '  <div class="flex flex-wrap items-center justify-between gap-2">' +
              '    <div class="flex items-center gap-2"><span class="px-1.5 py-0.5 rounded text-[10px] font-bold border ' + S.toneBadgeStyles(ev.tone, false) + '">' + esc(ev.type) + '</span><span class="text-xs font-extrabold text-slate-900">' + esc(ev.title) + '</span></div>' +
              '    <span class="font-mono-num text-[10.5px] text-slate-400">' + esc(ev.time) + '</span>' +
              '  </div>' +
              '  <p class="text-xs text-slate-600 leading-relaxed">' + esc(ev.desc) + '</p>' +
              (ev.stageDiff ? '<div class="text-[11px] font-semibold text-slate-500">' + esc(ev.stageDiff.from) + ' → <strong class="text-slate-900">' + esc(ev.stageDiff.to) + '</strong></div>' : '') +
              '  <div class="text-[10.5px] text-slate-400">' + esc(ev.author) + '</div>' +
              '</article>'
            );
          }).join('')
        : '<div class="py-8 text-center text-xs text-slate-400">В этом фильтре записей нет.</div>') +
      '  </div>' +
      '</div>'
    );
  }

  function renderLeadPresentationTab(store, opts) {
    var st = store.getState();
    var ld = store.getLeadData();
    var ac = getAc(opts);
    var picked = st.leadMatches.filter(function (m) { return st.leadPres.propIds.indexOf(m.id) !== -1; });
    if (!picked.length) picked = st.leadMatches.slice(0, 1);

    return (
      '<div class="grid grid-cols-1 lg:grid-cols-12 gap-5">' +
      '  <div class="lg:col-span-5 space-y-4">' +
      '    <div class="space-y-1.5"><h3 class="text-sm font-extrabold text-slate-900">Конструктор подборки</h3><p class="text-xs text-slate-500">Выберите квартиры и настройки ссылки для клиента.</p></div>' +
      '    <div class="space-y-2">' +
      st.leadMatches.map(function (m) {
        var on = st.leadPres.propIds.indexOf(m.id) !== -1;
        return (
          '<button type="button" data-action="toggle-lead-pres-prop" data-prop="' + esc(m.id) + '" class="w-full p-2.5 rounded-xl border text-left flex items-center gap-2.5 cursor-pointer transition ' + (on ? ac.soft + ' border' : 'bg-white border-slate-200 text-slate-700') + '">' +
          '  <span class="w-4 h-4 rounded border shrink-0 flex items-center justify-center ' + (on ? 'bg-slate-900 border-slate-900 text-white' : 'border-slate-300 bg-white') + '">' + (on ? '<i data-lucide="check" class="w-3 h-3"></i>' : '') + '</span>' +
          '  <img src="' + esc(m.photoUrl) + '" alt="" class="w-12 h-9 rounded-lg object-cover shrink-0" />' +
          '  <div class="min-w-0 flex-1"><div class="text-xs font-extrabold truncate">' + esc(m.code) + ' · ' + esc(m.price) + '</div><div class="text-[11px] opacity-75 truncate">' + esc(m.shortTitle) + '</div></div>' +
          '</button>'
        );
      }).join('') +
      '    </div>' +
      '    <div class="divide-y divide-slate-200/80 border border-slate-200 rounded-xl bg-white overflow-hidden">' +
      [
        { key: 'showPrices', label: 'Показывать цены' },
        { key: 'showAddress', label: 'Показывать точный адрес' },
        { key: 'watermarks', label: 'Водяной знак агентства' }
      ].map(function (sw) {
        var on = !!st.leadPres[sw.key];
        return '<div class="px-3 py-2.5 flex items-center justify-between text-xs"><span class="font-semibold text-slate-800">' + sw.label + '</span><button type="button" data-action="toggle-lead-pres-opt" data-field="' + sw.key + '" class="relative w-9 h-5 rounded-full transition-colors cursor-pointer ' + (on ? 'bg-emerald-500' : 'bg-slate-300') + '"><span class="absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ' + (on ? 'translate-x-4' : '') + '"></span></button></div>';
      }).join('') +
      '    </div>' +
      '    <button type="button" data-action="copy-text" data-text="' + esc(ld.presentationUrl) + '" data-msg="Ссылка на подборку /p/lead-312 скопирована" class="tap-btn w-full h-9 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer ' + ac.btn + '"><i data-lucide="share-2" class="w-3.5 h-3.5"></i><span>Скопировать ссылку подборки</span></button>' +
      '  </div>' +

      '  <div class="lg:col-span-7">' +
      '    <div class="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">' +
      '      <div class="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200/80">' +
      '        <div><div class="text-xs font-extrabold text-slate-900">Превью для Ирины Мельник</div><div class="text-[11px] font-mono-num text-slate-500">' + esc(ld.presentationUrl) + '</div></div>' +
      '        <span class="px-2 py-0.5 rounded-full bg-white border border-slate-200 text-[10.5px] font-bold text-slate-700">' + picked.length + ' варианта</span>' +
      '      </div>' +
      '      <p class="text-xs text-slate-600 leading-relaxed">' + esc(st.leadPres.intro) + '</p>' +
      '      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' +
      picked.map(function (m) {
        return (
          '<div class="rounded-xl bg-white border border-slate-200 overflow-hidden">' +
          '  <div class="relative h-28 bg-slate-200">' +
          '    <img src="' + esc(m.photoUrl) + '" alt="" class="w-full h-full object-cover" />' +
          (st.leadPres.watermarks ? '<span class="absolute inset-0 flex items-center justify-center text-white/60 text-xs font-extrabold tracking-widest -rotate-12 pointer-events-none">DEMO</span>' : '') +
          '    <span class="absolute top-2 left-2 px-2 py-0.5 rounded bg-slate-950/75 text-white text-[10px] font-mono-num font-bold">' + m.match + '% match</span>' +
          '  </div>' +
          '  <div class="p-3 space-y-2">' +
          '    <div class="text-xs font-extrabold text-slate-900 truncate">' + esc(m.shortTitle) + '</div>' +
          '    <div class="text-[11px] text-slate-500 truncate">' + esc(st.leadPres.showAddress ? m.address : 'Печерский р-н (адрес после согласования)') + '</div>' +
          (st.leadPres.showPrices ? '<div class="text-xs font-mono-num font-extrabold text-slate-900">' + esc(m.price) + '</div>' : '') +
          '    <div class="flex gap-1 pt-1 border-t border-slate-100">' +
          [{ id: 'LIKE', l: '👍' }, { id: 'THINKING', l: '🤔' }, { id: 'DISLIKE', l: '👎' }].map(function (r) {
            var active = m.reaction === r.id;
            return '<button type="button" data-action="set-match-reaction" data-prop="' + esc(m.id) + '" data-reaction="' + r.id + '" class="flex-1 h-7 rounded-lg border text-xs cursor-pointer ' + (active ? 'bg-slate-900 text-white border-slate-900' : 'bg-slate-50 border-slate-200 hover:bg-slate-100') + '">' + r.l + '</button>';
          }).join('') +
          '    </div>' +
          '  </div>' +
          '</div>'
        );
      }).join('') +
      '      </div>' +
      '    </div>' +
      '  </div>' +
      '</div>'
    );
  }

  function renderLeadAccessTab(store, opts) {
    var st = store.getState();
    var ld = store.getLeadData();
    return (
      '<div class="space-y-4">' +
      '  <div class="flex flex-wrap items-center justify-between gap-2"><h3 class="text-sm font-extrabold text-slate-900">Права доступа к заявке</h3><span class="text-xs text-slate-500">Создала: ' + esc(ld.createdBy) + ' · ' + esc(ld.createdAt) + '</span></div>' +
      '  <div class="overflow-x-auto border border-slate-200 rounded-xl bg-white">' +
      '    <table class="w-full text-xs border-collapse">' +
      '      <thead><tr class="bg-slate-50 border-b border-slate-200 text-slate-500"><th class="text-left p-3 font-bold">Сотрудник / Отдел</th><th class="text-center p-3 font-bold">Просмотр</th><th class="text-center p-3 font-bold">Редакция</th></tr></thead>' +
      '      <tbody class="divide-y divide-slate-100">' +
      st.leadAccessRows.map(function (r) {
        return '<tr><td class="p-3"><div class="font-bold text-slate-900">' + esc(r.name) + '</div><div class="text-[11px] text-slate-500">' + esc(r.role) + '</div></td>' +
          '<td class="p-3 text-center"><input type="checkbox" ' + (r.view ? 'checked' : '') + ' data-action="toggle-lead-access" data-row="' + esc(r.id) + '" data-col="view" class="w-4 h-4 cursor-pointer" /></td>' +
          '<td class="p-3 text-center"><input type="checkbox" ' + (r.edit ? 'checked' : '') + ' data-action="toggle-lead-access" data-row="' + esc(r.id) + '" data-col="edit" class="w-4 h-4 cursor-pointer" /></td></tr>';
      }).join('') +
      '      </tbody>' +
      '    </table>' +
      '  </div>' +
      '  <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200/80">' +
      '    <span class="text-xs text-slate-500">Последнее обновление: ' + esc(ld.updatedAt) + '</span>' +
      (st.leadArchived
        ? '<button type="button" data-action="restore-lead" class="tap-btn h-8 px-3 rounded-lg bg-emerald-600 text-white text-xs font-bold cursor-pointer">Восстановить заявку</button>'
        : '<button type="button" data-action="toggle-lead-cancel-modal" class="tap-btn h-8 px-3 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold cursor-pointer">Отменить заявку…</button>') +
      '  </div>' +
      '</div>'
    );
  }

  function renderLeadCancelModal(store) {
    var st = store.getState();
    if (!st.leadCancelModalOpen) return '';
    var ld = store.getLeadData();
    return (
      '<div class="fixed inset-0 z-[97] bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4" data-action="close-lead-cancel-backdrop">' +
      '  <div role="dialog" aria-modal="true" aria-label="Отмена заявки" class="bg-white text-slate-900 rounded-2xl border border-slate-200 shadow-2xl max-w-md w-full p-5 space-y-4">' +
      '    <div class="flex items-start justify-between gap-2">' +
      '      <div><h3 class="text-base font-extrabold">Отменить заявку ' + esc(ld.number) + '?</h3><p class="text-xs text-slate-500 mt-0.5">Выберите причину закрытия в архив (демо).</p></div>' +
      '      <button type="button" data-action="toggle-lead-cancel-modal" class="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center cursor-pointer"><i data-lucide="x" class="w-4 h-4"></i></button>' +
      '    </div>' +
      '    <div class="space-y-1.5">' +
      ld.cancelReasons.map(function (r) {
        return '<button type="button" data-action="confirm-lead-cancel" data-reason="' + esc(r) + '" class="w-full p-2.5 rounded-xl border border-slate-200 hover:border-rose-300 hover:bg-rose-50 text-left text-xs font-semibold text-slate-800 cursor-pointer transition">' + esc(r) + '</button>';
      }).join('') +
      '    </div>' +
      '  </div>' +
      '</div>'
    );
  }

  function renderLeadSecondaryTab(store, opts) {
    var tab = (opts && opts.leadTab) || store.getState().leadTab;
    if (tab === 'lead_brief') return renderLeadBriefTab(store, opts);
    if (tab === 'lead_location') return renderLeadLocationTab(store, opts);
    if (tab === 'lead_client') return renderLeadClientTab(store, opts);
    if (tab === 'lead_matches') return renderLeadMatchesTab(store, opts);
    if (tab === 'lead_relations') return renderLeadRelationsTab(store, opts);
    if (tab === 'lead_feed') return renderLeadFeedTab(store, opts);
    if (tab === 'lead_presentation') return renderLeadPresentationTab(store, opts);
    if (tab === 'lead_access') return renderLeadAccessTab(store, opts);
    return null;
  }

  window.CRM_LEAD_UI = {
    getLeadNavCounts: getLeadNavCounts,
    getLeadTabTitles: getLeadTabTitles,
    renderLeadArchivedBanner: renderLeadArchivedBanner,
    renderLeadStageDropdown: renderLeadStageDropdown,
    renderLeadFunnelBar: renderLeadFunnelBar,
    renderLeadActionsMenu: renderLeadActionsMenu,
    renderLeadCallBlock: renderLeadCallBlock,
    renderLeadClientBlock: renderLeadClientBlock,
    renderLeadGroupedNav: renderLeadGroupedNav,
    renderLeadBriefSummary: renderLeadBriefSummary,
    renderLeadMatchRowCard: renderLeadMatchRowCard,
    renderLeadShortlistPreview: renderLeadShortlistPreview,
    renderLeadSearchMap: renderLeadSearchMap,
    renderLeadBriefTab: renderLeadBriefTab,
    renderLeadLocationTab: renderLeadLocationTab,
    renderLeadClientTab: renderLeadClientTab,
    renderLeadMatchesTab: renderLeadMatchesTab,
    renderLeadRelationsTab: renderLeadRelationsTab,
    renderLeadFeedTab: renderLeadFeedTab,
    renderLeadPresentationTab: renderLeadPresentationTab,
    renderLeadAccessTab: renderLeadAccessTab,
    renderLeadSecondaryTab: renderLeadSecondaryTab,
    renderLeadCancelModal: renderLeadCancelModal
  };
})();
