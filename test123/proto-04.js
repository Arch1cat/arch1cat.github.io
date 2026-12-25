(function () {
  'use strict';

  var S = window.CRM_SHARED;
  var L = window.CRM_LEAD_UI;
  window.CRM_PROTOS = window.CRM_PROTOS || {};

  // 04 · Floating Dock (ZERO Sidebars · Asymmetric 7/5 Double-Bezel Bento + Fixed Glass Bottom Dock)
  window.CRM_PROTOS.p4 = function renderProto04(store) {
    var st = store.getState();
    var opts = { dark: false, accent: 'indigo', radius: 'rounded-2xl' };

    if (st.entity === 'lead' && L) {
      var ld = store.getLeadData();
      var lSec = L.renderLeadSecondaryTab(store, opts);
      var lDockItems = [
        { id: 'lead_summary', label: 'Сводка', icon: 'layout-dashboard' },
        { id: 'lead_brief', label: 'Бриф', icon: 'clipboard-list' },
        { id: 'lead_matches', label: 'Подборка', icon: 'building-2' },
        { id: 'lead_location', label: 'Локация', icon: 'map-pin' },
        { id: 'lead_client', label: 'Клиент', icon: 'phone-call' },
        { id: 'lead_relations', label: 'Сделки', icon: 'handshake' },
        { id: 'lead_feed', label: 'Лента', icon: 'activity' }
      ];

      var lSummary =
        '<div class="space-y-4">' +
        L.renderLeadArchivedBanner(store) +
        '  <div class="bezel-shell"><div class="bezel-core p-4">' + L.renderLeadFunnelBar(store, opts) + '</div></div>' +
        '  <section class="grid grid-cols-1 xl:grid-cols-12 gap-4">' +
        '    <div class="xl:col-span-7 bezel-shell"><div class="bezel-core p-5 h-full">' + L.renderLeadBriefSummary(store, opts) + '</div></div>' +
        '    <div class="xl:col-span-5 bezel-shell"><div class="bezel-core p-5 h-full flex flex-col justify-between gap-4">' + L.renderLeadClientBlock(store, opts) + '<div class="pt-3 border-t border-slate-100">' + L.renderLeadCallBlock(store, { compact: true }) + '</div></div></div>' +
        '  </section>' +
        '  <section class="bezel-shell"><div class="bezel-core p-5">' + L.renderLeadShortlistPreview(store, opts, 3) + '</div></section>' +
        '</div>';

      var lMorePopover = st.dockMoreOpen
        ? '<div data-testid="dock-more-popover" class="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 w-64 bg-white rounded-2xl border border-slate-200 shadow-2xl p-2 space-y-1">' +
          '  <div class="px-2.5 py-1 text-[11px] font-bold text-slate-400">Ещё разделы</div>' +
          '  <button type="button" data-action="set-lead-tab" data-tab="lead_presentation" class="w-full px-3 py-2 rounded-xl hover:bg-indigo-50 text-left text-xs font-bold text-slate-800 flex items-center gap-2.5 cursor-pointer"><i data-lucide="presentation" class="w-4 h-4 text-[#4338ca]"></i><span>Подборка клиенту</span></button>' +
          '  <button type="button" data-action="set-lead-tab" data-tab="lead_access" class="w-full px-3 py-2 rounded-xl hover:bg-indigo-50 text-left text-xs font-bold text-slate-800 flex items-center gap-2.5 cursor-pointer"><i data-lucide="shield" class="w-4 h-4 text-[#4338ca]"></i><span>Доступ и история</span></button>' +
          '  <div class="my-1 border-t border-slate-100"></div>' +
          '  <button type="button" data-action="open-property-from-lead" class="w-full px-3 py-2 rounded-xl hover:bg-slate-100 text-left text-xs font-bold text-slate-700 flex items-center gap-2.5 cursor-pointer"><i data-lucide="building-2" class="w-4 h-4"></i><span>Открыть объект #904 →</span></button>' +
          '  <button type="button" data-action="toggle-cmd-palette" class="w-full px-3 py-2 rounded-xl hover:bg-slate-100 text-left text-xs font-bold text-slate-700 flex items-center justify-between cursor-pointer"><span class="flex items-center gap-2.5"><i data-lucide="command" class="w-4 h-4"></i><span>Команды</span></span><kbd class="font-mono-num text-[10px] text-slate-400">⌘K</kbd></button>' +
          '</div>'
        : '';

      return (
        '<div class="font-jakarta theme-indigo bg-[#eef2f8] text-slate-900 min-h-[calc(100vh-48px)] dock-bottom-pad p-4 sm:p-6">' +
        '  <div class="max-w-[1320px] mx-auto space-y-4">' +
        '    <header class="bezel-shell"><div class="bezel-core px-4 sm:px-5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">' +
        '      <div class="min-w-0 flex-1"><div class="flex items-center gap-2"><span class="font-mono-num text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-indigo-50 text-[#4338ca] border border-indigo-200 whitespace-nowrap shrink-0">' + S.esc(ld.number) + '</span><h1 class="text-sm sm:text-lg font-extrabold text-slate-900 truncate">' + S.esc(ld.title) + '</h1></div><p class="text-xs text-slate-500 mt-0.5 truncate">' + S.esc(ld.clients[0].name) + ' · Навигация в парящем Dock внизу</p></div>' +
        '      <div class="flex flex-wrap items-center gap-2 shrink-0">' + L.renderLeadStageDropdown(store, { align: 'right', compact: true }) + '<button type="button" data-action="set-lead-tab" data-tab="lead_matches" class="tap-btn h-8 px-3 rounded-xl bg-[#4338ca] hover:bg-[#3730a3] text-white text-xs font-bold cursor-pointer">Подбор</button>' + L.renderLeadActionsMenu(store, opts) + '</div>' +
        '    </div></header>' +
        (lSec !== null ? '<div class="space-y-4">' + L.renderLeadArchivedBanner(store) + '<div class="bezel-shell"><div class="bezel-core p-5 sm:p-6">' + lSec + '</div></div></div>' : lSummary) +
        '  </div>' +
        lMorePopover +
        '  <nav class="fixed bottom-3.5 left-1/2 -translate-x-1/2 z-40 max-w-[96vw] floating-dock rounded-2xl p-1 sm:p-1.5 flex items-center gap-0.5 sm:gap-1" aria-label="Нижний Dock заявки">' +
        lDockItems.map(function (it) {
          var on = st.leadTab === it.id;
          return '<button type="button" data-action="set-lead-tab" data-tab="' + it.id + '" title="' + it.label + '" class="h-9 sm:h-10 px-2 sm:px-3 rounded-xl flex items-center gap-1.5 text-xs font-bold whitespace-nowrap shrink-0 transition cursor-pointer ' +
            (on ? 'bg-[#4338ca] text-white shadow-md' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950') + '"><i data-lucide="' + it.icon + '" class="w-4 h-4 shrink-0"></i><span class="hidden sm:inline">' + it.label + '</span></button>';
        }).join('') +
        '    <span class="w-px h-5 sm:h-6 bg-slate-200 mx-0.5 shrink-0" aria-hidden="true"></span>' +
        '    <button type="button" data-action="toggle-dock-more" data-testid="dock-more-btn" title="Ещё" class="h-9 sm:h-10 px-2 sm:px-3 rounded-xl flex items-center gap-1.5 text-xs font-bold whitespace-nowrap shrink-0 transition cursor-pointer ' +
          (st.dockMoreOpen || st.leadTab === 'lead_presentation' || st.leadTab === 'lead_access' ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-100') + '"><i data-lucide="more-horizontal" class="w-4 h-4"></i><span class="hidden sm:inline">Ещё</span></button>' +
        '  </nav>' +
        '</div>'
      );
    }

    // ── OBJECT MODE (#904) — Flipped 7/5 Bento (Price/Call left, Gallery right) ──
    var data = store.getData();
    var deal = store.getDeal();
    var loc = data.location;
    var photos = data.photos;
    var activePhoto = photos[st.activePhotoIdx] || photos[0];
    var secondary = S.renderSecondaryTab(store, opts);

    var dockItems = [
      { id: 'detail', label: 'Сводка', icon: 'layout-dashboard' },
      { id: 'info', label: 'Объект', icon: 'file-sliders' },
      { id: 'media', label: 'Медиа', icon: 'images' },
      { id: 'location', label: 'Локация', icon: 'map-pin' },
      { id: 'contacts', label: 'Контакты', icon: 'phone-call' },
      { id: 'relations', label: 'Связи', icon: 'link-2' },
      { id: 'feed', label: 'Лента', icon: 'activity' },
      { id: 'presentation', label: 'PDF', icon: 'presentation' }
    ];

    var summaryHtml =
      '<div class="space-y-4">' +
      '  <section class="grid grid-cols-1 xl:grid-cols-12 gap-4">' +
      '    <div class="xl:col-span-7 order-2 xl:order-1 bezel-shell">' +
      '      <div class="bezel-core p-5 h-full flex flex-col justify-between gap-3.5">' +
      '        <div class="space-y-3">' +
      '          <div class="flex flex-wrap items-center justify-between gap-2"><span class="text-xs font-bold text-[#4338ca]">Стоимость и статус</span><span class="px-2.5 py-0.5 rounded-full bg-indigo-50 text-[#4338ca] text-[11px] font-bold">Показ: Завтра, 14:00</span></div>' +
      '          <div class="flex items-baseline gap-2.5 flex-wrap"><span class="font-outfit text-3xl font-extrabold text-slate-900">' + S.esc(deal.priceMain) + '</span><span class="text-xs text-slate-500">' + S.esc(deal.priceSuffix) + '</span><span class="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-mono-num font-bold">▼ ' + S.esc(deal.priceChange.pct) + '</span></div>' +
      '          <div class="grid grid-cols-4 divide-x divide-slate-200/80 py-2.5 border-y border-slate-100 text-center"><div><div class="font-outfit text-lg font-bold">2</div><div class="text-[10.5px] text-slate-500">комн</div></div><div><div class="font-outfit text-lg font-bold">64</div><div class="text-[10.5px] text-slate-500">м²</div></div><div><div class="font-outfit text-lg font-bold">9/18</div><div class="text-[10.5px] text-slate-500">эт</div></div><div><div class="font-outfit text-lg font-bold">2.85</div><div class="text-[10.5px] text-slate-500">м</div></div></div>' +
      '        </div>' +
      S.renderCallCheckBlock(store, Object.assign({}, opts, { compact: true })) +
      '      </div>' +
      '    </div>' +

      '    <div class="xl:col-span-5 order-1 xl:order-2 bezel-shell">' +
      '      <div class="bezel-core overflow-hidden flex flex-col">' +
      '        <div class="relative h-[195px] sm:h-[210px] bg-slate-200">' +
      '          <img src="' + S.esc(activePhoto.url) + '" alt="" data-action="open-lightbox" data-idx="' + st.activePhotoIdx + '" class="w-full h-full object-cover cursor-zoom-in" />' +
      '          <div class="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-white/95 text-slate-900 text-[11px] font-bold shadow">' + S.esc(deal.badge) + '</div>' +
      '          <div class="absolute bottom-2.5 right-2.5 flex gap-1"><button type="button" data-action="photo-prev" class="w-7 h-7 rounded-full bg-white/95 text-slate-900 shadow flex items-center justify-center cursor-pointer"><i data-lucide="chevron-left" class="w-3.5 h-3.5"></i></button><button type="button" data-action="photo-next" class="w-7 h-7 rounded-full bg-white/95 text-slate-900 shadow flex items-center justify-center cursor-pointer"><i data-lucide="chevron-right" class="w-3.5 h-3.5"></i></button></div>' +
      '        </div>' +
      '        <div class="p-2 flex gap-1.5 overflow-x-auto no-scrollbar border-t border-slate-100">' +
      photos.map(function (p, i) { return '<button type="button" data-action="set-photo" data-idx="' + i + '" class="shrink-0 w-12 h-8 rounded-lg overflow-hidden border-2 cursor-pointer ' + (i === st.activePhotoIdx ? 'border-[#4338ca]' : 'border-transparent opacity-60 hover:opacity-100') + '"><img src="' + S.esc(p.url) + '" alt="" class="w-full h-full object-cover" /></button>'; }).join('') +
      '        </div>' +
      '        <div class="px-3 py-2.5 border-t border-slate-100">' + S.renderMarketBar(store, opts) + '</div>' +
      '      </div>' +
      '    </div>' +
      '  </section>' +

      '  <section class="grid grid-cols-1 xl:grid-cols-12 gap-4">' +
      '    <div class="xl:col-span-6 bezel-shell"><div class="bezel-core p-4 grid grid-cols-1 sm:grid-cols-2 gap-4">' + S.renderOwnerBlock(store, opts) + '<div class="sm:border-l sm:border-slate-100 sm:pl-4 pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100">' + S.renderAgentBlock(store, opts) + '</div></div></div>' +
      '    <div class="xl:col-span-6 bezel-shell"><div class="bezel-core p-4 space-y-2.5">' +
      '      <div class="flex flex-wrap items-center justify-between gap-2"><span class="text-xs font-extrabold text-slate-800">Локация · м. ' + S.esc(loc.metro) + '</span><div class="flex gap-2 text-[11px] font-bold text-[#4338ca]"><button type="button" data-action="set-tab" data-tab="info" class="hover:underline cursor-pointer">Параметры</button><span>·</span><button type="button" data-action="set-tab" data-tab="location" class="hover:underline cursor-pointer">Карта →</button></div></div>' +
      S.renderInteractiveMap(store, Object.assign({}, opts, { heightClass: 'h-40' })) +
      '    </div></div>' +
      '  </section>' +
      '</div>';

    var morePopover = st.dockMoreOpen
      ? '<div data-testid="dock-more-popover" class="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 w-64 bg-white rounded-2xl border border-slate-200 shadow-2xl p-2 space-y-1">' +
        '  <div class="px-2.5 py-1 text-[11px] font-bold text-slate-400">Ещё разделы</div>' +
        '  <button type="button" data-action="set-tab" data-tab="ads" class="w-full px-3 py-2 rounded-xl hover:bg-indigo-50 text-left text-xs font-bold text-slate-800 flex items-center gap-2.5 cursor-pointer"><i data-lucide="bar-chart-3" class="w-4 h-4 text-[#4338ca]"></i><span>Реклама и аналитика</span></button>' +
        '  <button type="button" data-action="set-tab" data-tab="access" class="w-full px-3 py-2 rounded-xl hover:bg-indigo-50 text-left text-xs font-bold text-slate-800 flex items-center gap-2.5 cursor-pointer"><i data-lucide="shield" class="w-4 h-4 text-[#4338ca]"></i><span>Доступ и история</span></button>' +
        '  <div class="my-1 border-t border-slate-100"></div>' +
        '  <button type="button" data-action="open-lead-from-property" class="w-full px-3 py-2 rounded-xl hover:bg-slate-100 text-left text-xs font-bold text-slate-700 flex items-center gap-2.5 cursor-pointer"><i data-lucide="user-search" class="w-4 h-4"></i><span>Открыть заявку #312 →</span></button>' +
        '  <button type="button" data-action="toggle-cmd-palette" class="w-full px-3 py-2 rounded-xl hover:bg-slate-100 text-left text-xs font-bold text-slate-700 flex items-center justify-between cursor-pointer"><span class="flex items-center gap-2.5"><i data-lucide="command" class="w-4 h-4"></i><span>Команды</span></span><kbd class="font-mono-num text-[10px] text-slate-400">⌘K</kbd></button>' +
        '</div>'
      : '';

    return (
      '<div class="font-jakarta theme-indigo bg-[#eef2f8] text-slate-900 min-h-[calc(100vh-48px)] dock-bottom-pad p-4 sm:p-6">' +
      '  <div class="max-w-[1320px] mx-auto space-y-4">' +
      '    <header class="bezel-shell"><div class="bezel-core px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-3">' +
      '      <div class="min-w-0 flex-1"><div class="flex items-center gap-2"><span class="font-mono-num text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-indigo-50 text-[#4338ca] border border-indigo-200">' + S.esc(data.objectNumber) + '</span><h1 class="text-sm sm:text-lg font-extrabold text-slate-900 truncate">' + S.esc(deal.title) + '</h1></div><p class="text-xs text-slate-500 mt-0.5 truncate">' + S.esc(loc.compactAddress) + ' · Навигация в парящем Dock внизу</p></div>' +
      '      <div class="flex flex-wrap items-center gap-2">' + S.renderStageDropdown(store, { dark: false, align: 'right', compact: true }) + '<button type="button" data-action="copy-link" class="h-8 px-2.5 sm:px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-800 cursor-pointer">Ссылка</button><button type="button" data-action="demo-toast" data-msg="Редактор #904 (демо)" class="tap-btn h-8 px-3 rounded-xl bg-[#4338ca] hover:bg-[#3730a3] text-white text-xs font-bold cursor-pointer"><span class="hidden sm:inline">Редактировать</span><span class="sm:hidden">Правка</span></button></div>' +
      '    </div></header>' +
      (secondary !== null ? '<div class="bezel-shell"><div class="bezel-core p-5 sm:p-6">' + secondary + '</div></div>' : summaryHtml) +
      '  </div>' +

      morePopover +
      '  <nav class="fixed bottom-3.5 left-1/2 -translate-x-1/2 z-40 max-w-[96vw] floating-dock rounded-2xl p-1 sm:p-1.5 flex items-center gap-0.5 sm:gap-1" aria-label="Нижний Dock">' +
      dockItems.map(function (it) {
        var on = st.activeTab === it.id;
        return '<button type="button" data-action="set-tab" data-tab="' + it.id + '" title="' + it.label + '" class="h-9 sm:h-10 px-2 sm:px-3 rounded-xl flex items-center gap-1.5 text-xs font-bold whitespace-nowrap shrink-0 transition cursor-pointer ' +
          (on ? 'bg-[#4338ca] text-white shadow-md' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950') + '"><i data-lucide="' + it.icon + '" class="w-4 h-4 shrink-0"></i><span class="hidden sm:inline">' + it.label + '</span></button>';
      }).join('') +
      '    <span class="w-px h-5 sm:h-6 bg-slate-200 mx-0.5 shrink-0" aria-hidden="true"></span>' +
      '    <button type="button" data-action="toggle-dock-more" data-testid="dock-more-btn" title="Ещё" class="h-9 sm:h-10 px-2 sm:px-3 rounded-xl flex items-center gap-1.5 text-xs font-bold whitespace-nowrap shrink-0 transition cursor-pointer ' +
        (st.dockMoreOpen || st.activeTab === 'ads' || st.activeTab === 'access' ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-100') + '"><i data-lucide="more-horizontal" class="w-4 h-4"></i><span class="hidden sm:inline">Ещё</span></button>' +
      '  </nav>' +
      '</div>'
    );
  };
})();
