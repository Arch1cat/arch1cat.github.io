(function () {
  'use strict';

  var S = window.CRM_SHARED;
  window.CRM_PROTOS = window.CRM_PROTOS || {};

  window.CRM_PROTOS.p6 = function renderProto6(store) {
    var st = store.getState();
    var data = store.getData();
    var deal = store.getDeal();
    var loc = data.location;
    var photos = data.photos;
    var activePhoto = photos[st.activePhotoIdx] || photos[0];
    var opts = { dark: false, accent: 'terracotta', radius: 'rounded-xl' };
    var openTasks = st.tasks.filter(function (t) { return !t.done; }).length;
    var relCount = st.leads.length + st.deals.length + openTasks;
    var rightMode = st.p6RightMode || 'map';

    var tabs = [
      { id: 'detail', label: 'Обзор', icon: 'home' },
      { id: 'relations', label: 'Связи', icon: 'link-2', count: relCount },
      { id: 'feed', label: 'Лента', icon: 'activity', count: st.feed.length },
      { id: 'presentation', label: 'PDF', icon: 'presentation' },
      { id: 'ads', label: 'Реклама', icon: 'megaphone' },
      { id: 'access', label: 'Доступ', icon: 'shield' }
    ];

    var secondary = S.renderSecondaryTab(store, opts);

    var leftDetail =
      '<div class="space-y-6">' +
      '  <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">' +
      [{ k: 'Комнаты', v: '2' }, { k: 'Площадь', v: '64 м²' }, { k: 'Этаж', v: '9 / 18' }, { k: 'Год', v: '2021' }].map(function (m) {
        return '<div class="p-3 rounded-xl bg-orange-50/55 border border-orange-200/70"><div class="text-[10.5px] font-bold uppercase tracking-wider text-orange-900/60">' + m.k + '</div><div class="text-lg font-extrabold font-mono-num text-slate-900 mt-0.5">' + m.v + '</div></div>';
      }).join('') +
      '  </div>' +

      '  <div class="p-4 rounded-xl bg-white border border-slate-200 space-y-3">' +
      '    <div class="flex flex-wrap items-center justify-between gap-2">' +
      '      <div><div class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Стоимость · ' + S.esc(deal.label) + '</div>' +
      '      <div class="flex items-baseline gap-2 mt-0.5"><span class="text-2xl font-extrabold font-mono-num text-slate-900">' + S.esc(deal.priceMain) + '</span>' + (deal.priceSuffix ? '<span class="text-xs text-slate-500">' + S.esc(deal.priceSuffix) + '</span>' : '') + '<span class="text-[11px] font-mono-num font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded">▼ ' + S.esc(deal.priceChange.pct) + '</span></div></div>' +
      '      <div class="flex flex-wrap gap-1.5 text-xs font-mono-num"><span class="px-2 py-0.5 rounded bg-slate-100 font-bold text-slate-700">' + S.esc(deal.pricePerM2) + '</span>' + deal.conversions.map(function (c) { return '<span class="px-2 py-0.5 rounded border border-slate-200 text-slate-600">' + S.esc(c.value) + '</span>'; }).join('') + '</div>' +
      '    </div>' +
      S.renderMarketBar(store, opts) +
      '  </div>' +

      '  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">' +
      '    <div class="p-4 rounded-xl bg-white border border-slate-200">' + S.renderOwnerBlock(store, opts) + '</div>' +
      '    <div class="p-4 rounded-xl bg-white border border-slate-200 space-y-4">' + S.renderCallCheckBlock(store, Object.assign({}, opts, { compact: true })) + '<div class="pt-3 border-t border-slate-100">' + S.renderAgentBlock(store, opts) + '</div></div>' +
      '  </div>' +

      '  <div class="space-y-2"><h3 class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Описание</h3><p class="text-[13.5px] leading-relaxed text-slate-700">' + S.esc(deal.description) + '</p></div>' +
      '  <div class="space-y-3 pt-4 border-t border-slate-200"><h3 class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Характеристики</h3>' + S.renderSpecsGroups(store, Object.assign({}, opts, { tabbed: true })) + '</div>' +
      '  <div class="space-y-3 pt-4 border-t border-slate-200"><h3 class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Удобства и автономность</h3>' + S.renderAmenitiesBlock(store, opts) + '</div>' +
      '  <div class="space-y-3 pt-4 border-t border-slate-200"><h3 class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Документы</h3>' + S.renderDocumentsBlock(store, opts) + '</div>' +
      S.renderAuditFooter(store, opts) +
      '</div>';

    var rightContent = '';
    if (rightMode === 'gallery') {
      rightContent =
        '<div class="space-y-3">' +
        '  <div class="relative aspect-[4/3] rounded-xl overflow-hidden bg-slate-200">' +
        '    <img src="' + S.esc(activePhoto.url) + '" alt="' + S.esc(activePhoto.caption) + '" data-action="open-lightbox" data-idx="' + st.activePhotoIdx + '" class="w-full h-full object-cover cursor-zoom-in" />' +
        '    <div class="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between"><span class="px-2 py-0.5 rounded bg-slate-950/70 text-white text-[11px] font-semibold">' + S.esc(activePhoto.caption) + '</span><span class="px-2 py-0.5 rounded bg-slate-950/70 text-white text-[11px] font-mono-num">' + (st.activePhotoIdx + 1) + '/' + photos.length + '</span></div>' +
        '  </div>' +
        '  <div class="grid grid-cols-3 gap-2">' + photos.map(function (p, i) { return '<button type="button" data-action="set-photo" data-idx="' + i + '" class="aspect-[4/3] rounded-lg overflow-hidden border-2 transition cursor-pointer ' + (i === st.activePhotoIdx ? 'border-[#c2410c]' : 'border-transparent opacity-70 hover:opacity-100') + '"><img src="' + S.esc(p.url) + '" alt="" class="w-full h-full object-cover" /></button>'; }).join('') + '</div>' +
        '</div>';
    } else if (rightMode === 'live') {
      rightContent =
        '<div class="space-y-4">' +
        '  <div class="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">Топ заявки</div>' +
        st.leads.slice(0, 2).map(function (l) {
          return '<div class="p-3 rounded-xl bg-white border border-slate-200 flex items-center justify-between gap-2"><div class="flex items-center gap-2.5 min-w-0">' + S.renderMatchRing(l.match, opts) + '<div class="min-w-0"><div class="text-xs font-extrabold truncate">' + S.esc(l.name) + '</div><div class="text-[11px] text-slate-500 truncate">' + S.esc(l.status) + '</div></div></div><button type="button" data-action="set-tab" data-tab="relations" class="px-2 py-1 rounded-lg bg-orange-50 text-[#c2410c] text-[11px] font-bold shrink-0 cursor-pointer">Открыть</button></div>';
        }).join('') +
        '  <div class="pt-2 border-t border-slate-200">' + S.renderFeedTab(store, Object.assign({}, opts, { compact: true })) + '</div>' +
        '</div>';
    } else {
      rightContent =
        '<div class="space-y-4">' +
        S.renderInteractiveMap(store, Object.assign({}, opts, { heightClass: 'h-72' })) +
        S.renderPoiList(store, opts) +
        '  <div class="pt-3 border-t border-slate-200 space-y-2.5">' +
        '    <div class="flex items-center justify-between"><span class="text-xs font-extrabold uppercase tracking-wider text-slate-600">Аналоги в ЖК «Парковый Квартал»</span><span class="text-[11px] text-slate-400">3 объекта</span></div>' +
        S.renderComplexPeers(store, opts) +
        '  </div>' +
        '</div>';
    }

    return (
      '<div class="font-jakarta theme-terracotta bg-[#f9fafb] text-slate-900 min-h-[calc(100vh-48px)]">' +
      '  <header class="bg-white border-b border-slate-200 sm:sticky sm:top-12 z-30">' +
      '    <div class="max-w-[1600px] mx-auto px-4 sm:px-6 min-h-[56px] py-2 flex flex-wrap items-center justify-between gap-3">' +
      '      <div class="flex items-center gap-2.5 min-w-0 flex-1">' +
      '        <span class="font-mono-num text-[11px] font-bold px-2 py-0.5 rounded-md bg-orange-100 text-[#c2410c] shrink-0">' + S.esc(data.objectNumber) + '</span>' +
      '        <div class="min-w-0"><h1 class="text-sm font-extrabold text-slate-900 truncate">' + S.esc(deal.title) + '</h1><div class="text-[11px] text-slate-500 truncate flex items-center gap-1.5"><i data-lucide="map-pin" class="w-3 h-3 text-[#c2410c]"></i>' + S.esc(loc.compactAddress) + ' · м. ' + S.esc(loc.metro) + '</div></div>' +
      '      </div>' +
      '      <div class="flex items-center gap-2 shrink-0 flex-wrap">' +
      S.renderStageDropdown(store, { dark: false, align: 'right', compact: true }) +
      '        <button type="button" data-action="copy-link" class="tap-btn h-8 px-3 rounded-lg bg-[#c2410c] hover:bg-[#9a3412] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"><i data-lucide="share-2" class="w-3.5 h-3.5"></i><span class="hidden sm:inline">Поделиться</span></button>' +
      S.renderActionsMenu(store, { dark: false }) +
      '      </div>' +
      '    </div>' +
      '  </header>' +

      '  <div class="max-w-[1600px] mx-auto grid grid-cols-1 xl:grid-cols-12">' +
      '    <section class="xl:col-span-7 p-4 sm:p-6 space-y-5 min-w-0">' +
      '      <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 border-b border-slate-200">' +
      tabs.map(function (tb) {
        var on = st.activeTab === tb.id;
        return '<button type="button" data-action="set-tab" data-tab="' + tb.id + '" class="h-9 px-3 rounded-t-lg inline-flex items-center gap-1.5 text-xs font-bold whitespace-nowrap shrink-0 border-b-2 transition cursor-pointer ' + (on ? 'border-[#c2410c] text-[#c2410c]' : 'border-transparent text-slate-500 hover:text-slate-900') + '"><i data-lucide="' + tb.icon + '" class="w-3.5 h-3.5"></i><span>' + tb.label + '</span>' + (tb.count != null ? '<span class="font-mono-num text-[10.5px] opacity-75">' + tb.count + '</span>' : '') + '</button>';
      }).join('') +
      '      </div>' +
      '      <div>' + (secondary !== null ? secondary : leftDetail) + '</div>' +
      '    </section>' +

      '    <aside class="xl:col-span-5 bg-[#f3f4f6] border-t xl:border-t-0 xl:border-l border-slate-200 p-4 sm:p-5 xl:sticky xl:top-[104px] xl:max-h-[calc(100vh-104px)] xl:overflow-y-auto slim-scroll space-y-4">' +
      '      <div class="flex p-1 rounded-xl bg-white border border-slate-200 shadow-2xs gap-1">' +
      [{ id: 'map', l: 'Карта и ЖК', ic: 'map' }, { id: 'gallery', l: 'Галерея', ic: 'images' }, { id: 'live', l: 'Лента и лиды', ic: 'activity' }].map(function (rm) {
        var on = rightMode === rm.id;
        return '<button type="button" data-action="set-p6-right-mode" data-mode="' + rm.id + '" class="flex-1 h-8 rounded-lg text-[11.5px] font-bold inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer transition ' + (on ? 'bg-[#c2410c] text-white' : 'text-slate-600 hover:bg-slate-100') + '"><i data-lucide="' + rm.ic + '" class="w-3.5 h-3.5"></i><span>' + rm.l + '</span></button>';
      }).join('') +
      '      </div>' +
      rightContent +
      '    </aside>' +
      '  </div>' +
      '</div>'
    );
  };
})();
