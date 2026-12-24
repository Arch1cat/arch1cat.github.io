(function () {
  'use strict';

  var S = window.CRM_SHARED;
  window.CRM_PROTOS = window.CRM_PROTOS || {};

  // 03 · Top Ribbon (ZERO Sidebars · 2-Row Sticky Top Header + Horizontal Underline Tabs)
  window.CRM_PROTOS.p3 = function renderProto03(store) {
    var st = store.getState();
    var data = store.getData();
    var deal = store.getDeal();
    var loc = data.location;
    var photos = data.photos;
    var cover = photos[st.coverPhotoIdx || 0] || photos[0];
    var owner = data.owners[0];
    var activeDeal = st.deals[0];
    var counts = S.getNavCounts(store);
    var opts = { dark: false, accent: 'cobalt', radius: 'rounded-xl' };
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
      '  <div class="xl:col-span-4 space-y-3">' +
      '    <div class="grid grid-cols-2 gap-2">' +
      '      <div class="col-span-2 relative h-[180px] rounded-2xl overflow-hidden bg-slate-200 cursor-pointer group" data-action="open-lightbox" data-idx="0">' +
      '        <img src="' + S.esc(cover.url) + '" alt="" class="w-full h-full object-cover transition duration-500 group-hover:scale-[1.02]" />' +
      '        <div class="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent pointer-events-none"></div>' +
      '        <div class="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-white/95 text-slate-900 text-[10.5px] font-bold">' + S.esc(deal.badge) + '</div>' +
      '        <div class="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white text-xs font-semibold"><span>' + S.esc(cover.caption) + '</span><span class="px-2 py-0.5 rounded bg-slate-950/75 font-mono-num text-[10.5px]">' + photos.length + ' фото</span></div>' +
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
      '    <div class="surface-card p-4 grid grid-cols-2 gap-2.5 text-center">' +
      '      <div class="p-2.5 rounded-xl bg-slate-50"><div class="text-xl font-extrabold font-mono-num text-slate-900">2</div><div class="text-[11px] text-slate-500">комнат</div></div>' +
      '      <div class="p-2.5 rounded-xl bg-slate-50"><div class="text-xl font-extrabold font-mono-num text-slate-900">64 м²</div><div class="text-[11px] text-slate-500">36 / 14 м²</div></div>' +
      '      <div class="p-2.5 rounded-xl bg-slate-50"><div class="text-xl font-extrabold font-mono-num text-slate-900">9/18</div><div class="text-[11px] text-slate-500">этаж</div></div>' +
      '      <div class="p-2.5 rounded-xl bg-slate-50"><div class="text-xl font-extrabold font-mono-num text-slate-900">2.85 м</div><div class="text-[11px] text-slate-500">дом 2021</div></div>' +
      '    </div>' +
      '    <div class="surface-card p-4 space-y-3">' + S.renderOwnerBlock(store, opts) + '<div class="pt-3 border-t border-slate-100">' + S.renderAgentBlock(store, opts) + '</div></div>' +
      '  </div>' +

      '  <div class="xl:col-span-4 space-y-3">' +
      '    <div class="surface-card p-4 space-y-2.5">' +
      '      <div class="flex items-center justify-between"><span class="text-[11px] font-bold uppercase tracking-wider text-[#1d4ed8]">Сделка #' + S.esc(activeDeal.id) + '</span><button type="button" data-action="set-tab" data-tab="relations" class="text-[11px] font-bold text-[#1d4ed8] cursor-pointer">Все →</button></div>' +
      '      <div class="text-sm font-extrabold text-slate-900">' + S.esc(activeDeal.title) + '</div>' +
      '      <div class="space-y-2 pt-1">' +
      st.leads.slice(0, 2).map(function (l) {
        return '<div class="flex items-center gap-2.5 p-2 rounded-xl bg-slate-50">' + S.renderMatchRing(l.match, opts) + '<div class="min-w-0 flex-1"><div class="text-xs font-extrabold truncate">' + S.esc(l.name) + '</div><div class="text-[10.5px] text-slate-500 truncate">' + S.esc(l.status) + '</div></div></div>';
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
      '<div class="font-manrope theme-blue bg-[#f5f7fa] text-slate-900 min-h-[calc(100vh-48px)]">' +
      '  <header class="bg-white border-b border-slate-200 sticky top-12 z-30 shadow-sm">' +
      '    <div class="max-w-[1400px] mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">' +
      '      <div class="flex items-center gap-3 min-w-0 flex-1">' +
      '        <img src="' + S.esc(cover.url) + '" alt="" class="w-12 h-10 rounded-lg object-cover shrink-0 cursor-zoom-in" data-action="open-lightbox" data-idx="' + (st.coverPhotoIdx || 0) + '" />' +
      '        <div class="min-w-0">' +
      '          <div class="flex items-center gap-2"><span class="font-mono-num text-[11px] font-extrabold px-1.5 py-0.5 rounded bg-blue-50 text-[#1d4ed8] border border-blue-200">' + S.esc(data.objectNumber) + '</span><h1 class="text-sm sm:text-base font-extrabold text-slate-900 truncate">' + S.esc(deal.title) + '</h1></div>' +
      '          <div class="flex flex-wrap items-center gap-2 text-[11.5px] text-slate-500"><strong class="font-mono-num text-slate-900">' + S.esc(deal.priceMain) + '</strong><span>·</span><span>' + S.esc(deal.pricePerM2) + '</span><span>·</span><span class="truncate">' + S.esc(loc.compactAddress) + '</span></div>' +
      '        </div>' +
      '      </div>' +
      '      <div class="flex flex-wrap items-center gap-1.5 shrink-0">' +
      S.renderStageDropdown(store, { dark: false, align: 'right', compact: true }) +
      '        <button type="button" data-action="call-reached" class="tap-btn h-8 px-2.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"><i data-lucide="phone-call" class="w-3.5 h-3.5"></i><span class="hidden sm:inline">Дозвонился</span></button>' +
      '        <button type="button" data-action="call-missed" class="tap-btn h-8 px-2.5 rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-800 text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"><i data-lucide="phone-missed" class="w-3.5 h-3.5"></i><span class="hidden sm:inline">Недозвон</span></button>' +
      '        <button type="button" data-action="demo-toast" data-msg="Звонок владельцу ' + S.esc(owner.phone) + '" class="tap-btn h-8 px-2.5 rounded-lg bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"><i data-lucide="phone" class="w-3.5 h-3.5 text-[#1d4ed8]"></i><span class="hidden md:inline">Позвонить</span></button>' +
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
