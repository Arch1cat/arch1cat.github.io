(function () {
  'use strict';

  var S = window.CRM_SHARED;
  var L = window.CRM_LEAD_UI;
  window.CRM_PROTOS = window.CRM_PROTOS || {};

  // 09 · Chat-Split Pro (ZERO Left Sidebar · 65% Workspace Left + 35% Always-Open Live Dock Right)
  window.CRM_PROTOS.p9 = function renderProto09(store) {
    var st = store.getState();
    var opts = { dark: false, accent: 'blue', radius: 'rounded-xl' };

    if (st.entity === 'lead' && L) {
      var ld = store.getLeadData();
      var lCounts = L.getLeadNavCounts(store);
      var lActive = st.leadTab === 'lead_feed' ? 'lead_summary' : st.leadTab;
      var lSec = lActive === 'lead_summary' ? null : L.renderLeadSecondaryTab(store, Object.assign({}, opts, { leadTab: lActive }));
      var lOpenTasks = st.leadTasks.filter(function (t) { return !t.done; }).length;
      var lDockTab = st.leadDockTab || 'feed';

      var lPills = [
        { id: 'lead_summary', label: 'Сводка' },
        { id: 'lead_brief', label: 'Бриф' },
        { id: 'lead_matches', label: 'Подборка (' + lCounts.matches + ')' },
        { id: 'lead_location', label: 'Локация' },
        { id: 'lead_client', label: 'Клиент' },
        { id: 'lead_relations', label: 'Сделки (' + lCounts.relations + ')' },
        { id: 'lead_presentation', label: 'Клиенту' },
        { id: 'lead_access', label: 'Доступ' }
      ];

      var lSummary =
        '<div class="space-y-4">' +
        L.renderLeadArchivedBanner(store) +
        '  <div class="surface-card p-3.5">' + L.renderLeadFunnelBar(store, opts) + '</div>' +
        '  <div class="surface-card p-5">' + L.renderLeadBriefSummary(store, opts) + '</div>' +
        '  <div class="grid grid-cols-1 md:grid-cols-2 gap-4"><div class="surface-card p-4">' + L.renderLeadClientBlock(store, opts) + '</div><div class="surface-card p-4">' + S.renderAgentBlock(store, opts) + '</div></div>' +
        '  <div class="surface-card p-4 space-y-2">' +
        '    <div class="flex items-center justify-between text-xs"><span class="font-bold text-slate-800">Карта зоны поиска</span><button type="button" data-action="set-lead-tab" data-tab="lead_location" class="text-[11px] font-bold text-[#2563eb] cursor-pointer">Подробнее →</button></div>' +
        L.renderLeadSearchMap(store, Object.assign({}, opts, { heightClass: 'h-48' })) +
        '  </div>' +
        '</div>';

      var lDockBody = lDockTab === 'matches'
        ? '<div class="space-y-2.5">' + st.leadMatches.map(function (m) {
            return '<div class="p-3 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2"><div class="flex items-center gap-2.5"><img src="' + S.esc(m.photoUrl) + '" alt="" class="w-12 h-10 rounded-lg object-cover shrink-0 cursor-zoom-in" data-action="open-lightbox" data-idx="' + m.photoIdx + '" /><div class="min-w-0 flex-1"><div class="text-xs font-extrabold text-slate-900 truncate">' + S.esc(m.code) + ' · ' + S.esc(m.price) + '</div><div class="text-[11px] text-slate-500 truncate">' + m.match + '% match · ' + S.esc(m.floor) + '</div></div></div><div class="flex gap-1.5">' +
              (m.canOpenObject ? '<button type="button" data-action="open-property-from-lead" class="flex-1 h-7 rounded-lg bg-[#2563eb] text-white text-[11px] font-bold cursor-pointer">Открыть #904</button>' : '<button type="button" data-action="schedule-match-showing" data-prop="' + S.esc(m.id) + '" class="flex-1 h-7 rounded-lg bg-white border border-slate-200 text-slate-700 text-[11px] font-bold cursor-pointer">Показ</button>') +
              '</div></div>';
          }).join('') + '</div>'
        : lDockTab === 'tasks'
        ? '<div class="space-y-2.5"><form data-action="add-lead-task-form" class="flex gap-1.5"><input type="text" name="leadTaskTitle" data-lead-task-input="true" value="' + S.esc(st.leadTaskDraft) + '" placeholder="Новая задача…" class="flex-1 h-8 rounded-lg px-2.5 text-xs bg-slate-50 border border-slate-200" /><button type="submit" class="h-8 px-3 rounded-lg bg-[#2563eb] text-white text-xs font-bold cursor-pointer">+</button></form>' +
          st.leadTasks.map(function (tk) { return '<button type="button" data-action="toggle-lead-task" data-task="' + S.esc(tk.id) + '" class="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-200/80 flex items-start gap-2 text-left cursor-pointer"><span class="w-4 h-4 mt-0.5 rounded border shrink-0 flex items-center justify-center ' + (tk.done ? 'bg-[#2563eb] border-[#2563eb] text-white' : 'border-slate-300 bg-white') + '">' + (tk.done ? '<i data-lucide="check" class="w-3 h-3"></i>' : '') + '</span><span class="min-w-0 flex-1"><span class="text-xs font-bold block ' + (tk.done ? 'line-through opacity-50' : 'text-slate-900') + '">' + S.esc(tk.title) + '</span><span class="text-[11px] text-slate-500">' + S.esc(tk.due) + '</span></span></button>'; }).join('') + '</div>'
        : L.renderLeadFeedTab(store, Object.assign({}, opts, { compact: true }));

      var lRightDock = st.rightDockOpen
        ? '<aside class="w-full xl:w-[376px] shrink-0 bg-white border-t xl:border-t-0 xl:border-l border-slate-200 xl:sticky xl:top-12 xl:h-[calc(100vh-48px)] xl:overflow-y-auto slim-scroll">' +
          '  <div class="px-3.5 py-2.5 border-b border-slate-100 bg-slate-50/70">' + L.renderLeadCallBlock(store, { ultraCompact: true }) + '</div>' +
          '  <div class="px-3.5 pt-1 border-b border-slate-200 flex gap-3">' +
          [{ id: 'feed', l: 'Лента', c: st.leadFeed.length }, { id: 'matches', l: 'Подборка', c: st.leadMatches.length }, { id: 'tasks', l: 'Задачи', c: lOpenTasks }].map(function (dt) {
            var on = lDockTab === dt.id;
            return '<button type="button" data-action="set-lead-dock-tab" data-dock="' + dt.id + '" class="px-1 py-2.5 text-xs font-bold border-b-2 transition cursor-pointer ' + (on ? 'border-[#2563eb] text-[#2563eb]' : 'border-transparent text-slate-500 hover:text-slate-900') + '">' + dt.l + ' <span class="font-mono-num text-[10.5px] opacity-75">' + dt.c + '</span></button>';
          }).join('') +
          '  </div>' +
          '  <div class="p-3.5">' + lDockBody + '</div>' +
          '</aside>'
        : '';

      return (
        '<div class="font-golos theme-blue bg-[#f8fafc] text-slate-900 min-h-[calc(100vh-48px)] flex flex-col xl:flex-row">' +
        '  <div class="flex-1 min-w-0 flex flex-col">' +
        '    <header class="bg-white border-b border-slate-200 px-4 sm:px-6 py-3 space-y-2.5">' +
        '      <div class="flex flex-wrap items-center justify-between gap-2">' +
        '        <div class="min-w-0 flex-1"><div class="flex items-center gap-2"><span class="font-mono-num text-[11px] font-extrabold text-[#2563eb]">' + S.esc(ld.number) + '</span><h1 class="text-sm sm:text-lg font-extrabold text-slate-900 truncate">' + S.esc(ld.title) + '</h1></div><p class="text-[11.5px] text-slate-500 truncate">' + S.esc(ld.clients[0].name) + ' · Экран 65% заявка + 35% живой чат</p></div>' +
        '        <div class="flex items-center gap-1.5 shrink-0"><button type="button" data-action="toggle-right-dock" class="hidden xl:inline-flex items-center gap-1.5 h-8 px-3 rounded-lg border text-xs font-bold cursor-pointer ' + (st.rightDockOpen ? 'bg-blue-50 border-blue-200 text-[#2563eb]' : 'bg-white border-slate-200 text-slate-600') + '"><i data-lucide="panel-right" class="w-3.5 h-3.5"></i><span>Чат</span></button>' + L.renderLeadActionsMenu(store, opts) + '</div>' +
        '      </div>' +
        '      <nav class="flex flex-wrap gap-1.5" aria-label="Разделы заявки">' +
        lPills.map(function (p) {
          var on = lActive === p.id;
          return '<button type="button" data-action="set-lead-tab" data-tab="' + p.id + '" class="h-7 px-2.5 rounded-full text-[11.5px] font-bold whitespace-nowrap transition cursor-pointer ' + (on ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900') + '">' + S.esc(p.label) + '</button>';
        }).join('') +
        '      </nav>' +
        '    </header>' +
        '    <main class="flex-1 min-w-0 p-4 sm:p-5">' + (lSec !== null ? '<div class="space-y-4">' + L.renderLeadArchivedBanner(store) + '<div class="surface-card p-5">' + lSec + '</div></div>' : lSummary) + '</main>' +
        '  </div>' +
        lRightDock +
        '</div>'
      );
    }

    // ── OBJECT MODE (#904) — Ultra-compact 1-line Call Check header in right Live Dock ──
    var data = store.getData();
    var deal = store.getDeal();
    var loc = data.location;
    var photos = data.photos;
    var activePhoto = photos[st.activePhotoIdx] || photos[0];
    var counts = S.getNavCounts(store);
    var openTasks = st.tasks.filter(function (t) { return !t.done; }).length;
    var activeTab = st.activeTab === 'feed' ? 'detail' : st.activeTab;
    var secondary = activeTab === 'detail' ? null : S.renderSecondaryTab(store, opts);

    var topPills = [
      { id: 'detail', label: 'Сводка' },
      { id: 'info', label: 'Об объекте' },
      { id: 'media', label: 'Медиа (' + counts.media + ')' },
      { id: 'location', label: 'Локация' },
      { id: 'contacts', label: 'Контакты' },
      { id: 'relations', label: 'Связи (' + counts.relations + ')' },
      { id: 'presentation', label: 'PDF' },
      { id: 'ads', label: 'Реклама' },
      { id: 'access', label: 'Доступ' }
    ];

    var summaryHtml =
      '<div class="space-y-4">' +
      '  <section class="grid grid-cols-1 md:grid-cols-12 gap-4">' +
      '    <div class="md:col-span-6 surface-card overflow-hidden flex flex-col">' +
      '      <div class="relative h-[185px] sm:h-[205px] bg-slate-200"><img src="' + S.esc(activePhoto.url) + '" alt="" data-action="open-lightbox" data-idx="' + st.activePhotoIdx + '" class="w-full h-full object-cover cursor-zoom-in" /><div class="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-white/95 text-slate-900 text-[10.5px] font-bold shadow-sm">' + S.esc(deal.badge) + '</div><div class="absolute bottom-2.5 right-2.5 flex gap-1"><button type="button" data-action="photo-prev" class="w-7 h-7 rounded bg-white/95 text-slate-900 shadow flex items-center justify-center cursor-pointer"><i data-lucide="chevron-left" class="w-3.5 h-3.5"></i></button><button type="button" data-action="photo-next" class="w-7 h-7 rounded bg-white/95 text-slate-900 shadow flex items-center justify-center cursor-pointer"><i data-lucide="chevron-right" class="w-3.5 h-3.5"></i></button></div></div>' +
      '      <div class="p-2 flex gap-1.5 overflow-x-auto no-scrollbar border-t border-slate-100">' + photos.map(function (p, i) { return '<button type="button" data-action="set-photo" data-idx="' + i + '" class="shrink-0 w-12 h-8 rounded overflow-hidden border-2 cursor-pointer ' + (i === st.activePhotoIdx ? 'border-[#2563eb]' : 'border-transparent opacity-60 hover:opacity-100') + '"><img src="' + S.esc(p.url) + '" alt="" class="w-full h-full object-cover" /></button>'; }).join('') + '</div>' +
      '    </div>' +
      '    <div class="md:col-span-6 surface-card p-4 flex flex-col justify-between gap-2.5">' +
      '      <div class="space-y-2.5">' +
      '        <div class="flex items-center justify-between gap-2"><span class="text-xs font-bold text-slate-500">Стоимость</span>' + S.renderStageDropdown(store, { dark: false, align: 'right', compact: true }) + '</div>' +
      '        <div class="flex items-baseline gap-2 flex-wrap"><span class="text-2xl font-extrabold font-mono-num text-slate-900">' + S.esc(deal.priceMain) + '</span><span class="text-xs font-mono-num text-[#2563eb] font-bold">' + S.esc(deal.pricePerM2) + '</span></div>' +
      '        <div class="grid grid-cols-4 divide-x divide-slate-200/80 py-2 border-y border-slate-100 text-center"><div><div class="text-sm font-extrabold font-mono-num">2</div><div class="text-[10px] text-slate-500">комн</div></div><div><div class="text-sm font-extrabold font-mono-num">64</div><div class="text-[10px] text-slate-500">м²</div></div><div><div class="text-sm font-extrabold font-mono-num">9/18</div><div class="text-[10px] text-slate-500">эт</div></div><div><div class="text-sm font-extrabold font-mono-num">2.85</div><div class="text-[10px] text-slate-500">м</div></div></div>' +
      '      </div>' +
      S.renderMarketBar(store, opts) +
      '    </div>' +
      '  </section>' +
      '  <div class="grid grid-cols-1 md:grid-cols-2 gap-4"><div class="surface-card p-4">' + S.renderOwnerBlock(store, opts) + '</div><div class="surface-card p-4">' + S.renderAgentBlock(store, opts) + '</div></div>' +
      '  <div class="surface-card p-4 space-y-2">' +
      '    <div class="flex items-center justify-between text-xs"><span class="font-bold text-slate-800">Локация · м. ' + S.esc(loc.metro) + ' (' + S.esc(loc.metroWalk) + ')</span><button type="button" data-action="set-tab" data-tab="location" class="text-[11px] font-bold text-[#2563eb] cursor-pointer">Карта и аналоги →</button></div>' +
      S.renderInteractiveMap(store, Object.assign({}, opts, { heightClass: 'h-48' })) +
      '  </div>' +
      '</div>';

    var missed = st.call.consecutiveMissed;
    var callStrip =
      '<div class="flex items-center justify-between gap-2">' +
      '  <span class="text-[11px] font-bold px-2 py-0.5 rounded-full border ' + (missed >= 3 ? 'bg-rose-50 border-rose-200 text-rose-700' : missed > 0 ? 'bg-amber-50 border-amber-200 text-amber-800' : 'bg-emerald-50 border-emerald-200 text-emerald-700') + '">' + (missed > 0 ? ('Недозвон ' + missed + '/5') : 'Дозвон ок') + '</span>' +
      '  <div class="flex gap-1"><button type="button" data-action="call-reached" class="h-7 px-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-bold cursor-pointer">Дозвон</button><button type="button" data-action="call-missed" class="h-7 px-2 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-bold cursor-pointer">Недозв.</button></div>' +
      '</div>';

    var dockTab = st.p9DockTab || 'feed';
    var dockBody = dockTab === 'tasks'
      ? '<div class="space-y-2.5"><form data-action="add-task-form" class="flex gap-1.5"><input type="text" name="taskTitle" data-task-input="true" value="' + S.esc(st.taskDraft) + '" placeholder="Новая задача…" class="flex-1 h-8 rounded-lg px-2.5 text-xs bg-slate-50 border border-slate-200 text-slate-900" /><button type="submit" class="h-8 px-3 rounded-lg bg-[#2563eb] text-white text-xs font-bold cursor-pointer">+</button></form>' +
        st.tasks.map(function (tk) { return '<button type="button" data-action="toggle-task" data-task="' + S.esc(tk.id) + '" class="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-200/80 flex items-start gap-2 text-left cursor-pointer"><span class="w-4 h-4 mt-0.5 rounded border shrink-0 flex items-center justify-center ' + (tk.done ? 'bg-[#2563eb] border-[#2563eb] text-white' : 'border-slate-300 bg-white') + '">' + (tk.done ? '<i data-lucide="check" class="w-3 h-3"></i>' : '') + '</span><span class="min-w-0 flex-1"><span class="text-xs font-bold block ' + (tk.done ? 'line-through opacity-50' : 'text-slate-900') + '">' + S.esc(tk.title) + '</span><span class="text-[11px] text-slate-500">' + S.esc(tk.due) + '</span></span></button>'; }).join('') + '</div>'
      : dockTab === 'leads'
      ? '<div class="space-y-2.5">' + st.leads.map(function (l) { return '<div class="p-3 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2"><div class="flex items-center gap-2.5">' + S.renderMatchRing(l.match, opts) + '<div class="min-w-0 flex-1"><div class="text-xs font-extrabold text-slate-900 truncate">' + S.esc(l.name) + '</div><div class="text-[11px] text-slate-500 truncate">' + S.esc(l.budget) + '</div></div></div><div class="flex gap-1.5">' + (l.id === 'ld1' ? '<button type="button" data-action="open-lead-from-property" class="flex-1 h-7 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-bold cursor-pointer">Заявка #312</button>' : '<button type="button" data-action="send-lead-pres" data-lead="' + S.esc(l.id) + '" class="flex-1 h-7 rounded-lg bg-white border border-slate-200 text-slate-700 text-[11px] font-bold cursor-pointer">' + (l.sentPres ? 'PDF ✓' : 'PDF') + '</button>') + '<button type="button" data-action="schedule-lead-showing" data-lead="' + S.esc(l.id) + '" class="flex-1 h-7 rounded-lg bg-[#2563eb] text-white text-[11px] font-bold cursor-pointer">' + (l.showingScheduled ? 'Показ ✓' : 'Показ') + '</button></div></div>'; }).join('') + '</div>'
      : S.renderFeedTab(store, Object.assign({}, opts, { compact: true }));

    var rightDock = st.rightDockOpen
      ? '<aside class="w-full xl:w-[376px] shrink-0 bg-white border-t xl:border-t-0 xl:border-l border-slate-200 xl:sticky xl:top-12 xl:h-[calc(100vh-48px)] xl:overflow-y-auto slim-scroll">' +
        '  <div class="px-3.5 py-2.5 border-b border-slate-100 bg-slate-50/70">' + callStrip + '</div>' +
        '  <div class="px-3.5 pt-1 border-b border-slate-200 flex gap-3">' +
        [{ id: 'feed', l: 'Лента', c: st.feed.length }, { id: 'tasks', l: 'Задачи', c: openTasks }, { id: 'leads', l: 'Лиды', c: st.leads.length }].map(function (dt) {
          var on = dockTab === dt.id;
          return '<button type="button" data-action="set-p9-dock-tab" data-dock="' + dt.id + '" class="px-1 py-2.5 text-xs font-bold border-b-2 transition cursor-pointer ' + (on ? 'border-[#2563eb] text-[#2563eb]' : 'border-transparent text-slate-500 hover:text-slate-900') + '">' + dt.l + ' <span class="font-mono-num text-[10.5px] opacity-75">' + dt.c + '</span></button>';
        }).join('') +
        '  </div>' +
        '  <div class="p-3.5">' + dockBody + '</div>' +
        '</aside>'
      : '';

    return (
      '<div class="font-golos theme-blue bg-[#f8fafc] text-slate-900 min-h-[calc(100vh-48px)] flex flex-col xl:flex-row">' +
      '  <div class="flex-1 min-w-0 flex flex-col">' +
      '    <header class="bg-white border-b border-slate-200 px-4 sm:px-6 py-3 space-y-2.5">' +
      '      <div class="flex flex-wrap items-center justify-between gap-2">' +
      '        <div class="min-w-0 flex-1"><div class="flex items-center gap-2"><span class="font-mono-num text-[11px] font-extrabold text-[#2563eb]">' + S.esc(data.objectNumber) + '</span><h1 class="text-sm sm:text-lg font-extrabold text-slate-900 truncate">' + S.esc(deal.title) + '</h1></div><p class="text-[11.5px] text-slate-500 truncate">' + S.esc(loc.compactAddress) + ' · Экран 65% объект + 35% живой чат</p></div>' +
      '        <div class="flex items-center gap-1.5 shrink-0"><button type="button" data-action="toggle-right-dock" class="hidden xl:inline-flex items-center gap-1.5 h-8 px-3 rounded-lg border text-xs font-bold cursor-pointer ' + (st.rightDockOpen ? 'bg-blue-50 border-blue-200 text-[#2563eb]' : 'bg-white border-slate-200 text-slate-600') + '"><i data-lucide="panel-right" class="w-3.5 h-3.5"></i><span>Чат</span></button>' + S.renderActionsMenu(store, { dark: false }) + '</div>' +
      '      </div>' +
      '      <nav class="flex flex-wrap gap-1.5" aria-label="Разделы">' +
      topPills.map(function (p) {
        var on = activeTab === p.id;
        return '<button type="button" data-action="set-tab" data-tab="' + p.id + '" class="h-7 px-2.5 rounded-full text-[11.5px] font-bold whitespace-nowrap transition cursor-pointer ' +
          (on ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900') + '">' + S.esc(p.label) + '</button>';
      }).join('') +
      '      </nav>' +
      '    </header>' +
      '    <main class="flex-1 min-w-0 p-4 sm:p-5">' +
      (secondary !== null ? '<div class="surface-card p-5">' + secondary + '</div>' : summaryHtml) +
      '    </main>' +
      '  </div>' +
      rightDock +
      '</div>'
    );
  };
})();
