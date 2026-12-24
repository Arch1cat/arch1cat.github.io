(function () {
  'use strict';

  var S = window.CRM_SHARED;
  window.CRM_PROTOS = window.CRM_PROTOS || {};

  // 02 · Hybrid Pro (Dark Navy App Sidebar + Crisp Light Workspace)
  window.CRM_PROTOS.p2 = function renderProto02(store) {
    var st = store.getState();
    var data = store.getData();
    var deal = store.getDeal();
    var loc = data.location;
    var photos = data.photos;
    var owner = data.owners[0];
    var stage = store.getStage();
    var openTasks = st.tasks.filter(function (t) { return !t.done; }).length;
    var opts = { dark: false, accent: 'blue', radius: 'rounded-xl' };
    var relCount = st.leads.length + st.deals.length + openTasks;

    var navItems = [
      { id: 'detail', label: 'Обзор', icon: 'layout-dashboard' },
      { id: 'relations', label: 'Связи', icon: 'link-2', count: relCount },
      { id: 'feed', label: 'Лента', icon: 'activity', count: st.feed.length },
      { id: 'presentation', label: 'Презентация', icon: 'presentation' },
      { id: 'ads', label: 'Реклама', icon: 'megaphone' },
      { id: 'access', label: 'Доступ', icon: 'shield' }
    ];

    var secondary = S.renderSecondaryTab(store, opts);

    var overviewHtml =
      '<div class="space-y-5">' +
      '  <section class="grid grid-cols-1 xl:grid-cols-12 gap-5">' +
      '    <div class="xl:col-span-5 flex flex-col gap-2.5">' +
      '      <div class="grid grid-cols-2 gap-2">' +
      '        <div class="col-span-2 relative h-[175px] sm:h-[190px] rounded-2xl overflow-hidden bg-slate-200 cursor-pointer group" data-action="open-lightbox" data-idx="0">' +
      '          <img src="' + S.esc(photos[0].url) + '" alt="" class="w-full h-full object-cover transition duration-500 group-hover:scale-[1.02]" />' +
      '          <div class="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent pointer-events-none"></div>' +
      '          <div class="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-slate-950/75 text-white text-[11px] font-bold backdrop-blur-md">' + S.esc(deal.badge) + '</div>' +
      '          <div class="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs font-semibold"><span>' + S.esc(photos[0].caption) + '</span><span class="px-2 py-0.5 rounded bg-slate-950/75 font-mono-num text-[11px]">' + photos.length + ' фото</span></div>' +
      '        </div>' +
      [1, 2].map(function (idx) {
        return '<div class="relative h-[76px] sm:h-[82px] rounded-xl overflow-hidden bg-slate-200 cursor-pointer group" data-action="open-lightbox" data-idx="' + idx + '"><img src="' + S.esc(photos[idx].url) + '" alt="" class="w-full h-full object-cover transition duration-300 group-hover:scale-[1.04]" />' +
          (idx === 2 ? '<div class="absolute inset-0 bg-slate-950/50 flex items-center justify-center text-white text-sm font-extrabold font-mono-num">+' + (photos.length - 3) + ' фото</div>' : '') + '</div>';
      }).join('') +
      '      </div>' +
      '      <div class="bg-white rounded-xl border border-slate-200/90 p-3 shadow-sm">' + S.renderMarketBar(store, opts) + '</div>' +
      '    </div>' +

      '    <div class="xl:col-span-7 bg-white rounded-2xl border border-slate-200/90 p-4 shadow-sm flex flex-col justify-between gap-3">' +
      '      <div class="space-y-3">' +
      '        <div class="flex items-center justify-between gap-2"><span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Финансы и статус</span>' + S.renderStageDropdown(store, { dark: false, align: 'right', compact: true }) + '</div>' +
      '        <div><div class="flex items-baseline gap-2 flex-wrap"><span class="text-3xl font-extrabold font-mono-num text-slate-900">' + S.esc(deal.priceMain) + '</span>' + (deal.priceSuffix ? '<span class="text-xs text-slate-500">' + S.esc(deal.priceSuffix) + '</span>' : '') + '<span class="px-2 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-mono-num font-bold">▼ ' + S.esc(deal.priceChange.pct) + '</span></div>' +
      '          <div class="flex flex-wrap gap-1.5 mt-2 text-xs font-mono-num"><span class="px-2 py-0.5 rounded bg-slate-100 text-slate-800 font-bold">' + S.esc(deal.pricePerM2) + '</span>' + deal.conversions.map(function (c) { return '<span class="px-2 py-0.5 rounded border border-slate-200 text-slate-600">' + S.esc(c.value) + '</span>'; }).join('') + '</div></div>' +
      '        <div class="grid grid-cols-4 gap-2 py-2 border-y border-slate-100 text-center">' +
      '          <div><div class="text-base font-extrabold font-mono-num text-slate-900">2</div><div class="text-[10.5px] text-slate-500">комн</div></div>' +
      '          <div><div class="text-base font-extrabold font-mono-num text-slate-900">64</div><div class="text-[10.5px] text-slate-500">м²</div></div>' +
      '          <div><div class="text-base font-extrabold font-mono-num text-slate-900">9/18</div><div class="text-[10.5px] text-slate-500">эт</div></div>' +
      '          <div><div class="text-base font-extrabold font-mono-num text-slate-900">2.85</div><div class="text-[10.5px] text-slate-500">м пот</div></div>' +
      '        </div>' +
      '      </div>' +
      '      <div class="space-y-3">' + S.renderCallCheckBlock(store, Object.assign({}, opts, { compact: true })) +
      '        <button type="button" data-action="set-tab" data-tab="relations" class="tap-btn w-full h-9 rounded-xl bg-[#043f88] hover:bg-[#03326c] text-white text-xs font-bold flex items-center justify-between px-3.5 cursor-pointer"><span>Подходящие заявки и сделки</span><span class="font-mono-num bg-white/20 px-1.5 py-0.5 rounded text-[11px]">' + relCount + '</span></button>' +
      '      </div>' +
      '    </div>' +
      '  </section>' +

      '  <section class="grid grid-cols-1 xl:grid-cols-12 gap-5">' +
      '    <div class="xl:col-span-8 space-y-5">' +
      '      <div class="bg-white rounded-2xl border border-slate-200/90 p-5 space-y-3"><div class="flex flex-wrap items-center justify-between gap-2"><h3 class="text-xs font-extrabold uppercase tracking-wider text-[#043f88]">Адрес и карта</h3><span class="text-xs font-semibold text-rose-600">м. ' + S.esc(loc.metro) + ' · 6 мин</span></div><p class="text-xs text-slate-600">' + S.esc(loc.shortAddress) + '</p>' + S.renderInteractiveMap(store, Object.assign({}, opts, { heightClass: 'h-56' })) + S.renderPoiList(store, opts) + '</div>' +
      '      <div class="bg-white rounded-2xl border border-slate-200/90 p-5 space-y-3"><h3 class="text-xs font-extrabold uppercase tracking-wider text-[#043f88]">Описание и характеристики</h3><p class="text-[13.5px] leading-relaxed text-slate-700">' + S.esc(deal.description) + '</p><div class="pt-3 border-t border-slate-100">' + S.renderSpecsGroups(store, Object.assign({}, opts, { tabbed: true })) + '</div></div>' +
      '    </div>' +
      '    <div class="xl:col-span-4 space-y-5">' +
      '      <div class="bg-white rounded-2xl border border-slate-200/90 p-5 space-y-4">' + S.renderOwnerBlock(store, opts) + '<div class="pt-4 border-t border-slate-100">' + S.renderAgentBlock(store, opts) + '</div></div>' +
      '      <div class="bg-white rounded-2xl border border-slate-200/90 p-5 space-y-3"><h3 class="text-xs font-extrabold uppercase tracking-wider text-[#043f88]">Удобства и документы</h3>' + S.renderAmenitiesBlock(store, opts) + '<div class="pt-3 border-t border-slate-100">' + S.renderDocumentsBlock(store, opts) + '</div></div>' +
      '      <div class="bg-white rounded-2xl border border-slate-200/90 p-5">' + S.renderViewsWidget(store, opts) + '</div>' +
      '    </div>' +
      '  </section>' +
      '  <div class="bg-white rounded-2xl border border-slate-200/90 p-4">' + S.renderAuditFooter(store, opts) + '</div>' +
      '</div>';

    return (
      '<div class="font-manrope bg-[#f4f6fa] text-slate-900 min-h-[calc(100vh-48px)] flex flex-col lg:flex-row">' +
      '  <aside class="lg:w-60 shrink-0 bg-[#071326] text-slate-100 border-b lg:border-b-0 lg:border-r border-slate-800 lg:sticky lg:top-12 lg:h-[calc(100vh-48px)] flex lg:flex-col justify-between p-3 gap-3">' +
      '    <div class="flex lg:flex-col gap-1 overflow-x-auto no-scrollbar w-full">' +
      '      <div class="hidden lg:block p-2.5 mb-2 rounded-xl bg-[#0d1f3a] border border-white/10 space-y-2.5">' +
      '        <img src="' + S.esc(photos[0].url) + '" alt="" class="w-full h-16 rounded-lg object-cover" />' +
      '        <div class="flex items-center justify-between"><span class="font-mono-num text-[11px] font-bold text-[#e6c694]">' + S.esc(data.objectNumber) + '</span><span class="text-[10.5px] font-mono-num font-bold text-white">' + S.esc(deal.priceMain) + '</span></div>' +
      '        <div class="flex items-center gap-1.5 text-[10.5px] text-slate-300"><span class="w-2 h-2 rounded-full" style="background:' + stage.color + '"></span><span class="truncate">' + S.esc(stage.label) + '</span></div>' +
      '      </div>' +
      navItems.map(function (it) {
        var on = st.activeTab === it.id;
        return '<button type="button" data-action="set-tab" data-tab="' + it.id + '" class="h-9 px-3 rounded-lg inline-flex items-center justify-between gap-2 text-xs font-bold whitespace-nowrap shrink-0 transition cursor-pointer ' + (on ? 'bg-white text-[#071326] shadow-sm' : 'text-slate-300 hover:bg-white/10 hover:text-white') + '"><span class="inline-flex items-center gap-2"><i data-lucide="' + it.icon + '" class="w-4 h-4 shrink-0"></i><span>' + it.label + '</span></span>' + (it.count != null ? '<span class="font-mono-num text-[10.5px] px-1.5 py-0.5 rounded ' + (on ? 'bg-[#043f88]/15 text-[#043f88]' : 'bg-white/10 text-slate-300') + '">' + it.count + '</span>' : '') + '</button>';
      }).join('') +
      '    </div>' +
      '    <div class="hidden lg:block pt-3 border-t border-white/10 space-y-2">' +
      '      <button type="button" data-action="demo-toast" data-msg="Звонок владельцу ' + S.esc(owner.phone) + '" class="w-full h-8 rounded-lg bg-emerald-500/20 border border-emerald-400/35 text-emerald-200 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"><i data-lucide="phone" class="w-3.5 h-3.5"></i><span>Позвонить</span></button>' +
      '      <button type="button" data-action="toggle-cmd-palette" class="w-full h-8 rounded-lg border border-white/15 text-slate-300 hover:bg-white/10 text-xs font-semibold flex items-center justify-between px-3 cursor-pointer"><span>Команды</span><kbd class="font-mono-num text-[10px]">⌘K</kbd></button>' +
      '      <button type="button" data-action="demo-toast" data-msg="Редактор #904 (демо)" class="tap-btn w-full h-9 rounded-lg bg-[#d4af7a] hover:bg-[#e0c08f] text-[#071326] text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer"><i data-lucide="pencil" class="w-3.5 h-3.5"></i><span>Редактировать</span></button>' +
      '    </div>' +
      '  </aside>' +
      '  <div class="flex-1 min-w-0 p-4 sm:p-6 space-y-5">' +
      '    <header class="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">' +
      '      <div class="min-w-0 flex-1"><h1 class="text-base sm:text-xl font-extrabold text-slate-900 tracking-tight truncate">' + S.esc(deal.title) + '</h1><p class="text-xs text-slate-500 mt-0.5">' + S.esc(loc.compactAddress) + ' · м. ' + S.esc(loc.metro) + '</p></div>' +
      '      <div class="flex items-center gap-2 shrink-0"><button type="button" data-action="copy-link" class="h-8 px-3 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 inline-flex items-center gap-1.5 cursor-pointer"><i data-lucide="share-2" class="w-3.5 h-3.5"></i><span class="hidden sm:inline">Поделиться</span></button>' + S.renderActionsMenu(store, { dark: false }) + '</div>' +
      '    </header>' +
      (secondary !== null ? '<div class="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-sm">' + secondary + '</div>' : overviewHtml) +
      '  </div>' +
      '</div>'
    );
  };
})();
