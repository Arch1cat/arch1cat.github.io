(function () {
  'use strict';

  var S = window.CRM_SHARED;
  window.CRM_PROTOS = window.CRM_PROTOS || {};

  // 07 · Warm Studio Dark (Warm Charcoal + Architectural Terracotta)
  window.CRM_PROTOS.p7 = function renderProto07(store) {
    var st = store.getState();
    var data = store.getData();
    var deal = store.getDeal();
    var loc = data.location;
    var photos = data.photos;
    var activePhoto = photos[st.activePhotoIdx] || photos[0];
    var stageIdx = store.getStageIndex();
    var openTasks = st.tasks.filter(function (t) { return !t.done; }).length;
    var opts = { dark: true, accent: 'orange', radius: 'rounded-xl' };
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
      '    <div class="xl:col-span-5 dark-warm-card overflow-hidden flex flex-col justify-between">' +
      '      <div class="relative h-[205px] sm:h-[235px] bg-black"><img src="' + S.esc(activePhoto.url) + '" alt="" data-action="open-lightbox" data-idx="' + st.activePhotoIdx + '" class="w-full h-full object-cover cursor-zoom-in" /><div class="absolute inset-0 bg-gradient-to-t from-[#111010]/85 via-transparent to-transparent pointer-events-none"></div><div class="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-[#ea580c] text-white text-[11px] font-bold">' + S.esc(deal.badge) + '</div><div class="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-stone-200"><span class="truncate">' + S.esc(activePhoto.caption) + '</span><span class="font-mono-num font-bold">' + (st.activePhotoIdx + 1) + '/' + photos.length + '</span></div></div>' +
      '      <div class="p-2 flex gap-1.5 overflow-x-auto no-scrollbar bg-[#161413] border-t border-[#2d2927]">' + photos.map(function (p, i) { return '<button type="button" data-action="set-photo" data-idx="' + i + '" class="shrink-0 w-14 h-9 rounded-lg overflow-hidden border-2 transition cursor-pointer ' + (i === st.activePhotoIdx ? 'border-[#ea580c]' : 'border-transparent opacity-55 hover:opacity-100') + '"><img src="' + S.esc(p.url) + '" alt="" class="w-full h-full object-cover" /></button>'; }).join('') + '</div>' +
      '    </div>' +
      '    <div class="xl:col-span-7 space-y-3">' +
      '      <div class="dark-warm-card p-4 space-y-2">' +
      '        <div class="flex items-center justify-between gap-2"><span class="text-[11px] font-bold uppercase tracking-wider text-stone-400">Стоимость</span>' + S.renderStageDropdown(store, { dark: true, align: 'right', compact: true }) + '</div>' +
      '        <div class="flex items-baseline gap-2 flex-wrap"><span class="text-3xl font-extrabold font-mono-num text-[#f5f2ee]">' + S.esc(deal.priceMain) + '</span><span class="px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-[11px] font-mono-num font-bold">▼ ' + S.esc(deal.priceChange.pct) + '</span></div>' +
      '        <div class="flex flex-wrap gap-1.5 text-xs font-mono-num text-stone-300"><span class="px-2 py-0.5 rounded bg-[#24211f] text-orange-300 font-bold">' + S.esc(deal.pricePerM2) + '</span>' + deal.conversions.map(function (c) { return '<span class="px-2 py-0.5 rounded bg-[#24211f]">' + S.esc(c.value) + '</span>'; }).join('') + '</div>' +
      '      </div>' +
      '      <div class="dark-warm-card p-3.5 space-y-2">' +
      '        <div class="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-orange-400"><span>Локация</span><span class="font-normal text-stone-300">м. ' + S.esc(loc.metro) + '</span></div>' +
      S.renderInteractiveMap(store, Object.assign({}, opts, { heightClass: 'h-36' })) +
      '      </div>' +
      '    </div>' +
      '  </section>' +

      '  <section class="dark-warm-card p-5 grid grid-cols-1 lg:grid-cols-3 gap-5">' +
      '    <div class="lg:pr-5 lg:border-r border-[#2d2927]">' + S.renderOwnerBlock(store, opts) + '</div>' +
      '    <div class="lg:pr-5 lg:border-r border-[#2d2927]">' + S.renderCallCheckBlock(store, opts) + '</div>' +
      '    <div>' + S.renderAgentBlock(store, opts) + '</div>' +
      '  </section>' +

      '  <section class="grid grid-cols-1 xl:grid-cols-12 gap-4">' +
      '    <div class="xl:col-span-7 dark-warm-card p-5 space-y-4"><h3 class="text-xs font-extrabold uppercase tracking-wider text-orange-400">Описание и характеристики</h3><p class="text-[13.5px] leading-relaxed text-stone-300">' + S.esc(deal.description) + '</p><div class="pt-3 border-t border-[#2d2927]">' + S.renderSpecsGroups(store, Object.assign({}, opts, { tabbed: true })) + '</div></div>' +
      '    <div class="xl:col-span-5 space-y-4"><div class="dark-warm-card p-5 space-y-3"><h3 class="text-xs font-extrabold uppercase tracking-wider text-orange-400">Автономность</h3>' + S.renderAmenitiesBlock(store, opts) + '</div><div class="dark-warm-card p-5 space-y-3"><h3 class="text-xs font-extrabold uppercase tracking-wider text-orange-400">Документы</h3>' + S.renderDocumentsBlock(store, opts) + '</div></div>' +
      '  </section>' +
      '  <div class="dark-warm-card p-4">' + S.renderAuditFooter(store, opts) + '</div>' +
      '</div>';

    return (
      '<div class="font-manrope theme-dark bg-[#111010] text-[#f5f2ee] min-h-[calc(100vh-48px)] flex flex-col lg:flex-row">' +
      '  <aside class="lg:w-60 shrink-0 bg-[#161413] border-b lg:border-b-0 lg:border-r border-[#2d2927] lg:sticky lg:top-12 lg:h-[calc(100vh-48px)] flex lg:flex-col justify-between p-3 gap-3">' +
      '    <div class="flex lg:flex-col gap-1 overflow-x-auto no-scrollbar w-full">' +
      '      <div class="hidden lg:block p-3 mb-2 rounded-xl bg-[#1a1817] border border-[#2d2927] space-y-2.5">' +
      '        <div class="flex items-end justify-between"><span class="font-outfit text-2xl font-extrabold text-[#ea580c] leading-none">' + S.esc(data.objectNumber) + '</span><span class="text-[10.5px] font-mono-num text-stone-400">' + (stageIdx + 1) + '/10</span></div>' +
      '        <img src="' + S.esc(photos[0].url) + '" alt="" class="w-full h-16 rounded-lg object-cover" />' +
      '        <div class="flex gap-1">' + data.stages.map(function (s, i) { return '<button type="button" data-action="set-stage" data-stage="' + S.esc(s.id) + '" title="' + S.esc(s.label) + '" class="h-1.5 flex-1 rounded-full cursor-pointer" style="background:' + (i <= stageIdx ? '#ea580c' : '#2d2927') + '"></button>'; }).join('') + '</div>' +
      '      </div>' +
      navItems.map(function (it) {
        var on = st.activeTab === it.id;
        return '<button type="button" data-action="set-tab" data-tab="' + it.id + '" class="h-9 px-3 rounded-lg inline-flex items-center justify-between gap-2 text-xs font-bold whitespace-nowrap shrink-0 transition cursor-pointer ' + (on ? 'bg-[#ea580c] text-white' : 'text-stone-400 hover:bg-[#24211f] hover:text-stone-100') + '"><span class="inline-flex items-center gap-2"><i data-lucide="' + it.icon + '" class="w-4 h-4 shrink-0"></i><span>' + it.label + '</span></span>' + (it.count != null ? '<span class="font-mono-num text-[10.5px] px-1.5 py-0.5 rounded ' + (on ? 'bg-black/20 text-white' : 'bg-[#111010] text-stone-300') + '">' + it.count + '</span>' : '') + '</button>';
      }).join('') +
      '    </div>' +
      '    <div class="hidden lg:block pt-3 border-t border-[#2d2927] space-y-2">' +
      '      <button type="button" data-action="copy-link" class="w-full h-8 rounded-lg border border-[#2d2927] text-stone-300 hover:bg-[#24211f] text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"><i data-lucide="share-2" class="w-3.5 h-3.5"></i><span>Поделиться</span></button>' +
      '      <button type="button" data-action="demo-toast" data-msg="Редактор #904 (демо)" class="tap-btn w-full h-9 rounded-lg bg-[#ea580c] hover:bg-[#c2410c] text-white text-xs font-extrabold cursor-pointer">Редактировать</button>' +
      '    </div>' +
      '  </aside>' +
      '  <div class="flex-1 min-w-0 p-4 sm:p-6 space-y-4">' +
      '    <header class="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#2d2927]"><div class="min-w-0 flex-1"><h1 class="text-base sm:text-xl font-extrabold text-[#f5f2ee] truncate">' + S.esc(deal.title) + '</h1><p class="text-xs text-stone-400">' + S.esc(loc.compactAddress) + '</p></div>' + S.renderActionsMenu(store, { dark: true }) + '</header>' +
      (secondary !== null ? '<div class="dark-warm-card p-5 sm:p-6">' + secondary + '</div>' : overviewHtml) +
      '  </div>' +
      '</div>'
    );
  };
})();
