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

  function themeClasses(opts) {
    var dark = !!(opts && opts.dark);
    var accent = (opts && opts.accent) || (dark ? 'gold' : 'blue');
    var radius = (opts && opts.radius) || 'rounded-xl';
    var cardCls = dark
      ? 'bg-[#0d1728] border border-[#1e293b] text-slate-100 ' + radius
      : 'bg-white border border-slate-200/90 text-slate-900 ' + radius;
    var subCardCls = dark
      ? 'bg-[#111d33] border border-[#1e293b] text-slate-100 ' + radius
      : 'bg-slate-50/90 border border-slate-200/80 text-slate-900 ' + radius;
    var mutedText = dark ? 'text-slate-400' : 'text-slate-500';
    var titleText = dark ? 'text-slate-50' : 'text-slate-900';
    var bodyText = dark ? 'text-slate-300' : 'text-slate-700';
    var divider = dark ? 'border-[#1e293b]' : 'border-slate-200/80';
    var inputCls = dark
      ? 'bg-[#09111f] border border-[#24334d] text-slate-100 placeholder:text-slate-500 focus:border-[#d4af7a]'
      : 'bg-white border border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-[#043f88]';
    var btnPrimary =
      accent === 'gold'
        ? 'bg-[#d4af7a] hover:bg-[#e0c08f] text-[#070d18]'
        : accent === 'teal'
        ? 'bg-[#0f766e] hover:bg-[#0d625b] text-white'
        : accent === 'cobalt'
        ? 'bg-[#1d4ed8] hover:bg-[#1e40af] text-white'
        : 'bg-[#043f88] hover:bg-[#03326c] text-white';
    var accentText =
      accent === 'gold'
        ? 'text-[#d4af7a]'
        : accent === 'teal'
        ? 'text-[#0f766e]'
        : accent === 'cobalt'
        ? 'text-[#1d4ed8]'
        : 'text-[#043f88]';
    return {
      dark: dark,
      accent: accent,
      radius: radius,
      cardCls: cardCls,
      subCardCls: subCardCls,
      mutedText: mutedText,
      titleText: titleText,
      bodyText: bodyText,
      divider: divider,
      inputCls: inputCls,
      btnPrimary: btnPrimary,
      accentText: accentText
    };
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
      : 'bg-white border-slate-200 text-slate-800 hover:border-slate-300 shadow-2xs';
    var menuBg = dark
      ? 'bg-[#0d1728] border-[#24334d] text-slate-100 shadow-2xl'
      : 'bg-white border-slate-200 text-slate-800 shadow-xl';

    var itemsHtml = data.stages
      .map(function (s, i) {
        var active = s.id === cur.id;
        return (
          '<button type="button" data-action="set-stage" data-stage="' + esc(s.id) + '" ' +
          'class="w-full flex items-center justify-between gap-2 px-3 py-2 text-left text-xs font-semibold rounded-lg transition cursor-pointer ' +
          (active
            ? (dark ? 'bg-[#1a2942] text-white' : 'bg-slate-100 text-slate-950')
            : (dark ? 'hover:bg-[#132138] text-slate-300' : 'hover:bg-slate-50 text-slate-700')) +
          '">' +
          '<span class="flex items-center gap-2 min-w-0">' +
          '<span class="w-2 h-2 rounded-full shrink-0" style="background:' + esc(s.color) + '"></span>' +
          '<span class="truncate">' + esc(s.label) + '</span>' +
          '</span>' +
          '<span class="text-[11px] font-mono-num ' + (dark ? 'text-slate-500' : 'text-slate-400') + ' shrink-0">' +
          (active ? '<i data-lucide="check" class="w-3.5 h-3.5 inline"></i>' : (i + 1)) +
          '</span>' +
          '</button>'
        );
      })
      .join('');

    return (
      '<div class="relative inline-block" data-menu-root="true">' +
      '<button type="button" data-action="toggle-menu" data-menu="stageMenuOpen" ' +
      'class="tap-btn inline-flex items-center gap-2 ' + (compact ? 'h-8 px-2.5 text-[11.5px]' : 'h-9 px-3 text-xs') + ' rounded-lg border font-bold transition whitespace-nowrap cursor-pointer ' + triggerBg + '">' +
      '<span class="w-2 h-2 rounded-full shrink-0" style="background:' + esc(cur.color) + '"></span>' +
      '<span>' + esc(cur.label) + '</span>' +
      '<span class="font-mono-num text-[11px] ' + (dark ? 'text-slate-400' : 'text-slate-400') + '">' + (idx + 1) + '/' + data.stages.length + '</span>' +
      '<i data-lucide="chevron-down" class="w-3.5 h-3.5 opacity-70 ' + (st.stageMenuOpen ? 'rotate-180' : '') + ' transition-transform"></i>' +
      '</button>' +
      (st.stageMenuOpen
        ? '<div class="absolute ' + ((opts && opts.align) === 'right' ? 'right-0' : 'left-0') + ' top-full mt-1.5 w-60 p-1.5 rounded-xl border z-50 ' + menuBg + '">' +
          '<div class="px-2.5 py-1.5 text-[10.5px] font-bold uppercase tracking-wider ' + (dark ? 'text-slate-400' : 'text-slate-400') + '">Этап воронки</div>' +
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

    var rowCls =
      'w-full flex items-center gap-2.5 px-3 py-2 text-left text-xs font-semibold rounded-lg transition cursor-pointer ' +
      (dark ? 'hover:bg-[#162540] text-slate-200' : 'hover:bg-slate-50 text-slate-700');

    return (
      '<div class="relative inline-block" data-menu-root="true">' +
      '<button type="button" data-action="toggle-menu" data-menu="actionsMenuOpen" aria-label="Дополнительные действия" ' +
      'class="tap-btn h-8 w-8 rounded-lg border inline-flex items-center justify-center transition cursor-pointer ' + btnCls + '">' +
      '<i data-lucide="more-horizontal" class="w-4 h-4"></i>' +
      '</button>' +
      (st.actionsMenuOpen
        ? '<div class="absolute right-0 top-full mt-1.5 w-56 p-1.5 rounded-xl border z-50 ' + menuCls + '">' +
          '<button type="button" data-action="set-tab" data-tab="presentation" class="' + rowCls + '"><i data-lucide="presentation" class="w-3.5 h-3.5 opacity-70"></i><span>Отправить презентацию</span></button>' +
          '<button type="button" data-action="set-tab" data-tab="feed" class="' + rowCls + '"><i data-lucide="history" class="w-3.5 h-3.5 opacity-70"></i><span>История изменений</span></button>' +
          '<button type="button" data-action="copy-link" class="' + rowCls + '"><i data-lucide="link-2" class="w-3.5 h-3.5 opacity-70"></i><span>Скопировать ссылку</span></button>' +
          '<button type="button" data-action="demo-toast" data-msg="Открыта форма добавления заявки (демо)" class="' + rowCls + '"><i data-lucide="user-plus" class="w-3.5 h-3.5 opacity-70"></i><span>Добавить заявку</span></button>' +
          '<button type="button" data-action="demo-toast" data-msg="Создан черновик копии объекта #904 (демо)" class="' + rowCls + '"><i data-lucide="copy-plus" class="w-3.5 h-3.5 opacity-70"></i><span>Дублировать объект</span></button>' +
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
    var msgCall = 'Демо-звонок на ' + phone;
    return (
      '<div class="flex items-center gap-1 shrink-0">' +
      '<button type="button" data-action="demo-toast" data-msg="' + esc(msgCall) + '" title="Позвонить" class="' + box + '"><i data-lucide="phone" class="w-3.5 h-3.5"></i></button>' +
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

    var badgeHtml = '';
    if (st.isArchived) {
      badgeHtml =
        '<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold border ' +
        (th.dark ? 'bg-slate-800 border-slate-700 text-slate-300' : 'bg-slate-100 border-slate-200 text-slate-600') +
        '"><i data-lucide="archive" class="w-3 h-3"></i>В архиве</span>';
    } else if (warn) {
      badgeHtml =
        '<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold border ' +
        (th.dark ? 'bg-rose-500/15 border-rose-500/40 text-rose-300' : 'bg-rose-50 border-rose-200 text-rose-700') +
        '"><i data-lucide="alert-triangle" class="w-3 h-3"></i>Недозвон ' + missed + '/5</span>';
    } else if (missed > 0) {
      badgeHtml =
        '<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold border ' +
        (th.dark ? 'bg-amber-500/15 border-amber-500/40 text-amber-300' : 'bg-amber-50 border-amber-200 text-amber-800') +
        '"><i data-lucide="phone-missed" class="w-3 h-3"></i>Недозвон ' + missed + '/5</span>';
    } else {
      badgeHtml =
        '<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold border ' +
        (th.dark ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300' : 'bg-emerald-50 border-emerald-200 text-emerald-700') +
        '"><i data-lucide="check-circle-2" class="w-3 h-3"></i>Дозвонились</span>';
    }

    var barsHtml = '';
    if (missed > 0 && !st.isArchived) {
      var segs = '';
      for (var i = 0; i < 5; i++) {
        var filled = i < missed;
        var segColor = filled
          ? (warn ? 'bg-rose-500' : 'bg-amber-500')
          : (th.dark ? 'bg-slate-700' : 'bg-slate-200');
        segs += '<span class="h-1.5 flex-1 rounded-full transition-colors ' + segColor + '"></span>';
      }
      barsHtml =
        '<div class="mt-2.5 space-y-1">' +
        '<div class="flex items-center gap-1">' + segs + '</div>' +
        '<div class="flex items-center justify-between text-[11px] ' + th.mutedText + '">' +
        '<span>Серия недозвонов: <strong class="' + (warn ? 'text-rose-500' : 'text-amber-500') + '">' + missed + ' из 5</strong></span>' +
        '<span>' + (missed >= 5 ? 'Порог достигнут' : ('Ещё ' + (5 - missed) + ' до архива')) + '</span>' +
        '</div>' +
        '</div>';
    }

    var warnBoxHtml = '';
    if (warn && !st.isArchived) {
      warnBoxHtml =
        '<div data-testid="missed-warning-box" class="mt-2.5 p-2.5 rounded-lg border flex flex-col gap-2 ' +
        (th.dark ? 'bg-rose-500/10 border-rose-500/35 text-rose-200' : 'bg-rose-50 border-rose-200 text-rose-800') + '">' +
        '<div class="flex items-start gap-1.5 text-[11px] font-semibold leading-snug">' +
        '<i data-lucide="alert-triangle" class="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5"></i>' +
        '<span>' + missed + ' недозвона подряд — перенесите объект в архив или запланируйте повторный звонок.</span>' +
        '</div>' +
        '<button type="button" data-action="archive-object" class="tap-btn w-full h-7 rounded-md bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-bold transition flex items-center justify-center gap-1.5 cursor-pointer">' +
        '<i data-lucide="archive" class="w-3 h-3"></i><span>Перенести в архив</span>' +
        '</button>' +
        '</div>';
    }

    var reachedBtnCls = th.dark
      ? 'bg-emerald-500/15 hover:bg-emerald-500/25 border-emerald-500/35 text-emerald-300'
      : 'bg-emerald-50 hover:bg-emerald-100 border-emerald-200 text-emerald-800';
    var missedBtnCls = warn
      ? (th.dark ? 'bg-rose-500/20 hover:bg-rose-500/30 border-rose-500/40 text-rose-200' : 'bg-rose-50 hover:bg-rose-100 border-rose-200 text-rose-700')
      : (th.dark ? 'bg-amber-500/15 hover:bg-amber-500/25 border-amber-500/35 text-amber-300' : 'bg-amber-50 hover:bg-amber-100 border-amber-200 text-amber-800');

    return (
      '<div class="space-y-2">' +
      '<div class="flex items-center justify-between gap-2">' +
      '<span class="text-[11px] font-bold uppercase tracking-wider ' + th.mutedText + '">Прозвон</span>' +
      badgeHtml +
      '</div>' +
      '<div class="grid grid-cols-2 gap-1.5">' +
      '<button type="button" data-action="call-reached" class="tap-btn ' + (compact ? 'h-8' : 'h-9') + ' px-2 rounded-lg border text-[11.5px] font-bold transition flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer ' + reachedBtnCls + '">' +
      '<i data-lucide="phone-call" class="w-3.5 h-3.5 shrink-0"></i><span>Дозвонился</span>' +
      '</button>' +
      '<button type="button" data-action="call-missed" class="tap-btn ' + (compact ? 'h-8' : 'h-9') + ' px-2 rounded-lg border text-[11.5px] font-bold transition flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer ' + missedBtnCls + '">' +
      '<i data-lucide="phone-missed" class="w-3.5 h-3.5 shrink-0"></i><span>Недозвон</span>' +
      '</button>' +
      '</div>' +
      barsHtml +
      warnBoxHtml +
      '<div class="flex items-center gap-1.5 text-[11px] ' + th.mutedText + '">' +
      '<i data-lucide="clock" class="w-3 h-3 shrink-0 opacity-75"></i>' +
      '<span class="truncate">Последний: <strong class="' + th.titleText + '">' + esc(c.lastCalledAt) + '</strong> · ' + esc(c.lastCalledBy) + '</span>' +
      '</div>' +
      '</div>'
    );
  }

  function renderAgentBlock(store, opts) {
    var st = store.getState();
    var data = store.getData();
    var ag = store.getAgent();
    var th = themeClasses(opts);

    var menuItems = data.agents
      .map(function (a) {
        var active = a.id === ag.id;
        return (
          '<button type="button" data-action="transfer-agent" data-agent="' + esc(a.id) + '" ' +
          'class="w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-left text-xs transition cursor-pointer ' +
          (active
            ? (th.dark ? 'bg-[#1a2942] text-white' : 'bg-slate-100 text-slate-950')
            : (th.dark ? 'hover:bg-[#132138] text-slate-300' : 'hover:bg-slate-50 text-slate-700')) + '">' +
          '<span class="min-w-0"><span class="font-bold block truncate">' + esc(a.name) + '</span>' +
          '<span class="text-[11px] ' + th.mutedText + '">' + esc(a.shortRole) + '</span></span>' +
          (active ? '<i data-lucide="check" class="w-3.5 h-3.5 text-emerald-500 shrink-0"></i>' : '') +
          '</button>'
        );
      })
      .join('');

    return (
      '<div class="relative space-y-2" data-menu-root="true">' +
      '<div class="flex items-center justify-between gap-2">' +
      '<span class="text-[11px] font-bold uppercase tracking-wider ' + th.mutedText + '">Ответственный агент</span>' +
      '<button type="button" data-action="toggle-menu" data-menu="transferOpen" ' +
      'class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-bold border transition cursor-pointer ' +
      (th.dark ? 'border-[#263651] bg-[#111d33] text-[#d4af7a] hover:border-[#d4af7a]/60' : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50') + '">' +
      '<i data-lucide="arrow-right-left" class="w-3 h-3"></i><span>Передать</span>' +
      '</button>' +
      '</div>' +
      (st.transferOpen
        ? '<div class="p-1.5 rounded-xl border space-y-0.5 ' + (th.dark ? 'bg-[#09111f] border-[#263651]' : 'bg-white border-slate-200 shadow-lg') + '">' +
          menuItems + '</div>'
        : '') +
      '<div class="flex items-center justify-between gap-2.5">' +
      '<div class="flex items-center gap-2.5 min-w-0">' +
      '<div class="relative w-9 h-9 rounded-full shrink-0 flex items-center justify-center text-xs font-extrabold ' +
      (th.dark ? 'bg-[#d4af7a] text-[#070d18]' : 'bg-[#0f172a] text-white') + '">' +
      esc(ag.initials) +
      '<span class="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ' + (th.dark ? 'ring-[#0d1728]' : 'ring-white') + '"></span>' +
      '</div>' +
      '<div class="min-w-0">' +
      '<div class="text-xs font-bold truncate ' + th.titleText + '">' + esc(ag.name) + '</div>' +
      '<div class="text-[11px] truncate ' + th.mutedText + '">' + esc(ag.shortRole) + '</div>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '<div class="flex items-center justify-between gap-2 pt-1">' +
      '<span class="text-xs font-mono-num font-semibold ' + th.titleText + ' whitespace-nowrap">' + esc(ag.phone) + '</span>' +
      renderMessengerIcons(ag.phone, opts) +
      '</div>' +
      '</div>'
    );
  }

  function renderOwnerBlock(store, opts) {
    var st = store.getState();
    var data = store.getData();
    var th = themeClasses(opts);
    var visible = st.showCoOwners ? data.owners : data.owners.slice(0, 1);

    var listHtml = visible
      .map(function (o) {
        return (
          '<div class="space-y-2 ' + (o.isPrimary ? '' : 'pt-2.5 border-t ' + th.divider) + '">' +
          '<div class="flex items-center justify-between gap-2">' +
          '<div class="flex items-center gap-2.5 min-w-0">' +
          '<div class="w-8 h-8 rounded-full shrink-0 flex items-center justify-center text-[11px] font-extrabold ' +
          (th.dark ? 'bg-[#1a2942] text-[#38a8ff]' : 'bg-blue-50 text-[#043f88]') + '">' + esc(o.initials) + '</div>' +
          '<div class="min-w-0">' +
          '<div class="text-xs font-bold truncate ' + th.titleText + '">' + esc(o.name) + '</div>' +
          '<div class="text-[11px] ' + th.mutedText + '">' + esc(o.role) + '</div>' +
          '</div>' +
          '</div>' +
          '<button type="button" data-action="demo-toast" data-msg="Открыта карточка контакта (демо)" class="text-[11px] font-semibold px-2 py-1 rounded-md border transition cursor-pointer ' +
          (th.dark ? 'border-[#263651] text-slate-300 hover:text-white' : 'border-slate-200 text-slate-600 hover:bg-slate-50') + '">Изм.</button>' +
          '</div>' +
          '<div class="flex items-center justify-between gap-2">' +
          '<span class="text-xs font-mono-num font-bold ' + th.titleText + ' whitespace-nowrap">' + esc(o.phone) + '</span>' +
          renderMessengerIcons(o.phone, opts) +
          '</div>' +
          '</div>'
        );
      })
      .join('');

    return (
      '<div class="space-y-2.5">' +
      '<div class="flex items-center justify-between gap-2">' +
      '<span class="text-[11px] font-bold uppercase tracking-wider ' + th.mutedText + '">Контакт владельца</span>' +
      '<span class="text-[11px] font-semibold ' + th.mutedText + '">2 контакта</span>' +
      '</div>' +
      listHtml +
      (data.owners.length > 1
        ? '<button type="button" data-action="toggle-coowners" class="w-full py-1.5 rounded-lg border border-dashed text-[11px] font-semibold flex items-center justify-center gap-1 transition cursor-pointer ' +
          (th.dark ? 'border-[#263651] text-[#38a8ff] hover:bg-[#111d33]' : 'border-slate-300 text-slate-600 hover:bg-slate-50') + '">' +
          '<i data-lucide="chevron-down" class="w-3.5 h-3.5 ' + (st.showCoOwners ? 'rotate-180' : '') + ' transition-transform"></i>' +
          '<span>' + (st.showCoOwners ? 'Скрыть сособственника' : 'Показать сособственника (+1)') + '</span>' +
          '</button>'
        : '') +
      '</div>'
    );
  }

  function renderViewsWidget(store, opts) {
    var data = store.getData();
    var v = data.views;
    var th = themeClasses(opts);
    var max = v.bySource[0].views;
    var bars = v.bySource
      .map(function (s) {
        var pct = Math.round((s.views / max) * 100);
        return (
          '<div class="flex items-center gap-2">' +
          '<span class="w-16 text-[11px] font-medium truncate ' + th.mutedText + '">' + esc(s.host) + '</span>' +
          '<div class="flex-1 h-1.5 rounded-full overflow-hidden ' + (th.dark ? 'bg-slate-800' : 'bg-slate-100') + '">' +
          '<div class="h-full rounded-full ' + (th.dark ? 'bg-[#d4af7a]' : 'bg-[#043f88]') + '" style="width:' + pct + '%"></div>' +
          '</div>' +
          '<span class="w-8 text-right text-[11px] font-mono-num font-bold ' + th.titleText + '">' + s.views + '</span>' +
          '</div>'
        );
      })
      .join('');

    return (
      '<div class="space-y-2.5">' +
      '<div class="flex items-center justify-between">' +
      '<span class="text-[11px] font-bold uppercase tracking-wider ' + th.mutedText + ' flex items-center gap-1.5"><i data-lucide="eye" class="w-3.5 h-3.5"></i>Просмотры</span>' +
      '<span class="text-[11px] ' + th.mutedText + '">за 30 дней / всего</span>' +
      '</div>' +
      '<div class="flex items-baseline gap-2.5">' +
      '<span class="text-2xl font-extrabold font-mono-num leading-none ' + th.titleText + '">' + v.views30d + '</span>' +
      '<span class="text-xs font-mono-num ' + th.mutedText + '">/ ' + v.totalViews.toLocaleString('ru-RU') + '</span>' +
      '</div>' +
      '<div class="space-y-1.5">' + bars + '</div>' +
      '<div class="flex items-center gap-3 pt-2 border-t ' + th.divider + ' text-[11px] ' + th.mutedText + '">' +
      '<span class="inline-flex items-center gap-1"><i data-lucide="smartphone" class="w-3 h-3"></i>Мобильные: <strong class="' + th.titleText + '">74%</strong></span>' +
      '<span class="inline-flex items-center gap-1"><i data-lucide="monitor" class="w-3 h-3"></i>Десктоп: <strong class="' + th.titleText + '">26%</strong></span>' +
      '</div>' +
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
    var pinColor = th.dark ? '#d4af7a' : '#043f88';

    var poiPins = allPoi
      .map(function (p) {
        var isSel = selected && p.id === selected.id;
        var isMetro = p.kind === 'metro';
        var fill = isMetro ? '#e11d48' : (p.kind === 'park' ? '#059669' : '#0284c7');
        return (
          '<g class="arch-map-pin" data-action="select-poi" data-poi="' + esc(p.id) + '">' +
          (isSel ? '<circle cx="' + p.x + '%" cy="' + p.y + '%" r="12" fill="' + fill + '" opacity="0.24"></circle>' : '') +
          '<circle cx="' + p.x + '%" cy="' + p.y + '%" r="' + (isSel ? '7' : '5.5') + '" fill="' + fill + '" stroke="' + (th.dark ? '#070d18' : '#ffffff') + '" stroke-width="2"></circle>' +
          '</g>'
        );
      })
      .join('');

    var hCls = (opts && opts.heightClass) || 'h-64';

    return (
      '<div class="arch-map-wrap border ' + th.divider + ' ' + hCls + '" style="background:' + bg + '">' +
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
      '  <text x="192" y="109" fill="' + (th.dark ? '#64748b' : '#64748b') + '" font-size="10" font-weight="600" font-family="Manrope, sans-serif">ул. Тестовая Архитектурная</text>' +
      '  <text x="412" y="275" fill="' + (th.dark ? '#34d399' : '#047857') + '" font-size="11" font-weight="700" font-family="Manrope, sans-serif">Центральный сквер</text>' +
      '  <g>' +
      '    <circle cx="50%" cy="49%" r="22" fill="' + pinColor + '" opacity="0.16"></circle>' +
      '    <circle cx="50%" cy="49%" r="12" fill="' + pinColor + '" stroke="' + (th.dark ? '#070d18' : '#ffffff') + '" stroke-width="3"></circle>' +
      '    <text x="50%" y="50.5%" text-anchor="middle" fill="' + (th.dark ? '#070d18' : '#ffffff') + '" font-size="8.5" font-weight="800" font-family="JetBrains Mono, monospace">904</text>' +
      '  </g>' +
      poiPins +
      '</svg>' +
      '<div class="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-lg text-[10.5px] font-bold backdrop-blur-md border ' +
      (th.dark ? 'bg-[#070d18]/85 border-[#24334d] text-slate-300' : 'bg-white/90 border-slate-200 text-slate-600') + '">Демо-карта · условная локация</div>' +
      (selected
        ? '<div class="absolute bottom-2.5 left-2.5 right-2.5 sm:right-auto sm:min-w-[230px] px-3 py-2 rounded-xl backdrop-blur-md border flex items-center justify-between gap-3 ' +
          (th.dark ? 'bg-[#070d18]/90 border-[#263651] text-slate-100' : 'bg-white/95 border-slate-200 text-slate-900 shadow-sm') + '">' +
          '<div class="min-w-0">' +
          '<div class="text-xs font-bold truncate">' + esc(selected.name) + '</div>' +
          '<div class="text-[11px] ' + th.mutedText + '">' + esc(selected.dist) + ' · ' + esc(selected.time) + ' пешком</div>' +
          '</div>' +
          '<span class="px-2 py-0.5 rounded-md text-[10.5px] font-mono-num font-bold shrink-0 ' +
          (th.dark ? 'bg-[#1a2942] text-[#d4af7a]' : 'bg-slate-100 text-slate-700') + '">' + esc(selected.time) + '</span>' +
          '</div>'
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
            (active
              ? (th.dark ? 'bg-[#162844] border-[#d4af7a] text-white' : 'bg-slate-900 border-slate-900 text-white')
              : (th.dark ? 'bg-[#0b1424] border-[#1e293b] text-slate-300 hover:border-slate-600' : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100')) + '">' +
            '<span>' + esc(p.name) + '</span>' +
            '<span class="font-mono-num text-[10.5px] opacity-75">' + esc(p.dist) + '</span>' +
            '</button>'
          );
        }).join('') +
        '</div>' +
        '</div>'
      );
    }

    return (
      '<div class="space-y-3">' +
      groupHtml('Транспорт', loc.transportPoi, 'train-front') +
      groupHtml('Инфраструктура', loc.infraPoi, 'map-pin') +
      '</div>'
    );
  }

  function renderSpecsGroups(store, opts) {
    var st = store.getState();
    var groups = store.getData().getSpecGroups(st.dealMode);
    var th = themeClasses(opts);
    var tabbed = !!(opts && opts.tabbed);

    if (tabbed) {
      var activeGroup = groups[0];
      for (var i = 0; i < groups.length; i++) {
        if (groups[i].id === st.specTab) { activeGroup = groups[i]; break; }
      }
      var tabButtons = groups.map(function (g) {
        var isOn = g.id === activeGroup.id;
        return (
          '<button type="button" data-action="set-spec-tab" data-spectab="' + esc(g.id) + '" ' +
          'class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition cursor-pointer ' +
          (isOn
            ? th.btnPrimary
            : (th.dark ? 'text-slate-400 hover:bg-[#162540] hover:text-slate-200' : 'text-slate-600 hover:bg-slate-100')) + '">' +
          '<i data-lucide="' + g.icon + '" class="w-3.5 h-3.5"></i><span>' + esc(g.title) + '</span>' +
          '</button>'
        );
      }).join('');

      return (
        '<div class="space-y-4">' +
        '<div class="flex flex-wrap gap-1.5 pb-3 border-b ' + th.divider + '">' + tabButtons + '</div>' +
        '<dl class="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-0.5">' +
        activeGroup.items.map(function (it) {
          return (
            '<div class="flex items-baseline justify-between gap-4 py-2 border-b ' + th.divider + '">' +
            '<dt class="text-xs ' + th.mutedText + '">' + esc(it.label) + '</dt>' +
            '<dd class="text-xs font-bold text-right ' + th.titleText + '">' + esc(it.val) + '</dd>' +
            '</div>'
          );
        }).join('') +
        '</dl>' +
        '</div>'
      );
    }

    return (
      '<div class="grid grid-cols-1 md:grid-cols-2 gap-5">' +
      groups.map(function (g) {
        return (
          '<div class="' + (opts && opts.flat ? 'space-y-2' : th.subCardCls + ' p-4 space-y-2.5') + '">' +
          '<div class="flex items-center gap-2 pb-2 border-b ' + th.divider + '">' +
          '<i data-lucide="' + g.icon + '" class="w-4 h-4 ' + th.accentText + '"></i>' +
          '<h4 class="text-xs font-extrabold uppercase tracking-wider ' + th.titleText + '">' + esc(g.title) + '</h4>' +
          '</div>' +
          '<dl class="divide-y ' + (th.dark ? 'divide-[#1e293b]/80' : 'divide-slate-200/70') + '">' +
          g.items.map(function (it) {
            return (
              '<div class="flex items-baseline justify-between gap-3 py-1.5">' +
              '<dt class="text-xs ' + th.mutedText + '">' + esc(it.label) + '</dt>' +
              '<dd class="text-xs font-bold text-right ' + th.titleText + '">' + esc(it.val) + '</dd>' +
              '</div>'
            );
          }).join('') +
          '</dl>' +
          '</div>'
        );
      }).join('') +
      '</div>'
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
          '<div class="space-y-2">' +
          '<div class="text-[11px] font-bold uppercase tracking-wider ' + th.mutedText + '">' + esc(g.group) + '</div>' +
          '<div class="flex flex-wrap gap-1.5">' +
          g.items.map(function (it) {
            var cls = isHi
              ? (th.dark
                ? 'bg-[#d4af7a]/12 border-[#d4af7a]/35 text-[#f0d9b5]'
                : 'bg-emerald-50 border-emerald-200 text-emerald-800')
              : (th.dark
                ? 'bg-[#111d33] border-[#24334d] text-slate-200'
                : 'bg-slate-50 border-slate-200 text-slate-700');
            return (
              '<span class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-semibold ' + cls + '">' +
              '<i data-lucide="' + it.icon + '" class="w-3.5 h-3.5 shrink-0"></i>' +
              '<span>' + esc(it.label) + '</span>' +
              '</span>'
            );
          }).join('') +
          '</div>' +
          '</div>'
        );
      }).join('') +
      '</div>'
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
          '<span class="w-9 h-9 rounded-lg shrink-0 flex items-center justify-center ' +
          (th.dark ? 'bg-[#1a2942] text-[#d4af7a]' : 'bg-white border border-slate-200 text-slate-700') + '">' +
          '<i data-lucide="file-text" class="w-4 h-4"></i></span>' +
          '<div class="min-w-0">' +
          '<div class="text-xs font-bold truncate ' + th.titleText + '">' + esc(d.title) + '</div>' +
          '<div class="text-[11px] truncate ' + th.mutedText + '">' + esc(d.meta) + '</div>' +
          '</div>' +
          '</div>' +
          '<i data-lucide="external-link" class="w-3.5 h-3.5 shrink-0 ' + th.mutedText + '"></i>' +
          '</button>'
        );
      }).join('') +
      '</div>'
    );
  }

  function renderAuditFooter(store, opts) {
    var a = store.getData().audit;
    var th = themeClasses(opts);
    return (
      '<div class="pt-3 border-t ' + th.divider + ' flex flex-wrap items-center justify-between gap-2 text-[11.5px] ' + th.mutedText + '">' +
      '<div class="flex flex-wrap items-center gap-2">' +
      '<i data-lucide="user-check" class="w-3.5 h-3.5 shrink-0"></i>' +
      '<span>Создал в CRM: <strong class="' + th.titleText + '">' + esc(a.createdBy) + '</strong></span>' +
      '<span class="opacity-40">·</span>' +
      '<span class="px-2 py-0.5 rounded-md font-semibold text-[11px] ' +
      (th.dark ? 'bg-[#162540] text-[#38a8ff]' : 'bg-slate-100 text-slate-700') + '">Передано другому агенту</span>' +
      '</div>' +
      '<div class="flex items-center gap-3 font-mono-num">' +
      '<span>Добавлено: ' + esc(a.createdAt) + '</span>' +
      '<span class="font-bold ' + th.titleText + '">' + esc(a.objectNumber) + '</span>' +
      '</div>' +
      '</div>'
    );
  }

  function toneBadgeStyles(tone, dark) {
    if (dark) {
      if (tone === 'emerald') return 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30';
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

  function eventIcon(type) {
    if (type === 'CALL') return 'phone';
    if (type === 'PORTAL') return 'globe';
    if (type === 'CHANGE') return 'git-commit-horizontal';
    if (type === 'TASK') return 'check-square';
    return 'message-square';
  }

  function renderFeedTab(store, opts) {
    var st = store.getState();
    var th = themeClasses(opts);
    var filters = [
      { id: 'ALL', label: 'Все' },
      { id: 'CALL', label: 'Звонки' },
      { id: 'COMMENT', label: 'Заметки' },
      { id: 'CHANGE', label: 'Изменения' },
      { id: 'PORTAL', label: 'Портал' }
    ];

    var filtered = st.feed.filter(function (ev) {
      if (st.feedFilter === 'ALL') return true;
      return ev.type === st.feedFilter;
    });

    var compact = !!(opts && opts.compact);

    var eventsHtml = filtered.length
      ? filtered.map(function (ev) {
          var badgeCls = toneBadgeStyles(ev.tone, th.dark);
          return (
            '<div class="relative pl-7 pb-4 border-l ' + th.divider + ' last:pb-0">' +
            '<span class="absolute -left-[11px] top-0.5 w-5 h-5 rounded-full border flex items-center justify-center ' + badgeCls + '">' +
            '<i data-lucide="' + eventIcon(ev.type) + '" class="w-3 h-3"></i>' +
            '</span>' +
            '<div class="' + (compact ? 'space-y-1' : th.subCardCls + ' p-3 space-y-1.5') + '">' +
            '<div class="flex flex-wrap items-center justify-between gap-2">' +
            '<span class="text-xs font-bold ' + th.titleText + '">' + esc(ev.title) + '</span>' +
            '<span class="text-[11px] font-mono-num ' + th.mutedText + '">' + esc(ev.time) + '</span>' +
            '</div>' +
            '<p class="text-xs leading-relaxed ' + th.bodyText + '">' + esc(ev.desc) + '</p>' +
            '<div class="flex flex-wrap items-center justify-between gap-2 pt-0.5">' +
            '<span class="text-[11px] font-medium ' + th.mutedText + '">' + esc(ev.author) + '</span>' +
            (ev.canReply
              ? (ev.replied
                ? '<span class="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-500"><i data-lucide="check" class="w-3 h-3"></i>Ответ отправлен</span>'
                : '<button type="button" data-action="reply-inquiry" data-event="' + esc(ev.id) + '" class="text-[11px] font-bold ' + th.accentText + ' hover:underline cursor-pointer">Ответить клиенту</button>')
              : '') +
            '</div>' +
            '</div>' +
            '</div>'
          );
        }).join('')
      : '<div class="py-8 text-center text-xs ' + th.mutedText + '">Нет событий в этой категории.</div>';

    return (
      '<div class="space-y-4">' +
      '<form data-action="submit-comment" class="space-y-2">' +
      '<div class="flex items-center justify-between gap-2">' +
      '<span class="text-[11px] font-bold uppercase tracking-wider ' + th.mutedText + '">Новая запись</span>' +
      '<select data-action="set-comment-type" class="text-[11px] font-semibold rounded-md px-2 py-1 border ' + th.inputCls + '">' +
      '<option value="COMMENT"' + (st.commentType === 'COMMENT' ? ' selected' : '') + '>Заметка</option>' +
      '<option value="CALL"' + (st.commentType === 'CALL' ? ' selected' : '') + '>Итог звонка</option>' +
      '</select>' +
      '</div>' +
      '<textarea name="comment" rows="' + (compact ? '2' : '2') + '" placeholder="Напишите комментарий или результат показа…"' +
      ' class="w-full rounded-xl px-3 py-2 text-xs resize-none transition ' + th.inputCls + '">' + esc(st.commentDraft) + '</textarea>' +
      '<div class="flex justify-end">' +
      '<button type="submit" class="tap-btn inline-flex items-center gap-1.5 h-8 px-3.5 rounded-lg text-xs font-bold transition cursor-pointer ' + th.btnPrimary + '">' +
      '<i data-lucide="send" class="w-3.5 h-3.5"></i><span>Добавить в ленту</span>' +
      '</button>' +
      '</div>' +
      '</form>' +
      '<div class="flex flex-wrap gap-1.5 pt-2 border-t ' + th.divider + '">' +
      filters.map(function (f) {
        var on = st.feedFilter === f.id;
        return (
          '<button type="button" data-action="set-feed-filter" data-filter="' + f.id + '" ' +
          'class="px-2.5 py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer ' +
          (on
            ? th.btnPrimary + ' border-transparent'
            : (th.dark ? 'border-[#1e293b] text-slate-400 hover:text-slate-200' : 'border-slate-200 text-slate-600 hover:bg-slate-50')) + '">' +
          esc(f.label) +
          '</button>'
        );
      }).join('') +
      '</div>' +
      '<div class="pl-3 pt-1">' + eventsHtml + '</div>' +
      '</div>'
    );
  }

  function renderRelationsTab(store, opts) {
    var st = store.getState();
    var isSale = st.dealMode === 'sale';
    var th = themeClasses(opts);

    return (
      '<div class="space-y-6">' +
      '<section class="space-y-2.5">' +
      '<div class="flex items-center justify-between">' +
      '<h4 class="text-xs font-extrabold uppercase tracking-wider ' + th.titleText + '">Активные сделки (' + st.deals.length + ')</h4>' +
      '<button type="button" data-action="demo-toast" data-msg="Открыта форма создания сделки (демо)" class="text-xs font-bold ' + th.accentText + ' hover:underline cursor-pointer">+ Создать сделку</button>' +
      '</div>' +
      st.deals.map(function (d) {
        return (
          '<div class="' + th.subCardCls + ' p-3.5 flex flex-wrap items-center justify-between gap-3">' +
          '<div class="space-y-0.5">' +
          '<div class="flex items-center gap-2">' +
          '<span class="font-mono-num text-[11px] font-bold px-1.5 py-0.5 rounded ' + (th.dark ? 'bg-[#1a2942] text-[#d4af7a]' : 'bg-white border border-slate-200 text-slate-700') + '">#' + esc(d.id) + '</span>' +
          '<span class="text-xs font-bold ' + th.titleText + '">' + esc(isSale ? d.titleSale : d.title) + '</span>' +
          '</div>' +
          '<div class="text-[11px] ' + th.mutedText + '">' + esc(d.stage) + ' · ' + esc(d.date) + ' · ' + esc(d.agent) + '</div>' +
          '</div>' +
          '<span class="text-sm font-extrabold font-mono-num ' + th.titleText + '">' + esc(isSale ? d.amountSale : d.amountRent) + '</span>' +
          '</div>'
        );
      }).join('') +
      '</section>' +

      '<section class="space-y-2.5">' +
      '<h4 class="text-xs font-extrabold uppercase tracking-wider ' + th.titleText + '">Подходящие заявки (' + st.leads.length + ')</h4>' +
      '<div class="overflow-x-auto border ' + th.divider + ' rounded-xl">' +
      '<table class="w-full text-left text-xs">' +
      '<thead class="' + (th.dark ? 'bg-[#09111f] text-slate-400' : 'bg-slate-50 text-slate-500') + ' text-[11px] uppercase tracking-wider">' +
      '<tr><th class="px-3 py-2 font-bold">Клиент</th><th class="px-3 py-2 font-bold">Совпадение</th><th class="px-3 py-2 font-bold">Бюджет</th><th class="px-3 py-2 font-bold">Статус</th></tr>' +
      '</thead>' +
      '<tbody class="divide-y ' + (th.dark ? 'divide-[#1e293b]' : 'divide-slate-100') + '">' +
      st.leads.map(function (l) {
        return (
          '<tr class="' + (th.dark ? 'hover:bg-[#111d33]' : 'hover:bg-slate-50/70') + '">' +
          '<td class="px-3 py-2.5"><div class="font-bold ' + th.titleText + '">' + esc(l.name) + '</div><div class="text-[11px] ' + th.mutedText + '">' + esc(l.note) + '</div></td>' +
          '<td class="px-3 py-2.5"><span class="inline-flex px-2 py-0.5 rounded-full text-[11px] font-mono-num font-bold border ' + toneBadgeStyles(l.match >= 90 ? 'emerald' : 'blue', th.dark) + '">' + l.match + '%</span></td>' +
          '<td class="px-3 py-2.5 font-mono-num font-semibold whitespace-nowrap ' + th.titleText + '">' + esc(isSale ? l.budgetSale : l.budget) + '</td>' +
          '<td class="px-3 py-2.5"><span class="inline-flex px-2 py-0.5 rounded-md text-[11px] font-semibold border whitespace-nowrap ' + toneBadgeStyles(l.statusTone, th.dark) + '">' + esc(l.status) + '</span></td>' +
          '</tr>'
        );
      }).join('') +
      '</tbody></table></div>' +
      '</section>' +

      '<div class="grid grid-cols-1 md:grid-cols-2 gap-5">' +
      '<section class="space-y-2.5">' +
      '<h4 class="text-xs font-extrabold uppercase tracking-wider ' + th.titleText + '">Задачи (' + st.tasks.filter(function (t) { return !t.done; }).length + ' активных)</h4>' +
      '<div class="space-y-2">' +
      st.tasks.map(function (tk) {
        return (
          '<button type="button" data-action="toggle-task" data-task="' + esc(tk.id) + '" ' +
          'class="w-full ' + th.subCardCls + ' p-3 flex items-start gap-2.5 text-left transition cursor-pointer">' +
          '<span class="w-4 h-4 mt-0.5 rounded border shrink-0 flex items-center justify-center ' +
          (tk.done ? 'bg-emerald-500 border-emerald-500 text-white' : (th.dark ? 'border-slate-600' : 'border-slate-300 bg-white')) + '">' +
          (tk.done ? '<i data-lucide="check" class="w-3 h-3"></i>' : '') + '</span>' +
          '<span class="min-w-0 flex-1">' +
          '<span class="text-xs font-bold block ' + (tk.done ? 'line-through opacity-55 ' : '') + th.titleText + '">' + esc(tk.title) + '</span>' +
          '<span class="text-[11px] ' + th.mutedText + '">' + esc(tk.due) + ' · ' + esc(tk.assignee) + '</span>' +
          '</span></button>'
        );
      }).join('') +
      '</div></section>' +

      '<section class="space-y-2.5">' +
      '<h4 class="text-xs font-extrabold uppercase tracking-wider ' + th.titleText + '">Отправленные предложения (' + st.proposals.length + ')</h4>' +
      '<div class="space-y-2">' +
      st.proposals.map(function (pr) {
        return (
          '<div class="' + th.subCardCls + ' p-3 flex items-center justify-between gap-2">' +
          '<div class="min-w-0"><div class="text-xs font-bold truncate ' + th.titleText + '">' + esc(pr.lead) + '</div>' +
          '<div class="text-[11px] ' + th.mutedText + '">' + esc(pr.channel) + ' · ' + esc(pr.time) + '</div></div>' +
          '<span class="px-2 py-0.5 rounded-md text-[11px] font-semibold border whitespace-nowrap ' + toneBadgeStyles(pr.tone, th.dark) + '">' + esc(pr.status) + '</span>' +
          '</div>'
        );
      }).join('') +
      '</div></section>' +
      '</div>' +

      '<section class="space-y-2.5">' +
      '<h4 class="text-xs font-extrabold uppercase tracking-wider ' + th.titleText + '">Документы собственности</h4>' +
      renderDocumentsBlock(store, opts) +
      '</section>' +
      '</div>'
    );
  }

  function renderPresentationTab(store, opts) {
    var st = store.getState();
    var data = store.getData();
    var deal = store.getDeal();
    var ag = store.getAgent();
    var th = themeClasses(opts);

    return (
      '<div class="grid grid-cols-1 lg:grid-cols-5 gap-6">' +
      '<div class="lg:col-span-3 space-y-4">' +
      '<div class="grid grid-cols-1 sm:grid-cols-3 gap-3">' +
      '<div>' +
      '<label class="block text-[11px] font-bold uppercase tracking-wider ' + th.mutedText + ' mb-1">Контакты</label>' +
      '<select data-action="pres-select" data-field="showContacts" class="w-full h-9 rounded-lg px-2.5 text-xs font-semibold ' + th.inputCls + '">' +
      '<option value="AGENT"' + (st.pres.showContacts === 'AGENT' ? ' selected' : '') + '>Ответственный агент</option>' +
      '<option value="NONE"' + (st.pres.showContacts === 'NONE' ? ' selected' : '') + '>Скрыть контакты</option>' +
      '</select></div>' +
      '<div>' +
      '<label class="block text-[11px] font-bold uppercase tracking-wider ' + th.mutedText + ' mb-1">Адрес</label>' +
      '<select data-action="pres-select" data-field="showAddress" class="w-full h-9 rounded-lg px-2.5 text-xs font-semibold ' + th.inputCls + '">' +
      '<option value="YES"' + (st.pres.showAddress === 'YES' ? ' selected' : '') + '>Показывать</option>' +
      '<option value="NO"' + (st.pres.showAddress === 'NO' ? ' selected' : '') + '>Скрыть улицу</option>' +
      '</select></div>' +
      '<div>' +
      '<label class="block text-[11px] font-bold uppercase tracking-wider ' + th.mutedText + ' mb-1">Водяной знак</label>' +
      '<select data-action="pres-select" data-field="watermarks" class="w-full h-9 rounded-lg px-2.5 text-xs font-semibold ' + th.inputCls + '">' +
      '<option value="YES"' + (st.pres.watermarks === 'YES' ? ' selected' : '') + '>Включён</option>' +
      '<option value="NO"' + (st.pres.watermarks === 'NO' ? ' selected' : '') + '>Без знака</option>' +
      '</select></div>' +
      '</div>' +

      '<div>' +
      '<label class="block text-[11px] font-bold uppercase tracking-wider ' + th.mutedText + ' mb-1">Заголовок в PDF</label>' +
      '<input type="text" data-pres-input="title" value="' + esc(st.pres.title) + '" class="w-full h-9 rounded-lg px-3 text-xs font-semibold ' + th.inputCls + '" />' +
      '</div>' +

      '<div>' +
      '<label class="block text-[11px] font-bold uppercase tracking-wider ' + th.mutedText + ' mb-1">Описание для клиента</label>' +
      '<textarea data-pres-input="description" rows="4" class="w-full rounded-lg px-3 py-2 text-xs leading-relaxed ' + th.inputCls + '">' + esc(st.pres.description) + '</textarea>' +
      '</div>' +

      '<div class="flex flex-wrap gap-2">' +
      '<button type="button" data-action="demo-toast" data-msg="PDF-презентация сгенерирована (демо)" class="tap-btn h-9 px-4 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ' + th.btnPrimary + '"><i data-lucide="download" class="w-3.5 h-3.5"></i><span>Скачать PDF (демо)</span></button>' +
      '<button type="button" data-action="copy-link" class="tap-btn h-9 px-4 rounded-lg text-xs font-bold border inline-flex items-center gap-1.5 cursor-pointer ' + (th.dark ? 'border-[#263651] text-slate-200 hover:bg-[#111d33]' : 'border-slate-300 text-slate-700 hover:bg-slate-50') + '"><i data-lucide="share-2" class="w-3.5 h-3.5"></i><span>Ссылка на презентацию</span></button>' +
      '</div>' +
      '</div>' +

      '<div class="lg:col-span-2">' +
      '<div class="bg-white text-slate-900 rounded-xl border border-slate-200 shadow-md overflow-hidden">' +
      '<div class="relative aspect-[16/10] bg-slate-100">' +
      '<img src="' + esc(data.photos[0].url) + '" alt="Превью PDF" class="w-full h-full object-cover" />' +
      (st.pres.watermarks === 'YES'
        ? '<div data-pres-wm="true" class="absolute inset-0 flex items-center justify-center pointer-events-none"><span class="text-white/55 font-extrabold tracking-[0.25em] text-lg uppercase -rotate-12 drop-shadow">DEMO AGENCY</span></div>'
        : '') +
      '<span class="absolute top-2 left-2 px-2 py-0.5 rounded bg-slate-950/75 text-white text-[10px] font-bold">A4 PDF</span>' +
      '<span class="absolute bottom-2 left-2 px-2.5 py-1 rounded-md bg-[#043f88] text-white text-xs font-extrabold font-mono-num">' + esc(deal.priceMain) + '</span>' +
      '</div>' +
      '<div class="p-3.5 space-y-2">' +
      '<div data-pres-preview="title" class="text-xs font-extrabold leading-snug text-slate-900">' + esc(st.pres.title) + '</div>' +
      '<div class="text-[11px] text-slate-500 flex items-center gap-1">' +
      '<i data-lucide="map-pin" class="w-3 h-3 shrink-0"></i>' +
      '<span>' + esc(st.pres.showAddress === 'YES' ? data.location.compactAddress : 'Киев, Печерский р-н (адрес по запросу)') + '</span>' +
      '</div>' +
      '<p data-pres-preview="description" class="text-[11px] text-slate-600 leading-relaxed line-clamp-3">' + esc(st.pres.description) + '</p>' +
      (st.pres.showContacts === 'AGENT'
        ? '<div class="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px]">' +
          '<span class="font-bold text-slate-800">' + esc(ag.name) + '</span>' +
          '<span class="font-mono-num text-[#043f88] font-bold">' + esc(ag.phone) + '</span>' +
          '</div>'
        : '<div class="pt-2 border-t border-slate-100 text-[10.5px] text-slate-400 italic">Без контактного блока (white-label)</div>') +
      '</div>' +
      '</div>' +
      '</div>' +
      '</div>'
    );
  }

  function renderAdsTab(store, opts) {
    var st = store.getState();
    var th = themeClasses(opts);
    return (
      '<div class="space-y-4">' +
      '<div class="flex flex-wrap items-center justify-between gap-2">' +
      '<div>' +
      '<h4 class="text-xs font-extrabold uppercase tracking-wider ' + th.titleText + '">Синдикация и реклама</h4>' +
      '<p class="text-xs ' + th.mutedText + ' mt-0.5">Управляйте публикацией объекта на площадках в один клик.</p>' +
      '</div>' +
      '<span class="text-xs font-mono-num font-bold ' + th.accentText + '">Активно: ' + st.ads.filter(function (a) { return a.enabled; }).length + ' из ' + st.ads.length + '</span>' +
      '</div>' +
      '<div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">' +
      st.ads.map(function (ad) {
        return (
          '<div class="' + th.subCardCls + ' p-4 flex flex-col justify-between gap-3">' +
          '<div class="flex items-start justify-between gap-3">' +
          '<div class="space-y-1">' +
          '<div class="flex items-center gap-2">' +
          '<span class="text-xs font-extrabold ' + th.titleText + '">' + esc(ad.name) + '</span>' +
          '<span class="px-1.5 py-0.5 rounded text-[10px] font-bold border ' +
          (ad.enabled ? toneBadgeStyles('emerald', th.dark) : toneBadgeStyles('slate', th.dark)) + '">' +
          (ad.enabled ? 'Вкл.' : 'Выкл.') + '</span>' +
          '</div>' +
          '<p class="text-[11.5px] leading-snug ' + th.mutedText + '">' + esc(ad.desc) + '</p>' +
          '</div>' +
          '<button type="button" data-action="toggle-ad" data-ad="' + esc(ad.id) + '" aria-pressed="' + (ad.enabled ? 'true' : 'false') + '" ' +
          'class="relative w-10 h-6 rounded-full transition-colors shrink-0 cursor-pointer ' + (ad.enabled ? 'bg-emerald-500' : (th.dark ? 'bg-slate-700' : 'bg-slate-300')) + '">' +
          '<span class="absolute top-1 left-1 w-4 h-4 rounded-full bg-white shadow transition-transform ' + (ad.enabled ? 'translate-x-4' : '') + '"></span>' +
          '</button>' +
          '</div>' +
          '<div class="flex items-center justify-between gap-2 pt-2 border-t ' + th.divider + ' text-[11px]">' +
          '<span class="font-mono-num ' + th.mutedText + '">Просмотры: <strong class="' + th.titleText + '">' + ad.views + '</strong></span>' +
          (ad.feedPath
            ? '<button type="button" data-action="copy-xml" data-path="' + esc(ad.feedPath) + '" class="inline-flex items-center gap-1 font-bold ' + th.accentText + ' hover:underline cursor-pointer"><i data-lucide="copy" class="w-3 h-3"></i><span>XML-фид</span></button>'
            : '<button type="button" data-action="demo-toast" data-msg="Опубликован демо-пост в Telegram" class="font-bold ' + th.accentText + ' hover:underline cursor-pointer">Опубликовать сейчас</button>') +
          '</div>' +
          '</div>'
        );
      }).join('') +
      '</div>' +
      '</div>'
    );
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
      '<h4 class="text-xs font-extrabold uppercase tracking-wider ' + th.titleText + '">Права доступа и видимость</h4>' +
      '<div class="divide-y ' + (th.dark ? 'divide-[#1e293b]' : 'divide-slate-200') + ' border ' + th.divider + ' rounded-xl overflow-hidden">' +
      rows.map(function (r) {
        var on = !!st.access[r.key];
        return (
          '<div class="p-3.5 flex items-center justify-between gap-4 ' + (th.dark ? 'bg-[#0b1424]' : 'bg-white') + '">' +
          '<div><div class="text-xs font-bold ' + th.titleText + '">' + esc(r.title) + '</div>' +
          '<div class="text-[11.5px] ' + th.mutedText + ' mt-0.5">' + esc(r.desc) + '</div></div>' +
          '<button type="button" data-action="toggle-access" data-field="' + r.key + '" aria-pressed="' + (on ? 'true' : 'false') + '" ' +
          'class="relative w-10 h-6 rounded-full transition-colors shrink-0 cursor-pointer ' + (on ? 'bg-emerald-500' : (th.dark ? 'bg-slate-700' : 'bg-slate-300')) + '">' +
          '<span class="absolute top-1 left-1 w-4 h-4 rounded-full bg-white shadow transition-transform ' + (on ? 'translate-x-4' : '') + '"></span>' +
          '</button>' +
          '</div>'
        );
      }).join('') +
      '</div>' +
      renderAuditFooter(store, opts) +
      '</div>'
    );
  }

  function renderLightbox(store) {
    var st = store.getState();
    if (!st.lightboxOpen) return '';
    var photos = store.getData().photos;
    var cur = photos[st.activePhotoIdx] || photos[0];
    return (
      '<div class="fixed inset-0 z-[100] bg-slate-950/92 backdrop-blur-md flex flex-col items-center justify-center p-4" data-action="close-lightbox-backdrop">' +
      '<div class="w-full max-w-5xl flex items-center justify-between text-white mb-3">' +
      '<span class="text-xs font-mono-num font-bold">' + (st.activePhotoIdx + 1) + ' / ' + photos.length + ' · ' + esc(cur.caption) + '</span>' +
      '<button type="button" data-action="close-lightbox" aria-label="Закрыть" class="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"><i data-lucide="x" class="w-5 h-5"></i></button>' +
      '</div>' +
      '<div class="relative w-full max-w-5xl flex items-center justify-center">' +
      '<button type="button" data-action="photo-prev" aria-label="Предыдущее фото" class="absolute left-2 sm:left-4 z-10 w-10 h-10 rounded-full bg-slate-950/70 hover:bg-slate-900 text-white border border-white/20 flex items-center justify-center cursor-pointer"><i data-lucide="chevron-left" class="w-5 h-5"></i></button>' +
      '<img src="' + esc(cur.url) + '" alt="' + esc(cur.caption) + '" class="max-h-[72vh] w-auto max-w-full rounded-xl object-contain shadow-2xl" />' +
      '<button type="button" data-action="photo-next" aria-label="Следующее фото" class="absolute right-2 sm:right-4 z-10 w-10 h-10 rounded-full bg-slate-950/70 hover:bg-slate-900 text-white border border-white/20 flex items-center justify-center cursor-pointer"><i data-lucide="chevron-right" class="w-5 h-5"></i></button>' +
      '</div>' +
      '<div class="mt-4 flex items-center gap-2 overflow-x-auto max-w-full pb-1">' +
      photos.map(function (p, i) {
        return (
          '<button type="button" data-action="set-photo" data-idx="' + i + '" class="shrink-0 w-16 h-11 rounded-lg overflow-hidden border-2 transition cursor-pointer ' +
          (i === st.activePhotoIdx ? 'border-white scale-105' : 'border-transparent opacity-60 hover:opacity-100') + '">' +
          '<img src="' + esc(p.url) + '" alt="" class="w-full h-full object-cover" /></button>'
        );
      }).join('') +
      '</div>' +
      '</div>'
    );
  }

  function renderInfoModal(store) {
    var st = store.getState();
    if (!st.infoModalOpen) return '';
    var meta = store.getData().protoMeta[st.proto];
    return (
      '<div class="fixed inset-0 z-[95] bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4" data-action="close-info-backdrop">' +
      '<div class="bg-white text-slate-900 rounded-2xl border border-slate-200 shadow-2xl max-w-lg w-full p-5 space-y-4">' +
      '<div class="flex items-start justify-between gap-3">' +
      '<div>' +
      '<span class="inline-flex px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-mono-num text-[11px] font-bold">Прототип ' + esc(meta.num) + '</span>' +
      '<h3 class="text-base font-extrabold mt-1.5">' + esc(meta.title) + '</h3>' +
      '<p class="text-xs text-slate-500 mt-0.5">' + esc(meta.subtitle) + '</p>' +
      '</div>' +
      '<button type="button" data-action="close-info" aria-label="Закрыть" class="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center cursor-pointer"><i data-lucide="x" class="w-4 h-4"></i></button>' +
      '</div>' +
      '<div class="space-y-2">' +
      '<div class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Что изменено относительно старой CRM</div>' +
      '<ul class="space-y-2">' +
      meta.changes.map(function (c) {
        return '<li class="flex items-start gap-2 text-xs text-slate-700 leading-relaxed"><i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"></i><span>' + esc(c) + '</span></li>';
      }).join('') +
      '</ul>' +
      '</div>' +
      '<div class="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">' +
      '<span>Горячие клавиши: 1–5 переключение макетов</span>' +
      '<button type="button" data-action="close-info" class="px-3 py-1.5 rounded-lg bg-slate-900 text-white font-bold cursor-pointer">Понятно</button>' +
      '</div>' +
      '</div>' +
      '</div>'
    );
  }

  function renderSecondaryTab(store, opts) {
    var tab = store.getState().activeTab;
    if (tab === 'feed') return renderFeedTab(store, opts);
    if (tab === 'relations') return renderRelationsTab(store, opts);
    if (tab === 'presentation') return renderPresentationTab(store, opts);
    if (tab === 'ads') return renderAdsTab(store, opts);
    if (tab === 'access') return renderAccessTab(store, opts);
    return null;
  }

  function renderTabIcon(tabId) {
    if (tabId === 'detail') return 'layout-dashboard';
    if (tabId === 'feed') return 'activity';
    if (tabId === 'relations') return 'link-2';
    if (tabId === 'presentation') return 'presentation';
    if (tabId === 'ads') return 'megaphone';
    return 'shield';
  }

  window.CRM_SHARED = {
    esc: esc,
    themeClasses: themeClasses,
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
    renderAuditFooter: renderAuditFooter,
    renderFeedTab: renderFeedTab,
    renderRelationsTab: renderRelationsTab,
    renderPresentationTab: renderPresentationTab,
    renderAdsTab: renderAdsTab,
    renderAccessTab: renderAccessTab,
    renderSecondaryTab: renderSecondaryTab,
    renderTabIcon: renderTabIcon,
    renderLightbox: renderLightbox,
    renderInfoModal: renderInfoModal
  };
})();
