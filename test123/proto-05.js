(function () {
  'use strict';

  var S = window.CRM_SHARED;
  window.CRM_PROTOS = window.CRM_PROTOS || {};

  // 05 · Dual-Rail Studio (Slim Icon Dock + Secondary App Sidebar · Dark Cobalt)
  window.CRM_PROTOS.p5 = function renderProto05(store) {
    var st = store.getState();
    var data = store.getData();
    var deal = store.getDeal();
    var loc = data.location;
    var photos = data.photos;
    var activePhoto = photos[st.activePhotoIdx] || photos[0];
    var stageIdx = store.getStageIndex();
    var openTasks = st.tasks.filter(function (t) { return !t.done; }).length;
    var opts = { dark: true, accent: 'cobalt', radius: 'rounded-xl' };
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
      '<div class="space-y-4">' +
      '  <section class="grid grid-cols-1 xl:grid-cols-12 gap-4">' +
      '    <div class="xl:col-span-8 space-y-3">' +
      '      <div class="dark-cobalt-card overflow-hidden grid grid-cols-1 md:grid-cols-12">' +
      '        <div class="md:col-span-7 relative h-[200px] sm:h-[225px] bg-black">' +
      '          <img src="' + S.esc(activePhoto.url) + '" alt="" data-action="open-lightbox" data-idx="' + st.activePhotoIdx + '" class="w-full h-full object-cover cursor-zoom-in" />' +
      '          <div class="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-[#0b0f1a]/80 border border-blue-500/40 text-blue-200 text-[11px] font-bold backdrop-blur-md">' + S.esc(deal.badge) + '</div>' +
      '          <div class="absolute top-3 right-3 flex gap-1.5"><button type="button" data-action="photo-prev" class="w-8 h-8 rounded-lg bg-[#0b0f1a]/80 border border-white/15 text-white flex items-center justify-center cursor-pointer"><i data-lucide="chevron-left" class="w-4 h-4"></i></button><button type="button" data-action="photo-next" class="w-8 h-8 rounded-lg bg-[#0b0f1a]/80 border border-white/15 text-white flex items-center justify-center cursor-pointer"><i data-lucide="chevron-right" class="w-4 h-4"></i></button></div>' +
      '        </div>' +
      '        <div class="md:col-span-5 p-3 bg-[#0f1624] border-t md:border-t-0 md:border-l border-[#222f47] flex flex-col justify-between gap-2.5">' +
      '          <div class="grid grid-cols-3 gap-1.5">' + photos.map(function (p, i) { return '<button type="button" data-action="set-photo" data-idx="' + i + '" class="h-12 w-full rounded-lg overflow-hidden border-2 transition cursor-pointer ' + (i === st.activePhotoIdx ? 'border-[#3b82f6]' : 'border-transparent opacity-55 hover:opacity-100') + '"><img src="' + S.esc(p.url) + '" alt="" class="w-full h-full object-cover" /></button>'; }).join('') + '</div>' +
      '          <div class="grid grid-cols-2 gap-1.5 text-xs font-mono-num">' +
      '            <div class="px-2.5 py-1.5 rounded-lg bg-[#0b0f1a] border border-[#222f47]"><span class="text-white font-bold">2</span> <span class="text-slate-400">комн</span></div>' +
      '            <div class="px-2.5 py-1.5 rounded-lg bg-[#0b0f1a] border border-[#222f47]"><span class="text-white font-bold">64</span> <span class="text-slate-400">м²</span></div>' +
      '            <div class="px-2.5 py-1.5 rounded-lg bg-[#0b0f1a] border border-[#222f47]"><span class="text-white font-bold">9/18</span> <span class="text-slate-400">эт</span></div>' +
      '            <div class="px-2.5 py-1.5 rounded-lg bg-[#0b0f1a] border border-[#222f47]"><span class="text-white font-bold">2.85</span> <span class="text-slate-400">м</span></div>' +
      '          </div>' +
      '          <div class="px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-[11px] font-mono-num font-bold text-center">' + data.marketBenchmark.deltaPct + '% vs рынок</div>' +
      '        </div>' +
      '      </div>' +
      '      <div class="dark-cobalt-card p-5 space-y-3"><h3 class="text-xs font-extrabold uppercase tracking-wider text-blue-400">Адрес и карта</h3><p class="text-xs text-slate-300">' + S.esc(loc.shortAddress) + '</p>' + S.renderInteractiveMap(store, Object.assign({}, opts, { heightClass: 'h-56' })) + '</div>' +
      '      <div class="dark-cobalt-card p-5 space-y-3"><h3 class="text-xs font-extrabold uppercase tracking-wider text-blue-400">Описание и характеристики</h3><p class="text-[13.5px] leading-relaxed text-slate-300">' + S.esc(deal.description) + '</p><div class="pt-3 border-t border-[#222f47]">' + S.renderSpecsGroups(store, Object.assign({}, opts, { tabbed: true })) + '</div></div>' +
      '    </div>' +

      '    <div class="xl:col-span-4 space-y-4">' +
      '      <div class="dark-cobalt-card p-5 space-y-3.5">' +
      '        <div class="flex items-center justify-between"><span class="text-[11px] font-bold uppercase text-slate-400">Цена</span>' + S.renderStageDropdown(store, { dark: true, align: 'right', compact: true }) + '</div>' +
      '        <div class="text-3xl font-extrabold font-mono-num text-white">' + S.esc(deal.priceMain) + '</div>' +
      '        <div class="flex flex-wrap gap-1.5 text-xs font-mono-num"><span class="px-2 py-0.5 rounded bg-blue-500/15 text-blue-300 font-bold">' + S.esc(deal.pricePerM2) + '</span>' + deal.conversions.map(function (c) { return '<span class="px-2 py-0.5 rounded bg-[#0b0f1a] border border-[#222f47] text-slate-300">' + S.esc(c.value) + '</span>'; }).join('') + '</div>' +
      S.renderMarketBar(store, opts) +
      '        <div class="pt-3 border-t border-[#222f47]">' + S.renderCallCheckBlock(store, Object.assign({}, opts, { compact: true })) + '</div>' +
      '      </div>' +
      '      <div class="dark-cobalt-card p-5 space-y-4">' + S.renderOwnerBlock(store, opts) + '<div class="pt-4 border-t border-[#222f47]">' + S.renderAgentBlock(store, opts) + '</div></div>' +
      '      <div class="dark-cobalt-card p-5">' + S.renderViewsWidget(store, opts) + '</div>' +
      '      <div class="dark-cobalt-card p-5 space-y-3"><h3 class="text-xs font-extrabold uppercase tracking-wider text-blue-400">Документы</h3>' + S.renderDocumentsBlock(store, opts) + '</div>' +
      '    </div>' +
      '  </section>' +
      '  <div class="dark-cobalt-card p-4">' + S.renderAuditFooter(store, opts) + '</div>' +
      '</div>';

    return (
      '<div class="font-manrope theme-dark bg-[#0b0f1a] text-slate-100 min-h-[calc(100vh-48px)] flex flex-col lg:flex-row">' +
      '  <div class="hidden lg:flex w-14 shrink-0 bg-[#070a12] border-r border-[#1a2438] sticky top-12 h-[calc(100vh-48px)] flex-col items-center justify-between py-3">' +
      '    <div class="flex flex-col items-center gap-2">' +
      '      <div class="w-9 h-9 rounded-xl bg-[#3b82f6] text-white font-black text-xs flex items-center justify-center">Y</div>' +
      '      <button type="button" data-action="toggle-favorite" title="Избранное" class="w-9 h-9 rounded-xl flex items-center justify-center cursor-pointer ' + (st.isFavorite ? 'bg-amber-500/20 text-amber-300' : 'text-slate-400 hover:bg-white/10 hover:text-white') + '"><i data-lucide="star" class="w-4 h-4 ' + (st.isFavorite ? 'fill-amber-300' : '') + '"></i></button>' +
      '      <button type="button" data-action="copy-link" title="Копировать ссылку" class="w-9 h-9 rounded-xl text-slate-400 hover:bg-white/10 hover:text-white flex items-center justify-center cursor-pointer"><i data-lucide="link-2" class="w-4 h-4"></i></button>' +
      '      <button type="button" data-action="toggle-cmd-palette" title="Команды ⌘K" class="w-9 h-9 rounded-xl text-slate-400 hover:bg-white/10 hover:text-white flex items-center justify-center cursor-pointer"><i data-lucide="command" class="w-4 h-4"></i></button>' +
      '    </div>' +
      '    <button type="button" data-action="toggle-all-protos" title="Все 10 прототипов" class="w-9 h-9 rounded-xl text-slate-400 hover:bg-white/10 hover:text-white flex items-center justify-center cursor-pointer"><i data-lucide="layout-grid" class="w-4 h-4"></i></button>' +
      '  </div>' +

      '  <aside class="lg:w-56 shrink-0 bg-[#0e1422] border-b lg:border-b-0 lg:border-r border-[#222f47] lg:sticky lg:top-12 lg:h-[calc(100vh-48px)] flex lg:flex-col justify-between p-3 gap-3">' +
      '    <div class="flex lg:flex-col gap-1 overflow-x-auto no-scrollbar w-full">' +
      '      <div class="hidden lg:block px-2 pb-3 mb-2 border-b border-[#222f47] space-y-2">' +
      '        <div class="flex items-center justify-between"><span class="text-xs font-extrabold text-white">Объект ' + S.esc(data.objectNumber) + '</span><span class="text-[10.5px] font-mono-num text-blue-400">' + (stageIdx + 1) + '/10</span></div>' +
      '        <div class="flex gap-0.5">' + data.stages.map(function (s, i) { return '<span class="h-1 flex-1 rounded-full" style="background:' + (i <= stageIdx ? s.color : '#222f47') + '"></span>'; }).join('') + '</div>' +
      '      </div>' +
      navItems.map(function (it) {
        var on = st.activeTab === it.id;
        return '<button type="button" data-action="set-tab" data-tab="' + it.id + '" class="h-9 px-3 rounded-lg inline-flex items-center justify-between gap-2 text-xs font-bold whitespace-nowrap shrink-0 transition cursor-pointer ' + (on ? 'bg-[#3b82f6] text-white' : 'text-slate-400 hover:bg-[#162035] hover:text-white') + '"><span class="inline-flex items-center gap-2"><i data-lucide="' + it.icon + '" class="w-4 h-4 shrink-0"></i><span>' + it.label + '</span></span>' + (it.count != null ? '<span class="font-mono-num text-[10.5px] px-1.5 py-0.5 rounded ' + (on ? 'bg-white/20 text-white' : 'bg-[#0b0f1a] text-slate-300') + '">' + it.count + '</span>' : '') + '</button>';
      }).join('') +
      '    </div>' +
      '    <button type="button" data-action="demo-toast" data-msg="Редактор #904 (демо)" class="hidden lg:flex tap-btn w-full h-9 rounded-lg bg-[#3b82f6] hover:bg-[#2563eb] text-white text-xs font-bold items-center justify-center gap-1.5 cursor-pointer"><i data-lucide="pencil" class="w-3.5 h-3.5"></i><span>Редактировать</span></button>' +
      '  </aside>' +

      '  <div class="flex-1 min-w-0 p-4 sm:p-5 space-y-4">' +
      '    <header class="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#222f47]"><div class="min-w-0 flex-1"><h1 class="text-base sm:text-lg font-extrabold text-white truncate">' + S.esc(deal.title) + '</h1><p class="text-xs text-slate-400">' + S.esc(loc.compactAddress) + '</p></div>' + S.renderActionsMenu(store, { dark: true }) + '</header>' +
      (secondary !== null ? '<div class="dark-cobalt-card p-5">' + secondary + '</div>' : overviewHtml) +
      '  </div>' +
      '</div>'
    );
  };
})();
