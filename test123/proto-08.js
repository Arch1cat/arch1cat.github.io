(function () {
  'use strict';

  var S = window.CRM_SHARED;
  var L = window.CRM_LEAD_UI;
  window.CRM_PROTOS = window.CRM_PROTOS || {};

  // 08 · KPI Strip Hub (NO Left Sidebar · Balanced 6-Card KPI Grid — Zero clipping at 1440px + Workflow Rail)
  window.CRM_PROTOS.p8 = function renderProto08(store) {
    var st = store.getState();
    var safe = !!st.clientSafe;
    var opts = { dark: false, accent: 'cyan', radius: 'rounded-2xl', safe: safe };
    var activeDeal = st.deals[0];

    if (st.entity === 'lead' && L) {
      var ld = store.getLeadData();
      var lCounts = L.getLeadNavCounts(store);
      var lMissed = st.leadCall.consecutiveMissed;
      var lAllowed = ['lead_summary', 'lead_matches', 'lead_brief', 'lead_location', 'lead_presentation'];
      var lActive = safe && lAllowed.indexOf(st.leadTab) === -1 ? 'lead_summary' : st.leadTab;
      var lSec = lActive === 'lead_summary' ? null : L.renderLeadSecondaryTab(store, Object.assign({}, opts, { leadTab: lActive }));

      var lKpiPrimary = [
        { id: 'lead_summary', icon: 'layout-dashboard', title: 'Бюджет', metric: ld.budgetShort },
        { id: 'lead_matches', icon: 'building-2', title: 'Подборка', metric: lCounts.matches + ' объ. · 96%' },
        { id: 'lead_brief', icon: 'clipboard-list', title: 'Критерии', metric: '2к · 55–75 м²' },
        { id: 'lead_location', icon: 'map-pin', title: 'Локация', metric: '2 станции метро' }
      ].concat(safe ? [
        { id: 'lead_presentation', icon: 'presentation', title: 'Клиенту', metric: st.leadPres.propIds.length + ' варианта' }
      ] : [
        { id: 'lead_client', icon: 'phone-call', title: 'Клиент', metric: lMissed > 0 ? ('Недозвон ' + lMissed + '/5') : 'На связи' },
        { id: 'lead_relations', icon: 'handshake', title: 'Сделки', metric: '#D-418 · ' + st.leadOffers.length + ' офер' }
      ]);

      var lMorePills = safe ? [] : [
        { id: 'lead_feed', label: 'Лента (' + lCounts.feed + ')' },
        { id: 'lead_presentation', label: 'Подборка клиенту' },
        { id: 'lead_access', label: 'Доступ' }
      ];

      var lSummary =
        '<div class="space-y-4">' +
        L.renderLeadArchivedBanner(store) +
        (safe ? '<div data-testid="client-safe-banner" class="bg-sky-50 border border-sky-200 text-sky-950 rounded-2xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold"><span class="inline-flex items-center gap-2"><i data-lucide="shield-check" class="w-4 h-4 text-[#0284c7]"></i>Режим клиента: телефон и рабочие вкладки скрыты.</span><button type="button" data-action="toggle-client-safe" class="font-bold text-[#0284c7] underline cursor-pointer">Вернуть режим риелтора</button></div>' : '') +
        '  <div class="surface-card p-3.5">' + L.renderLeadFunnelBar(store, opts) + '</div>' +
        '  <div class="surface-card p-5">' + L.renderLeadBriefSummary(store, opts) + '</div>' +
        '  <div class="surface-card p-4 sm:p-5">' + L.renderLeadShortlistPreview(store, opts, 3) + '</div>' +
        '</div>';

      var lRail = !safe
        ? '<aside class="w-full xl:w-[304px] shrink-0 bg-white border-t xl:border-t-0 xl:border-l border-slate-200 p-4 space-y-4">' +
          '  <div class="p-3.5 rounded-2xl bg-sky-50/80 border border-sky-200 space-y-2.5">' +
          '    <div class="flex items-center justify-between"><span class="text-xs font-extrabold text-[#0284c7]">Сделка #' + S.esc(activeDeal.id) + '</span><span class="text-[10.5px] font-bold text-sky-900">' + S.esc(activeDeal.pipelineSteps[activeDeal.stepIndex]) + '</span></div>' +
          '    <div class="flex gap-1">' + activeDeal.pipelineSteps.map(function (_, i) { return '<span class="h-1.5 flex-1 rounded-full ' + (i <= activeDeal.stepIndex ? 'bg-[#0284c7]' : 'bg-sky-200') + '"></span>'; }).join('') + '</div>' +
          '    <button type="button" data-action="advance-deal" data-deal="' + S.esc(activeDeal.id) + '" class="tap-btn w-full h-8 rounded-lg bg-[#0284c7] hover:bg-[#0369a1] text-white text-[11.5px] font-bold cursor-pointer">След. этап →</button>' +
          '  </div>' +
          '  <div class="pt-3 border-t border-slate-100">' + L.renderLeadCallBlock(store, { compact: true }) + '</div>' +
          '  <div class="pt-3 border-t border-slate-100">' + L.renderLeadClientBlock(store, opts) + '</div>' +
          '  <div class="pt-3 border-t border-slate-100 space-y-2">' +
          '    <div class="flex items-center justify-between"><span class="text-xs font-bold text-slate-700">Задачи заявки</span><button type="button" data-action="set-lead-tab" data-tab="lead_relations" class="text-[11px] font-bold text-[#0284c7] cursor-pointer">Все →</button></div>' +
          st.leadTasks.slice(0, 3).map(function (tk) {
            return '<button type="button" data-action="toggle-lead-task" data-task="' + S.esc(tk.id) + '" class="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start gap-2 text-left cursor-pointer"><span class="w-4 h-4 mt-0.5 rounded border shrink-0 flex items-center justify-center ' + (tk.done ? 'bg-[#0284c7] border-[#0284c7] text-white' : 'border-slate-300 bg-white') + '">' + (tk.done ? '<i data-lucide="check" class="w-3 h-3"></i>' : '') + '</span><span class="min-w-0 flex-1"><span class="text-[11.5px] font-bold block ' + (tk.done ? 'line-through opacity-50' : 'text-slate-800') + '">' + S.esc(tk.title) + '</span><span class="text-[10.5px] text-slate-400">' + S.esc(tk.due) + '</span></span></button>';
          }).join('') +
          '  </div>' +
          '</aside>'
        : '';

      return (
        '<div class="font-onest theme-cyan bg-[#f0f6fa] text-slate-900 min-h-[calc(100vh-48px)] flex flex-col">' +
        '  <header class="bg-white border-b border-slate-200 px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">' +
        '    <div class="min-w-0 flex-1"><div class="flex items-center gap-2"><span class="font-mono-num text-[11px] font-extrabold px-2 py-0.5 rounded bg-sky-50 text-[#0284c7] border border-sky-200">' + S.esc(ld.number) + '</span><h1 class="text-sm sm:text-lg font-extrabold text-slate-900 truncate">' + S.esc(ld.title) + '</h1></div><p class="text-[11.5px] text-slate-500 mt-0.5 truncate">' + S.esc(safe ? ld.district : (ld.clients[0].name + ' · ' + ld.district)) + ' · Навигация KPI-карточками</p></div>' +
        '    <div class="flex items-center gap-2 shrink-0">' +
        '      <button type="button" data-action="toggle-client-safe" data-testid="client-safe-toggle" class="tap-btn h-8 px-2.5 rounded-lg border text-xs font-bold inline-flex items-center gap-1 cursor-pointer ' + (safe ? 'bg-[#0284c7] border-[#0284c7] text-white' : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50') + '"><i data-lucide="' + (safe ? 'eye' : 'eye-off') + '" class="w-3.5 h-3.5"></i><span>' + (safe ? 'Клиент: ВКЛ' : 'Клиент') + '</span></button>' +
        (!safe ? L.renderLeadStageDropdown(store, { align: 'right', compact: true }) : '') +
        L.renderLeadActionsMenu(store, opts) +
        '    </div>' +
        '  </header>' +
        '  <nav class="px-4 sm:px-6 py-2.5 bg-white/85 border-b border-slate-200 space-y-2" aria-label="KPI навигация заявки">' +
        '    <div class="grid grid-cols-2 sm:grid-cols-3 ' + (safe ? 'lg:grid-cols-5' : 'lg:grid-cols-6') + ' gap-2">' +
        lKpiPrimary.map(function (t) {
          var on = lActive === t.id;
          return '<button type="button" data-action="set-lead-tab" data-tab="' + t.id + '" class="p-2.5 rounded-xl border text-left transition cursor-pointer flex flex-col gap-1 ' + (on ? 'bg-sky-50 border-[#0284c7] shadow-sm' : 'bg-white border-slate-200 hover:border-sky-300') + '">' +
            '<span class="flex items-center gap-1.5 text-[11px] font-bold ' + (on ? 'text-[#0284c7]' : 'text-slate-500') + '"><i data-lucide="' + t.icon + '" class="w-3.5 h-3.5 shrink-0"></i><span class="truncate">' + S.esc(t.title) + '</span></span>' +
            '<span class="text-xs font-extrabold font-mono-num text-slate-900 truncate">' + S.esc(t.metric) + '</span></button>';
        }).join('') +
        '    </div>' +
        (lMorePills.length
          ? '<div class="flex flex-wrap gap-1.5">' + lMorePills.map(function (p) {
              var on = lActive === p.id;
              return '<button type="button" data-action="set-lead-tab" data-tab="' + p.id + '" class="h-7 px-2.5 rounded-lg text-[11px] font-bold border cursor-pointer ' + (on ? 'bg-[#0284c7] border-[#0284c7] text-white' : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-white') + '">' + S.esc(p.label) + '</button>';
            }).join('') + '</div>'
          : '') +
        '  </nav>' +
        '  <div class="flex-1 flex flex-col xl:flex-row">' +
        '    <main class="flex-1 min-w-0 p-4 sm:p-5">' + (lSec !== null ? '<div class="space-y-4">' + L.renderLeadArchivedBanner(store) + '<div class="surface-card p-5">' + lSec + '</div></div>' : lSummary) + '</main>' +
        lRail +
        '  </div>' +
        '</div>'
      );
    }

    // ── OBJECT MODE (#904) — Balanced 6-card KPI grid (zero horizontal clipping!) ──
    var data = store.getData();
    var deal = store.getDeal();
    var loc = data.location;
    var photos = data.photos;
    var activePhoto = photos[st.activePhotoIdx] || photos[0];
    var counts = S.getNavCounts(store);
    var missed = st.call.consecutiveMissed;
    var activeTab = safe && ['detail', 'info', 'media', 'location', 'presentation'].indexOf(st.activeTab) === -1 ? 'detail' : st.activeTab;
    var secondary = activeTab === 'detail' ? null : S.renderSecondaryTab(store, Object.assign({}, opts, { activeTab: activeTab }));

    var kpiPrimary = [
      { id: 'detail', icon: 'layout-dashboard', title: 'Сводка', metric: deal.priceMain },
      { id: 'info', icon: 'file-sliders', title: 'Об объекте', metric: '64 м² · 2 комн' },
      { id: 'media', icon: 'images', title: 'Медиа', metric: photos.length + ' фото · ' + data.documents.length + ' PDF' },
      { id: 'location', icon: 'map-pin', title: 'Локация', metric: 'м. 6 мин пешком' }
    ].concat(safe ? [
      { id: 'presentation', icon: 'presentation', title: 'PDF', metric: 'Буклет A4' }
    ] : [
      { id: 'contacts', icon: 'phone-call', title: 'Контакты', metric: missed > 0 ? ('Недозвон ' + missed + '/5') : 'Дозвон ок' },
      { id: 'relations', icon: 'link-2', title: 'Связи', metric: st.leads.length + ' лида · #D-418' }
    ]);

    var morePills = safe ? [] : [
      { id: 'feed', label: 'Лента (' + counts.feed + ')' },
      { id: 'presentation', label: 'PDF-презентация' },
      { id: 'ads', label: 'Реклама (' + data.views.views30d + ' просм.)' },
      { id: 'access', label: 'Доступ' }
    ];

    var summaryHtml =
      '<div class="space-y-4">' +
      (safe
        ? '<div data-testid="client-safe-banner" class="bg-sky-50 border border-sky-200 text-sky-950 rounded-2xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold"><span class="inline-flex items-center gap-2"><i data-lucide="shield-check" class="w-4 h-4 text-[#0284c7]"></i>Режим клиента: контакты владельца и служебные KPI-вкладки скрыты.</span><button type="button" data-action="toggle-client-safe" class="font-bold text-[#0284c7] underline cursor-pointer">Вернуть режим риелтора</button></div>'
        : '') +
      '  <section class="grid grid-cols-1 xl:grid-cols-12 gap-4">' +
      '    <div class="xl:col-span-5 surface-card overflow-hidden flex flex-col">' +
      '      <div class="relative h-[195px] sm:h-[215px] bg-slate-200"><img src="' + S.esc(activePhoto.url) + '" alt="" data-action="open-lightbox" data-idx="' + st.activePhotoIdx + '" class="w-full h-full object-cover cursor-zoom-in" /><div class="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-lg bg-[#0284c7] text-white text-[11px] font-bold">' + S.esc(deal.badge) + '</div><div class="absolute bottom-2.5 right-2.5 flex gap-1"><button type="button" data-action="photo-prev" class="w-7 h-7 rounded-lg bg-white/95 text-slate-900 shadow flex items-center justify-center cursor-pointer"><i data-lucide="chevron-left" class="w-3.5 h-3.5"></i></button><button type="button" data-action="photo-next" class="w-7 h-7 rounded-lg bg-white/95 text-slate-900 shadow flex items-center justify-center cursor-pointer"><i data-lucide="chevron-right" class="w-3.5 h-3.5"></i></button></div></div>' +
      '      <div class="p-2 flex gap-1.5 overflow-x-auto no-scrollbar border-t border-slate-100">' + photos.map(function (p, i) { return '<button type="button" data-action="set-photo" data-idx="' + i + '" class="shrink-0 w-12 h-8 rounded-lg overflow-hidden border-2 cursor-pointer ' + (i === st.activePhotoIdx ? 'border-[#0284c7]' : 'border-transparent opacity-60 hover:opacity-100') + '"><img src="' + S.esc(p.url) + '" alt="" class="w-full h-full object-cover" /></button>'; }).join('') + '</div>' +
      '      <div class="px-3 py-2.5 border-t border-slate-100">' + S.renderMarketBar(store, opts) + '</div>' +
      '    </div>' +
      '    <div class="xl:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-4">' +
      (!safe ? '<div class="surface-card p-4">' + S.renderOwnerBlock(store, opts) + '</div>' : '<div class="surface-card p-4 space-y-2"><div class="text-xs font-bold text-[#0284c7]">Автономность</div><p class="text-xs text-slate-600 leading-relaxed">Резервный генератор, подземное укрытие, охрана 24/7.</p></div>') +
      '      <div class="surface-card p-4">' + S.renderAgentBlock(store, opts) + '</div>' +
      '      <div class="md:col-span-2 surface-card p-4 space-y-2">' +
      '        <div class="flex items-center justify-between text-xs"><span class="font-bold text-slate-800">Локация · м. ' + S.esc(loc.metro) + ' (' + S.esc(loc.metroWalk) + ')</span><button type="button" data-action="set-tab" data-tab="location" class="text-[11px] font-bold text-[#0284c7] cursor-pointer">Карта →</button></div>' +
      S.renderInteractiveMap(store, Object.assign({}, opts, { heightClass: 'h-36' })) +
      '      </div>' +
      '    </div>' +
      '  </section>' +
      '</div>';

    var workflowRail = !safe
      ? '<aside class="w-full xl:w-[304px] shrink-0 bg-white border-t xl:border-t-0 xl:border-l border-slate-200 p-4 space-y-4">' +
        '  <div class="p-3.5 rounded-2xl bg-sky-50/80 border border-sky-200 space-y-2.5">' +
        '    <div class="flex items-center justify-between"><span class="text-xs font-extrabold text-[#0284c7]">Сделка #' + S.esc(activeDeal.id) + '</span><span class="text-[10.5px] font-bold text-sky-900">' + S.esc(activeDeal.pipelineSteps[activeDeal.stepIndex]) + '</span></div>' +
        '    <div class="text-xs font-extrabold text-slate-900">' + S.esc(activeDeal.title) + '</div>' +
        '    <div class="flex gap-1">' + activeDeal.pipelineSteps.map(function (_, i) { return '<span class="h-1.5 flex-1 rounded-full ' + (i <= activeDeal.stepIndex ? 'bg-[#0284c7]' : 'bg-sky-200') + '"></span>'; }).join('') + '</div>' +
        '    <div class="flex gap-1.5"><button type="button" data-action="advance-deal" data-deal="' + S.esc(activeDeal.id) + '" class="tap-btn flex-1 h-8 rounded-lg bg-[#0284c7] hover:bg-[#0369a1] text-white text-[11px] font-bold cursor-pointer">След. этап →</button><button type="button" data-action="open-lead-from-property" class="tap-btn h-8 px-2.5 rounded-lg bg-white border border-sky-200 text-[#0284c7] text-[11px] font-bold cursor-pointer">#312</button></div>' +
        '  </div>' +
        '  <div class="pt-3 border-t border-slate-100">' + S.renderCallCheckBlock(store, Object.assign({}, opts, { compact: true })) + '</div>' +
        '  <div class="pt-3 border-t border-slate-100 space-y-2">' +
        '    <div class="flex items-center justify-between"><span class="text-xs font-bold text-slate-700">Задачи</span><button type="button" data-action="set-tab" data-tab="relations" class="text-[11px] font-bold text-[#0284c7] cursor-pointer">Все →</button></div>' +
        st.tasks.slice(0, 3).map(function (tk) {
          return '<button type="button" data-action="toggle-task" data-task="' + S.esc(tk.id) + '" class="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start gap-2 text-left cursor-pointer"><span class="w-4 h-4 mt-0.5 rounded border shrink-0 flex items-center justify-center ' + (tk.done ? 'bg-[#0284c7] border-[#0284c7] text-white' : 'border-slate-300 bg-white') + '">' + (tk.done ? '<i data-lucide="check" class="w-3 h-3"></i>' : '') + '</span><span class="min-w-0 flex-1"><span class="text-[11.5px] font-bold block ' + (tk.done ? 'line-through opacity-50' : 'text-slate-800') + '">' + S.esc(tk.title) + '</span><span class="text-[10.5px] text-slate-400">' + S.esc(tk.due) + '</span></span></button>';
        }).join('') +
        '  </div>' +
        '</aside>'
      : '';

    return (
      '<div class="font-onest theme-cyan bg-[#f0f6fa] text-slate-900 min-h-[calc(100vh-48px)] flex flex-col">' +
      '  <header class="bg-white border-b border-slate-200 px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">' +
      '    <div class="min-w-0 flex-1"><div class="flex items-center gap-2"><span class="font-mono-num text-[11px] font-extrabold px-2 py-0.5 rounded bg-sky-50 text-[#0284c7] border border-sky-200">' + S.esc(data.objectNumber) + '</span><h1 class="text-sm sm:text-lg font-extrabold text-slate-900 truncate">' + S.esc(deal.title) + '</h1></div><p class="text-[11.5px] text-slate-500 mt-0.5 truncate">' + S.esc(safe ? (loc.city + ', ' + loc.district) : loc.compactAddress) + ' · Навигация KPI-карточками</p></div>' +
      '    <div class="flex items-center gap-2 shrink-0">' +
      '      <button type="button" data-action="toggle-client-safe" data-testid="client-safe-toggle" class="tap-btn h-8 px-2.5 rounded-lg border text-xs font-bold inline-flex items-center gap-1 cursor-pointer ' + (safe ? 'bg-[#0284c7] border-[#0284c7] text-white' : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50') + '"><i data-lucide="' + (safe ? 'eye' : 'eye-off') + '" class="w-3.5 h-3.5"></i><span>' + (safe ? 'Клиент: ВКЛ' : 'Клиент') + '</span></button>' +
      (!safe ? S.renderStageDropdown(store, { dark: false, align: 'right', compact: true }) : '') +
      S.renderActionsMenu(store, { dark: false }) +
      '    </div>' +
      '  </header>' +

      '  <nav class="px-4 sm:px-6 py-2.5 bg-white/85 border-b border-slate-200 space-y-2" aria-label="KPI навигация">' +
      '    <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-' + (safe ? '5' : '6') + ' gap-2">' +
      kpiPrimary.map(function (t) {
        var on = activeTab === t.id;
        return '<button type="button" data-action="set-tab" data-tab="' + t.id + '" class="p-2.5 rounded-xl border text-left transition cursor-pointer flex flex-col gap-1 ' +
          (on ? 'bg-sky-50 border-[#0284c7] shadow-sm' : 'bg-white border-slate-200 hover:border-sky-300') + '">' +
          '<span class="flex items-center gap-1.5 text-[11px] font-bold ' + (on ? 'text-[#0284c7]' : 'text-slate-500') + '"><i data-lucide="' + t.icon + '" class="w-3.5 h-3.5 shrink-0"></i><span class="truncate">' + S.esc(t.title) + '</span></span>' +
          '<span class="text-xs font-extrabold font-mono-num text-slate-900 truncate">' + S.esc(t.metric) + '</span>' +
          '</button>';
      }).join('') +
      '    </div>' +
      (morePills.length
        ? '<div class="flex flex-wrap gap-1.5">' + morePills.map(function (p) {
            var on = activeTab === p.id;
            return '<button type="button" data-action="set-tab" data-tab="' + p.id + '" class="h-7 px-2.5 rounded-lg text-[11px] font-bold border cursor-pointer ' + (on ? 'bg-[#0284c7] border-[#0284c7] text-white' : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-white') + '">' + S.esc(p.label) + '</button>';
          }).join('') + '</div>'
        : '') +
      '  </nav>' +

      '  <div class="flex-1 flex flex-col xl:flex-row">' +
      '    <main class="flex-1 min-w-0 p-4 sm:p-5">' +
      (secondary !== null ? '<div class="surface-card p-5">' + secondary + '</div>' : summaryHtml) +
      '    </main>' +
      workflowRail +
      '  </div>' +
      '</div>'
    );
  };
})();
