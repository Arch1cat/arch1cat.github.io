(function () {
  'use strict';

  var S = window.CRM_SHARED;
  var L = window.CRM_LEAD_UI;
  window.CRM_PROTOS = window.CRM_PROTOS || {};

  // 10 · Bank Super-App (Fintech/Revolut Layout · Balanced Circular Buttons · Segmented Pill Nav · Mobile Tab-Bar)
  window.CRM_PROTOS.p10 = function renderProto10(store) {
    var st = store.getState();
    var opts = { dark: false, accent: 'emerald', radius: 'rounded-2xl' };

    if (st.entity === 'lead' && L) {
      var ld = store.getLeadData();
      var primary = ld.clients[0];
      var lCounts = L.getLeadNavCounts(store);
      var lSec = L.renderLeadSecondaryTab(store, opts);

      var lNavPills = [
        { id: 'lead_summary', icon: 'layout-dashboard', label: 'Сводка' },
        { id: 'lead_matches', icon: 'building-2', label: 'Подборка (' + lCounts.matches + ')' },
        { id: 'lead_brief', icon: 'clipboard-list', label: 'Бриф' },
        { id: 'lead_location', icon: 'map-pin', label: 'Локация' },
        { id: 'lead_client', icon: 'phone-call', label: 'Клиент' },
        { id: 'lead_relations', icon: 'handshake', label: 'Сделки' },
        { id: 'lead_feed', icon: 'activity', label: 'Лента (' + lCounts.feed + ')' },
        { id: 'lead_presentation', icon: 'presentation', label: 'Клиенту' },
        { id: 'lead_access', icon: 'shield', label: 'Доступ' }
      ];

      var lSummary =
        '<div class="space-y-4">' +
        '  <div class="p-4 rounded-[22px] bg-gradient-to-br from-emerald-600 to-teal-700 text-white flex flex-wrap items-center justify-between gap-3 shadow-sm">' +
        '    <div><div class="text-[11px] font-bold text-emerald-100">Ближайший показ · Сделка #D-418</div><div class="text-base font-extrabold mt-0.5">Завтра, 14:00 · Объект #904 (96% match)</div></div>' +
        '    <button type="button" data-action="open-property-from-lead" class="px-4 py-2 rounded-full bg-white text-emerald-800 text-xs font-extrabold cursor-pointer">Открыть #904</button>' +
        '  </div>' +
        '  <div class="surface-card rounded-[24px] p-5">' + L.renderLeadBriefSummary(store, opts) + '</div>' +
        '  <div class="surface-card rounded-[24px] p-4 sm:p-5">' + L.renderLeadShortlistPreview(store, opts, 3) + '</div>' +
        '</div>';

      var lMoreDrawer = st.mobileDrawerOpen
        ? '<div class="lg:hidden fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm flex items-end" data-action="close-mobile-drawer-backdrop">' +
          '  <div data-testid="mobile-more-drawer" class="sheet-up w-full bg-white rounded-t-[26px] p-4 pb-6 space-y-3 shadow-2xl border-t border-slate-200">' +
          '    <div class="flex items-center justify-between"><span class="text-sm font-extrabold text-slate-900">Все разделы заявки</span><button type="button" data-action="close-mobile-drawer" class="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center cursor-pointer"><i data-lucide="x" class="w-4 h-4"></i></button></div>' +
          '    <div class="grid grid-cols-2 gap-2">' +
          [
            { id: 'lead_location', icon: 'map-pin', l: 'Локация поиска' },
            { id: 'lead_client', icon: 'phone-call', l: 'Клиент и прозвон' },
            { id: 'lead_relations', icon: 'handshake', l: 'Сделки и задачи' },
            { id: 'lead_presentation', icon: 'presentation', l: 'Подборка клиенту' },
            { id: 'lead_access', icon: 'shield', l: 'Доступ и история' }
          ].map(function (it) {
            var on = st.leadTab === it.id;
            return '<button type="button" data-action="set-lead-tab" data-tab="' + it.id + '" class="p-3 rounded-2xl border text-left flex items-center gap-2.5 cursor-pointer ' + (on ? 'bg-emerald-50 border-emerald-300 text-emerald-800' : 'bg-slate-50 border-slate-200 text-slate-800') + '"><i data-lucide="' + it.icon + '" class="w-4 h-4 shrink-0"></i><span class="text-xs font-bold truncate">' + S.esc(it.l) + '</span></button>';
          }).join('') +
          '    </div>' +
          '  </div>' +
          '</div>'
        : '';

      var lBottomTabs = [
        { id: 'lead_summary', label: 'Сводка', icon: 'layout-dashboard' },
        { id: 'lead_matches', label: 'Подбор', icon: 'building-2' },
        { id: 'lead_brief', label: 'Бриф', icon: 'clipboard-list' },
        { id: 'lead_feed', label: 'Лента', icon: 'activity' }
      ];

      return (
        '<div class="font-jakarta theme-emerald bg-[#f2f4f7] text-slate-900 min-h-[calc(100vh-48px)] p-3 sm:p-5 field-dock-pad">' +
        '  <div class="max-w-[1160px] mx-auto space-y-4">' +
        L.renderLeadArchivedBanner(store) +
        '    <section class="bg-white rounded-[26px] border border-slate-200/80 p-5 sm:p-6 shadow-sm space-y-4">' +
        '      <div class="flex flex-wrap items-start justify-between gap-3">' +
        '        <div class="flex items-center gap-3 min-w-0">' +
        '          <div class="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 text-[#059669] text-sm font-extrabold flex items-center justify-center shrink-0">' + S.esc(primary.initials) + '</div>' +
        '          <div class="min-w-0"><div class="flex items-center gap-2"><span class="font-mono-num text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 whitespace-nowrap shrink-0">' + S.esc(ld.number) + '</span><span class="text-xs font-bold text-slate-500 truncate">' + S.esc(primary.name) + ' · ' + S.esc(ld.timeframe) + '</span></div><h1 class="text-sm sm:text-base font-extrabold text-slate-900 mt-0.5 truncate">' + S.esc(ld.title) + '</h1></div>' +
        '        </div>' +
        '        <div class="flex items-center gap-1.5 shrink-0">' + L.renderLeadStageDropdown(store, { align: 'right', compact: true }) + L.renderLeadActionsMenu(store, opts) + '</div>' +
        '      </div>' +
        '      <div class="flex flex-wrap items-baseline gap-3"><span class="font-outfit text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">' + S.esc(ld.budgetLabel) + '</span><span class="text-xs font-mono-num text-slate-500">' + S.esc(ld.budgetUsd) + '</span></div>' +
        '      <div class="grid grid-cols-5 gap-2 max-w-md pt-1">' +
        '        <button type="button" data-action="demo-toast" data-msg="Звонок клиенту ' + S.esc(primary.phone) + '" class="flex flex-col items-center gap-1.5 group cursor-pointer"><span class="w-11 h-11 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition"><i data-lucide="phone" class="w-4 h-4"></i></span><span class="text-[11px] font-bold text-slate-700">Звонок</span></button>' +
        '        <button type="button" data-action="lead-call-reached" class="flex flex-col items-center gap-1.5 group cursor-pointer"><span class="w-11 h-11 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center group-hover:scale-105 transition"><i data-lucide="phone-call" class="w-4 h-4"></i></span><span class="text-[11px] font-bold text-slate-700">Дозвон</span></button>' +
        '        <button type="button" data-action="lead-call-missed" class="flex flex-col items-center gap-1.5 group cursor-pointer"><span class="w-11 h-11 rounded-full bg-amber-50 border border-amber-200 text-amber-700 flex items-center justify-center group-hover:scale-105 transition"><i data-lucide="phone-missed" class="w-4 h-4"></i></span><span class="text-[11px] font-bold text-slate-700">Недозв.</span></button>' +
        '        <button type="button" data-action="set-lead-tab" data-tab="lead_matches" class="flex flex-col items-center gap-1.5 group cursor-pointer"><span class="w-11 h-11 rounded-full bg-slate-100 text-slate-800 flex items-center justify-center group-hover:scale-105 transition"><i data-lucide="sparkles" class="w-4 h-4"></i></span><span class="text-[11px] font-bold text-slate-700">Подбор</span></button>' +
        '        <button type="button" data-action="copy-text" data-text="' + S.esc(ld.presentationUrl) + '" data-msg="Ссылка на подборку скопирована" class="flex flex-col items-center gap-1.5 group cursor-pointer"><span class="w-11 h-11 rounded-full bg-slate-900 text-white flex items-center justify-center group-hover:scale-105 transition"><i data-lucide="link-2" class="w-4 h-4"></i></span><span class="text-[11px] font-bold text-slate-700">Ссылка</span></button>' +
        '      </div>' +
        '      <div class="pt-3 border-t border-slate-100">' + L.renderLeadFunnelBar(store, opts) + '</div>' +
        '    </section>' +

        '    <nav class="hidden lg:flex flex-wrap items-center gap-1 p-1.5 rounded-2xl bg-white border border-slate-200/80 shadow-sm" aria-label="Разделы заявки">' +
        lNavPills.map(function (t) {
          var on = st.leadTab === t.id;
          return '<button type="button" data-action="set-lead-tab" data-tab="' + t.id + '" class="flex-1 h-9 px-2.5 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition cursor-pointer ' +
            (on ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900') + '"><i data-lucide="' + t.icon + '" class="w-3.5 h-3.5 shrink-0"></i><span>' + S.esc(t.label) + '</span></button>';
        }).join('') +
        '    </nav>' +

        (lSec !== null ? '<div class="surface-card rounded-[24px] p-5 sm:p-6">' + lSec + '</div>' : lSummary) +
        '  </div>' +

        '  <nav class="lg:hidden fixed bottom-3 inset-x-3 z-40 rounded-2xl bg-white/95 backdrop-blur-lg text-slate-700 p-1.5 shadow-xl border border-slate-200 flex items-center justify-around" aria-label="Мобильное меню заявки">' +
        lBottomTabs.map(function (it) {
          var on = st.leadTab === it.id;
          return '<button type="button" data-action="set-lead-tab" data-tab="' + it.id + '" class="flex-1 py-1.5 px-1 rounded-xl flex flex-col items-center gap-0.5 text-[10px] font-bold cursor-pointer ' + (on ? 'bg-emerald-600 text-white' : 'text-slate-600') + '"><i data-lucide="' + it.icon + '" class="w-4 h-4"></i><span>' + it.label + '</span></button>';
        }).join('') +
        '    <button type="button" data-action="toggle-mobile-drawer" data-testid="mobile-more-btn" class="flex-1 py-1.5 px-1 rounded-xl flex flex-col items-center gap-0.5 text-[10px] font-bold cursor-pointer ' + (st.mobileDrawerOpen ? 'bg-slate-900 text-white' : 'text-slate-600') + '"><i data-lucide="menu" class="w-4 h-4"></i><span>Ещё</span></button>' +
        '  </nav>' +
        lMoreDrawer +
        '</div>'
      );
    }

    // ── OBJECT MODE (#904) — Balanced circular buttons + sleek segmented pill bar ──
    var data = store.getData();
    var deal = store.getDeal();
    var loc = data.location;
    var photos = data.photos;
    var activePhoto = photos[st.activePhotoIdx] || photos[0];
    var owner = data.owners[0];
    var counts = S.getNavCounts(store);
    var secondary = S.renderSecondaryTab(store, opts);

    var gridTabs = [
      { id: 'detail', icon: 'layout-dashboard', label: 'Сводка' },
      { id: 'info', icon: 'file-sliders', label: 'Объект' },
      { id: 'media', icon: 'images', label: 'Медиа (' + counts.media + ')' },
      { id: 'location', icon: 'map-pin', label: 'Локация' },
      { id: 'contacts', icon: 'phone-call', label: 'Контакты' },
      { id: 'relations', icon: 'link-2', label: 'Связи (' + counts.relations + ')' },
      { id: 'feed', icon: 'activity', label: 'Лента (' + counts.feed + ')' },
      { id: 'presentation', icon: 'presentation', label: 'PDF' },
      { id: 'ads', icon: 'bar-chart-3', label: 'Реклама' },
      { id: 'access', icon: 'shield', label: 'Доступ' }
    ];

    var summaryHtml =
      '<div class="space-y-4">' +
      '  <div class="p-4 rounded-[22px] bg-gradient-to-br from-emerald-600 to-teal-700 text-white flex flex-wrap items-center justify-between gap-3 shadow-sm">' +
      '    <div><div class="text-[11px] font-bold text-emerald-100">Ближайший показ · Сделка #D-418</div><div class="text-base font-extrabold mt-0.5">Завтра, 14:00 · Ирина Мельник (96% match)</div></div>' +
      '    <button type="button" data-action="open-lead-from-property" class="px-4 py-2 rounded-full bg-white text-emerald-800 text-xs font-extrabold cursor-pointer">Заявка #312</button>' +
      '  </div>' +
      '  <div class="grid grid-cols-1 md:grid-cols-2 gap-4"><div class="surface-card p-4">' + S.renderOwnerBlock(store, opts) + '</div><div class="surface-card p-4">' + S.renderAgentBlock(store, opts) + '</div></div>' +
      '  <div class="surface-card p-4 space-y-2.5">' +
      '    <div class="flex items-center justify-between text-xs"><span class="font-extrabold text-slate-800">Локация · м. ' + S.esc(loc.metro) + ' (' + S.esc(loc.metroWalk) + ')</span><button type="button" data-action="set-tab" data-tab="location" class="text-[11px] font-bold text-[#059669] cursor-pointer">Открыть карту →</button></div>' +
      S.renderInteractiveMap(store, Object.assign({}, opts, { heightClass: 'h-48' })) +
      '  </div>' +
      '</div>';

    var moreDrawer = st.mobileDrawerOpen
      ? '<div class="lg:hidden fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm flex items-end" data-action="close-mobile-drawer-backdrop">' +
        '  <div data-testid="mobile-more-drawer" class="sheet-up w-full bg-white rounded-t-[26px] p-4 pb-6 space-y-3 shadow-2xl border-t border-slate-200">' +
        '    <div class="flex items-center justify-between"><span class="text-sm font-extrabold text-slate-900">Все разделы объекта</span><button type="button" data-action="close-mobile-drawer" class="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center cursor-pointer"><i data-lucide="x" class="w-4 h-4"></i></button></div>' +
        '    <div class="grid grid-cols-2 gap-2">' +
        [
          { id: 'media', icon: 'images', l: 'Медиа и файлы' },
          { id: 'location', icon: 'map-pin', l: 'Локация' },
          { id: 'contacts', icon: 'phone-call', l: 'Контакты и прозвон' },
          { id: 'presentation', icon: 'presentation', l: 'PDF-презентация' },
          { id: 'ads', icon: 'bar-chart-3', l: 'Реклама и аналитика' },
          { id: 'access', icon: 'shield', l: 'Доступ и история' }
        ].map(function (it) {
          var on = st.activeTab === it.id;
          return '<button type="button" data-action="set-tab" data-tab="' + it.id + '" class="p-3 rounded-2xl border text-left flex items-center gap-2.5 cursor-pointer ' + (on ? 'bg-emerald-50 border-emerald-300 text-emerald-800' : 'bg-slate-50 border-slate-200 text-slate-800') + '"><i data-lucide="' + it.icon + '" class="w-4 h-4 shrink-0"></i><span class="text-xs font-bold truncate">' + S.esc(it.l) + '</span></button>';
        }).join('') +
        '    </div>' +
        '  </div>' +
        '</div>'
      : '';

    var bottomTabs = [
      { id: 'detail', label: 'Сводка', icon: 'layout-dashboard' },
      { id: 'info', label: 'Объект', icon: 'file-sliders' },
      { id: 'relations', label: 'Связи', icon: 'link-2' },
      { id: 'feed', label: 'Лента', icon: 'activity' }
    ];

    return (
      '<div class="font-jakarta theme-emerald bg-[#f2f4f7] text-slate-900 min-h-[calc(100vh-48px)] p-3 sm:p-5 field-dock-pad">' +
      '  <div class="max-w-[1160px] mx-auto space-y-4">' +
      '    <section class="bg-white rounded-[26px] border border-slate-200/80 p-4 sm:p-5 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-5 items-center">' +
      '      <div class="md:col-span-5 space-y-2">' +
      '        <div class="relative h-[195px] sm:h-[215px] rounded-[20px] overflow-hidden bg-slate-900">' +
      '          <img src="' + S.esc(activePhoto.url) + '" alt="" data-action="open-lightbox" data-idx="' + st.activePhotoIdx + '" class="w-full h-full object-cover cursor-zoom-in" />' +
      '          <div class="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-slate-950/30 pointer-events-none"></div>' +
      '          <div class="absolute top-3 inset-x-3 flex gap-1">' + photos.map(function (_, i) { return '<button type="button" data-action="set-photo" data-idx="' + i + '" class="h-1 flex-1 rounded-full cursor-pointer ' + (i <= st.activePhotoIdx ? 'bg-white' : 'bg-white/40') + '"></button>'; }).join('') + '</div>' +
      '          <div class="absolute inset-y-12 left-0 w-1/3 cursor-pointer" data-action="photo-prev"></div>' +
      '          <div class="absolute inset-y-12 right-0 w-1/3 cursor-pointer" data-action="photo-next"></div>' +
      '          <div class="absolute bottom-3 inset-x-3 text-white text-xs font-semibold truncate">' + S.esc(activePhoto.caption) + '</div>' +
      '        </div>' +
      '        <div class="flex gap-1.5 overflow-x-auto no-scrollbar">' + photos.map(function (p, i) { return '<button type="button" data-action="set-photo" data-idx="' + i + '" class="shrink-0 w-12 h-8 rounded-lg overflow-hidden border-2 cursor-pointer ' + (i === st.activePhotoIdx ? 'border-emerald-600' : 'border-transparent opacity-60 hover:opacity-100') + '"><img src="' + S.esc(p.url) + '" alt="" class="w-full h-full object-cover" /></button>'; }).join('') + '</div>' +
      '      </div>' +

      '      <div class="md:col-span-7 space-y-4">' +
      '        <div class="flex flex-wrap items-center justify-between gap-2"><span class="font-mono-num text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">' + S.esc(data.objectNumber) + ' · 2к · 64 м² · 9/18 эт</span>' + S.renderStageDropdown(store, { dark: false, align: 'right', compact: true }) + '</div>' +
      '        <div><h1 class="text-sm sm:text-base font-bold text-slate-600">' + S.esc(deal.title) + '</h1><div class="flex items-baseline gap-2.5 mt-1 flex-wrap"><span class="font-outfit text-4xl font-extrabold text-slate-900 tracking-tight">' + S.esc(deal.priceMain) + '</span><span class="text-xs text-slate-500">' + S.esc(deal.priceSuffix) + '</span><span class="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-mono-num font-bold">▼ ' + S.esc(deal.priceChange.pct) + '</span></div></div>' +
      S.renderMarketBar(store, opts) +
      '        <div class="grid grid-cols-5 gap-2 max-w-md pt-2 border-t border-slate-100">' +
      '          <button type="button" data-action="demo-toast" data-msg="Звонок владельцу ' + S.esc(owner.phone) + '" class="flex flex-col items-center gap-1.5 group cursor-pointer"><span class="w-11 h-11 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition"><i data-lucide="phone" class="w-4 h-4"></i></span><span class="text-[11px] font-bold text-slate-700">Звонок</span></button>' +
      '          <button type="button" data-action="call-reached" class="flex flex-col items-center gap-1.5 group cursor-pointer"><span class="w-11 h-11 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center group-hover:scale-105 transition"><i data-lucide="phone-call" class="w-4 h-4"></i></span><span class="text-[11px] font-bold text-slate-700">Дозвон</span></button>' +
      '          <button type="button" data-action="call-missed" class="flex flex-col items-center gap-1.5 group cursor-pointer"><span class="w-11 h-11 rounded-full bg-amber-50 border border-amber-200 text-amber-700 flex items-center justify-center group-hover:scale-105 transition"><i data-lucide="phone-missed" class="w-4 h-4"></i></span><span class="text-[11px] font-bold text-slate-700">Недозв.</span></button>' +
      '          <button type="button" data-action="copy-link" class="flex flex-col items-center gap-1.5 group cursor-pointer"><span class="w-11 h-11 rounded-full bg-slate-100 text-slate-800 flex items-center justify-center group-hover:scale-105 transition"><i data-lucide="link-2" class="w-4 h-4"></i></span><span class="text-[11px] font-bold text-slate-700">Ссылка</span></button>' +
      '          <button type="button" data-action="set-tab" data-tab="presentation" class="flex flex-col items-center gap-1.5 group cursor-pointer"><span class="w-11 h-11 rounded-full bg-slate-900 text-white flex items-center justify-center group-hover:scale-105 transition"><i data-lucide="file-text" class="w-4 h-4"></i></span><span class="text-[11px] font-bold text-slate-700">PDF</span></button>' +
      '        </div>' +
      '      </div>' +
      '    </section>' +

      '    <nav class="hidden lg:flex flex-wrap items-center gap-1 p-1.5 rounded-2xl bg-white border border-slate-200/80 shadow-sm" aria-label="Разделы объекта">' +
      gridTabs.map(function (t) {
        var on = st.activeTab === t.id;
        return '<button type="button" data-action="set-tab" data-tab="' + t.id + '" class="flex-1 h-9 px-2 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1 whitespace-nowrap transition cursor-pointer ' +
          (on ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900') + '"><i data-lucide="' + t.icon + '" class="w-3.5 h-3.5 shrink-0"></i><span>' + S.esc(t.label) + '</span></button>';
      }).join('') +
      '    </nav>' +

      (secondary !== null ? '<div class="surface-card rounded-[24px] p-5 sm:p-6">' + secondary + '</div>' : summaryHtml) +
      '  </div>' +

      '  <nav class="lg:hidden fixed bottom-3 inset-x-3 z-40 rounded-2xl bg-white/95 backdrop-blur-lg text-slate-700 p-1.5 shadow-xl border border-slate-200 flex items-center justify-around" aria-label="Мобильное меню">' +
      bottomTabs.map(function (it) {
        var on = st.activeTab === it.id;
        return '<button type="button" data-action="set-tab" data-tab="' + it.id + '" class="flex-1 py-1.5 px-1 rounded-xl flex flex-col items-center gap-0.5 text-[10px] font-bold cursor-pointer ' + (on ? 'bg-emerald-600 text-white' : 'text-slate-600') + '"><i data-lucide="' + it.icon + '" class="w-4 h-4"></i><span>' + it.label + '</span></button>';
      }).join('') +
      '    <button type="button" data-action="toggle-mobile-drawer" data-testid="mobile-more-btn" class="flex-1 py-1.5 px-1 rounded-xl flex flex-col items-center gap-0.5 text-[10px] font-bold cursor-pointer ' + (st.mobileDrawerOpen ? 'bg-slate-900 text-white' : 'text-slate-600') + '"><i data-lucide="menu" class="w-4 h-4"></i><span>Ещё</span></button>' +
      '  </nav>' +
      moreDrawer +
      '</div>'
    );
  };
})();
