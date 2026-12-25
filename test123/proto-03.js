(function () {
  'use strict';

  var S = window.CRM_SHARED;
  var L = window.CRM_LEAD_UI;
  window.CRM_PROTOS = window.CRM_PROTOS || {};

  // 03 · Top Ribbon (ZERO Sidebars · 2-Row Sticky Top Header + Horizontal Underline Tabs + 5/4/3 Dashboard)
  window.CRM_PROTOS.p3 = function renderProto03(store) {
    var st = store.getState();
    var opts = { dark: false, accent: 'cobalt', radius: 'rounded-xl' };

    if (st.entity === 'lead' && L) {
      var ld = store.getLeadData();
      var primary = ld.clients[0];
      var lCounts = L.getLeadNavCounts(store);
      var lSec = L.renderLeadSecondaryTab(store, opts);
      var activeDeal = st.deals[0];

      var lTabs = [
        { id: 'lead_summary', label: 'Сводка' },
        { id: 'lead_brief', label: 'Параметры и бриф' },
        { id: 'lead_matches', label: 'Подборка', count: lCounts.matches },
        { id: 'lead_location', label: 'Локация' },
        { id: 'lead_client', label: 'Клиент и прозвон' },
        { id: 'lead_relations', label: 'Сделки и задачи', count: lCounts.relations },
        { id: 'lead_feed', label: 'Лента', count: lCounts.feed },
        { id: 'lead_presentation', label: 'Подборка клиенту' },
        { id: 'lead_access', label: 'Доступ' }
      ];

      var lSummary =
        '<div class="space-y-4">' +
        L.renderLeadArchivedBanner(store) +
        '  <div class="surface-card p-3.5">' + L.renderLeadFunnelBar(store, opts) + '</div>' +
        '  <div class="grid grid-cols-1 xl:grid-cols-12 gap-4">' +
        '    <div class="xl:col-span-5 surface-card p-5 space-y-4">' + L.renderLeadBriefSummary(store, opts) + '<div class="pt-3 border-t border-slate-100">' + L.renderLeadCallBlock(store, { compact: true }) + '</div></div>' +
        '    <div class="xl:col-span-4 surface-card p-4 space-y-2.5">' +
        '      <div class="flex items-center justify-between"><h3 class="text-xs font-extrabold text-slate-900">Подборка (' + st.leadMatches.length + ')</h3><button type="button" data-action="set-lead-tab" data-tab="lead_matches" class="text-[11px] font-bold text-[#1d4ed8] cursor-pointer">Все →</button></div>' +
        st.leadMatches.slice(0, 3).map(function (m) {
          return '<div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200/70 flex items-center gap-2.5"><img src="' + S.esc(m.photoUrl) + '" alt="" class="w-12 h-10 rounded-lg object-cover shrink-0 cursor-zoom-in" data-action="open-lightbox" data-idx="' + m.photoIdx + '" /><div class="min-w-0 flex-1"><div class="text-xs font-extrabold text-slate-900 truncate">' + S.esc(m.code) + ' · ' + S.esc(m.price) + '</div><div class="text-[11px] text-slate-500 truncate">' + S.esc(m.shortTitle) + '</div></div>' +
            (m.canOpenObject ? '<button type="button" data-action="open-property-from-lead" class="px-2 py-1 rounded-lg bg-[#1d4ed8] text-white text-[10.5px] font-bold shrink-0 cursor-pointer">→</button>' : '<span class="font-mono-num text-[11px] font-bold text-emerald-700 shrink-0">' + m.match + '%</span>') +
            '</div>';
        }).join('') +
        '    </div>' +
        '    <div class="xl:col-span-3 space-y-3">' +
        '      <div class="surface-card p-4">' + L.renderLeadClientBlock(store, opts) + '</div>' +
        '      <div class="surface-card p-4 space-y-2"><div class="flex items-center justify-between text-xs"><span class="font-bold text-[#1d4ed8]">Сделка #' + S.esc(activeDeal.id) + '</span><span class="text-[11px] text-slate-500">Завтра 14:00</span></div><div class="text-xs font-bold text-slate-900">' + S.esc(activeDeal.pipelineSteps[activeDeal.stepIndex]) + '</div></div>' +
        '      <div class="surface-card p-3 space-y-2">' + L.renderLeadSearchMap(store, Object.assign({}, opts, { heightClass: 'h-32', compactOverlay: true })) + '</div>' +
        '    </div>' +
        '  </div>' +
        '</div>';

      return (
        '<div class="font-manrope theme-cobalt bg-[#f5f7fa] text-slate-900 min-h-[calc(100vh-48px)]">' +
        '  <header class="bg-white border-b border-slate-200 sticky top-12 z-30 shadow-sm">' +
        '    <div class="max-w-[1400px] mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">' +
        '      <div class="flex items-center gap-3 min-w-0 flex-1">' +
        '        <div class="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 text-[#1d4ed8] font-extrabold text-xs flex items-center justify-center shrink-0">' + S.esc(primary.initials) + '</div>' +
        '        <div class="min-w-0"><div class="flex items-center gap-2"><span class="font-mono-num text-[11px] font-extrabold px-1.5 py-0.5 rounded bg-blue-50 text-[#1d4ed8] border border-blue-200">' + S.esc(ld.number) + '</span><h1 class="text-sm sm:text-base font-extrabold text-slate-900 truncate">' + S.esc(ld.title) + '</h1></div><div class="text-[11.5px] text-slate-500 truncate"><strong class="font-mono-num text-slate-900">' + S.esc(ld.budgetLabel) + '</strong> · ' + S.esc(primary.name) + ' · ' + S.esc(ld.district) + '</div></div>' +
        '      </div>' +
        '      <div class="flex items-center gap-1.5 shrink-0">' +
        L.renderLeadStageDropdown(store, { align: 'right', compact: true }) +
        '        <button type="button" data-action="set-lead-tab" data-tab="lead_matches" class="tap-btn h-8 px-3 rounded-lg bg-[#1d4ed8] hover:bg-[#1e40af] text-white text-[11px] font-bold cursor-pointer">+ Подбор</button>' +
        L.renderLeadActionsMenu(store, opts) +
        '      </div>' +
        '    </div>' +
        '    <nav class="border-t border-slate-100" aria-label="Верхнее меню заявки">' +
        '      <div class="max-w-[1400px] mx-auto px-4 sm:px-6 flex items-center gap-1 overflow-x-auto no-scrollbar">' +
        lTabs.map(function (t) {
          var on = st.leadTab === t.id;
          return '<button type="button" data-action="set-lead-tab" data-tab="' + t.id + '" class="px-3 py-2.5 text-xs font-bold whitespace-nowrap shrink-0 border-b-2 transition cursor-pointer inline-flex items-center gap-1.5 ' +
            (on ? 'border-[#1d4ed8] text-[#1d4ed8]' : 'border-transparent text-slate-600 hover:text-slate-900') + '"><span>' + S.esc(t.label) + '</span>' +
            (t.count != null ? '<span class="font-mono-num text-[10px] px-1.5 py-0.5 rounded-full ' + (on ? 'bg-blue-50 text-[#1d4ed8]' : 'bg-slate-100 text-slate-500') + '">' + t.count + '</span>' : '') +
            '</button>';
        }).join('') +
        '      </div>' +
        '    </nav>' +
        '  </header>' +
        '  <main class="max-w-[1400px] mx-auto p-4 sm:p-6">' +
        (lSec !== null ? '<div class="space-y-4">' + L.renderLeadArchivedBanner(store) + '<div class="surface-card p-5 sm:p-6">' + lSec + '</div></div>' : lSummary) +
        '  </main>' +
        '</div>'
      );
    }

    // ── OBJECT MODE (#904) — De-crowded header + asymmetric 5/4/3 dashboard ──
    var data = store.getData();
    var deal = store.getDeal();
    var loc = data.location;
    var photos = data.photos;
    var cover = photos[st.coverPhotoIdx || 0] || photos[0];
    var activeDeal = st.deals[0];
    var counts = S.getNavCounts(store);
    var secondary = S.renderSecondaryTab(store, opts);

    var ribbonTabs = [
      { id: 'detail', label: 'Сводка' },
      { id: 'info', label: 'Об объекте' },
      { id: 'media', label: 'Медиа и файлы', count: counts.media },
      { id: 'location', label: 'Локация' },
      { id: 'contacts', label: 'Контакты и прозвон' },
      { id: 'relations', label: 'Связи', count: counts.relations },
      { id: 'feed', label: 'Лента', count: counts.feed },
      { id: 'presentation', label: 'PDF' },
      { id: 'ads', label: 'Реклама' },
      { id: 'access', label: 'Доступ' }
    ];

    var summaryHtml =
      '<div class="grid grid-cols-1 xl:grid-cols-12 gap-4">' +
      '  <div class="xl:col-span-5 space-y-3">' +
      '    <div class="grid grid-cols-2 gap-2">' +
      '      <div class="col-span-2 relative h-[195px] rounded-2xl overflow-hidden bg-slate-200 cursor-pointer group" data-action="open-lightbox" data-idx="0">' +
      '        <img src="' + S.esc(cover.url) + '" alt="" class="w-full h-full object-cover transition duration-500 group-hover:scale-[1.02]" />' +
      '        <div class="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent pointer-events-none"></div>' +
      '        <div class="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-white/95 text-slate-900 text-[10.5px] font-bold">' + S.esc(deal.badge) + '</div>' +
      '        <div class="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white text-xs font-semibold"><span class="truncate">' + S.esc(cover.caption) + '</span><span class="px-2 py-0.5 rounded bg-slate-950/75 font-mono-num text-[10.5px] shrink-0">' + photos.length + ' фото</span></div>' +
      '      </div>' +
      [1, 2].map(function (idx) {
        return '<div class="relative h-[76px] rounded-xl overflow-hidden bg-slate-200 cursor-pointer" data-action="open-lightbox" data-idx="' + idx + '"><img src="' + S.esc(photos[idx].url) + '" alt="" class="w-full h-full object-cover" />' +
          (idx === 2 ? '<div class="absolute inset-0 bg-slate-950/50 flex items-center justify-center text-white text-xs font-extrabold font-mono-num">+' + (photos.length - 3) + '</div>' : '') + '</div>';
      }).join('') +
      '    </div>' +
      '    <div class="surface-card p-3.5 space-y-2.5">' +
      S.renderMarketBar(store, opts) +
      '      <button type="button" data-action="set-tab" data-tab="media" class="w-full h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold cursor-pointer">Открыть все медиа и БТИ →</button>' +
      '    </div>' +
      '  </div>' +

      '  <div class="xl:col-span-4 space-y-3">' +
      '    <div class="surface-card p-4 space-y-3">' +
      '      <div class="grid grid-cols-4 divide-x divide-slate-200/80 text-center">' +
      '        <div><div class="text-lg font-extrabold font-mono-num text-slate-900">2</div><div class="text-[10.5px] text-slate-500">комн</div></div>' +
      '        <div><div class="text-lg font-extrabold font-mono-num text-slate-900">64</div><div class="text-[10.5px] text-slate-500">м²</div></div>' +
      '        <div><div class="text-lg font-extrabold font-mono-num text-slate-900">9/18</div><div class="text-[10.5px] text-slate-500">эт</div></div>' +
      '        <div><div class="text-lg font-extrabold font-mono-num text-slate-900">2.85</div><div class="text-[10.5px] text-slate-500">м</div></div>' +
      '      </div>' +
      '      <div class="pt-3 border-t border-slate-100">' + S.renderCallCheckBlock(store, Object.assign({}, opts, { compact: true })) + '</div>' +
      '    </div>' +
      '    <div class="surface-card p-4 space-y-3">' + S.renderOwnerBlock(store, opts) + '<div class="pt-3 border-t border-slate-100">' + S.renderAgentBlock(store, opts) + '</div></div>' +
      '  </div>' +

      '  <div class="xl:col-span-3 space-y-3">' +
      '    <div class="surface-card p-4 space-y-2.5">' +
      '      <div class="flex items-center justify-between"><span class="text-xs font-extrabold text-[#1d4ed8]">Сделка #' + S.esc(activeDeal.id) + '</span><button type="button" data-action="set-tab" data-tab="relations" class="text-[11px] font-bold text-[#1d4ed8] cursor-pointer">Все →</button></div>' +
      '      <div class="text-xs font-extrabold text-slate-900 leading-snug">' + S.esc(activeDeal.title) + '</div>' +
      '      <div class="space-y-1.5 pt-1">' +
      st.leads.slice(0, 2).map(function (l) {
        return '<div class="flex items-center gap-2 p-2 rounded-xl bg-slate-50">' + S.renderMatchRing(l.match, opts) + '<div class="min-w-0 flex-1"><div class="text-xs font-extrabold truncate">' + S.esc(l.name) + '</div><div class="text-[10.5px] text-slate-500 truncate">' + S.esc(l.status) + '</div></div>' +
          (l.id === 'ld1' ? '<button type="button" data-action="open-lead-from-property" title="Открыть заявку #312" class="text-[10.5px] font-bold text-[#1d4ed8] shrink-0 cursor-pointer">→</button>' : '') + '</div>';
      }).join('') +
      '      </div>' +
      '    </div>' +
      '    <div class="surface-card p-3.5 space-y-2">' +
      '      <div class="flex items-center justify-between text-xs"><span class="font-bold text-slate-800">м. ' + S.esc(loc.metro) + ' · 6 мин</span><button type="button" data-action="set-tab" data-tab="location" class="text-[11px] font-bold text-[#1d4ed8] cursor-pointer">Карта →</button></div>' +
      S.renderInteractiveMap(store, Object.assign({}, opts, { heightClass: 'h-36' })) +
      '    </div>' +
      '  </div>' +
      '</div>';

    return (
      '<div class="font-manrope theme-cobalt bg-[#f5f7fa] text-slate-900 min-h-[calc(100vh-48px)]">' +
      '  <header class="bg-white border-b border-slate-200 sticky top-12 z-30 shadow-sm">' +
      '    <div class="max-w-[1400px] mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">' +
      '      <div class="flex items-center gap-3 min-w-0 flex-1">' +
      '        <img src="' + S.esc(cover.url) + '" alt="" class="w-12 h-10 rounded-lg object-cover shrink-0 cursor-zoom-in" data-action="open-lightbox" data-idx="' + (st.coverPhotoIdx || 0) + '" />' +
      '        <div class="min-w-0">' +
      '          <div class="flex items-center gap-2"><span class="font-mono-num text-[11px] font-extrabold px-1.5 py-0.5 rounded bg-blue-50 text-[#1d4ed8] border border-blue-200">' + S.esc(data.objectNumber) + '</span><h1 class="text-sm sm:text-base font-extrabold text-slate-900 truncate">' + S.esc(deal.title) + '</h1></div>' +
      '          <div class="flex flex-wrap items-center gap-2 text-[11.5px] text-slate-500"><strong class="font-mono-num text-slate-900">' + S.esc(deal.priceMain) + '</strong><span>·</span><span>' + S.esc(deal.pricePerM2) + '</span><span>·</span><span class="truncate">' + S.esc(loc.compactAddress) + '</span></div>' +
      '        </div>' +
      '      </div>' +
      '      <div class="flex items-center gap-1.5 shrink-0">' +
      S.renderStageDropdown(store, { dark: false, align: 'right', compact: true }) +
      '        <button type="button" data-action="demo-toast" data-msg="Редактор #904 (демо)" class="tap-btn h-8 px-3 rounded-lg bg-[#1d4ed8] hover:bg-[#1e40af] text-white text-[11px] font-bold cursor-pointer">Изменить</button>' +
      S.renderActionsMenu(store, { dark: false }) +
      '      </div>' +
      '    </div>' +
      '    <nav class="border-t border-slate-100" aria-label="Верхнее меню разделов">' +
      '      <div class="max-w-[1400px] mx-auto px-4 sm:px-6 flex items-center gap-1 overflow-x-auto no-scrollbar">' +
      ribbonTabs.map(function (t) {
        var on = st.activeTab === t.id;
        return '<button type="button" data-action="set-tab" data-tab="' + t.id + '" class="px-3 py-2.5 text-xs font-bold whitespace-nowrap shrink-0 border-b-2 transition cursor-pointer inline-flex items-center gap-1.5 ' +
          (on ? 'border-[#1d4ed8] text-[#1d4ed8]' : 'border-transparent text-slate-600 hover:text-slate-900') + '"><span>' + S.esc(t.label) + '</span>' +
          (t.count != null ? '<span class="font-mono-num text-[10px] px-1.5 py-0.5 rounded-full ' + (on ? 'bg-blue-50 text-[#1d4ed8]' : 'bg-slate-100 text-slate-500') + '">' + t.count + '</span>' : '') +
          '</button>';
      }).join('') +
      '      </div>' +
      '    </nav>' +
      '  </header>' +

      '  <main class="max-w-[1400px] mx-auto p-4 sm:p-6">' +
      (secondary !== null ? '<div class="surface-card p-5 sm:p-6">' + secondary + '</div>' : summaryHtml) +
      '  </main>' +
      '</div>'
    );
  };
})();
