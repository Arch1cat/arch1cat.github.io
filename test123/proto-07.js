(function () {
  'use strict';

  var S = window.CRM_SHARED;
  window.CRM_PROTOS = window.CRM_PROTOS || {};

  // 07 · Focus Passport-Banner (Ultra-Compact Top Banner 104px + 100% Width Workspace Below)
  window.CRM_PROTOS.p7 = function renderProto07(store) {
    var st = store.getState();
    var data = store.getData();
    var deal = store.getDeal();
    var loc = data.location;
    var photos = data.photos;
    var cover = photos[st.coverPhotoIdx || 0] || photos[0];
    var activePhoto = photos[st.activePhotoIdx] || photos[0];
    var stageIdx = store.getStageIndex();
    var opts = { dark: false, accent: 'terracotta', radius: 'rounded-xl' };
    var secondary = S.renderSecondaryTab(store, opts);
    var activeDeal = st.deals[0];

    var passportBanner =
      '<section class="surface-card p-3 flex flex-col md:flex-row md:items-center justify-between gap-3">' +
      '  <div class="flex items-center gap-3 min-w-0 flex-1">' +
      '    <button type="button" data-action="open-lightbox" data-idx="' + (st.coverPhotoIdx || 0) + '" class="relative w-24 sm:w-28 h-[72px] rounded-xl overflow-hidden bg-stone-200 shrink-0 cursor-zoom-in group">' +
      '      <img src="' + S.esc(cover.url) + '" alt="" class="w-full h-full object-cover transition group-hover:scale-[1.04]" />' +
      '      <span class="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-stone-950/75 text-white font-mono-num text-[10px] font-bold">' + photos.length + '</span>' +
      '    </button>' +
      '    <div class="min-w-0 space-y-1">' +
      '      <div class="flex flex-wrap items-center gap-2"><span class="font-mono-num text-[11px] font-extrabold text-[#c2410c]">' + S.esc(data.objectNumber) + '</span><span class="text-xs sm:text-sm font-extrabold text-stone-900 truncate">' + S.esc(deal.title) + '</span></div>' +
      '      <div class="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono-num text-stone-600"><strong class="text-stone-900 text-sm">' + S.esc(deal.priceMain) + '</strong><span>·</span><span>2к · 64 м² · 9/18 эт</span><span>·</span><span class="text-emerald-700 font-bold">' + data.marketBenchmark.deltaPct + '% рынок</span></div>' +
      '      <div class="text-[11px] text-stone-500 truncate">' + S.esc(loc.compactAddress) + ' · м. ' + S.esc(loc.metro) + '</div>' +
      '    </div>' +
      '  </div>' +
      '  <div class="flex flex-wrap items-center gap-1.5 shrink-0">' +
      S.renderStageDropdown(store, { dark: false, align: 'right', compact: true }) +
      '    <button type="button" data-action="call-reached" class="tap-btn h-8 px-2.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"><i data-lucide="phone-call" class="w-3.5 h-3.5"></i><span>Дозвон</span></button>' +
      '    <button type="button" data-action="call-missed" class="tap-btn h-8 px-2.5 rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-800 text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"><i data-lucide="phone-missed" class="w-3.5 h-3.5"></i><span>Недозвон</span></button>' +
      S.renderActionsMenu(store, { dark: false }) +
      '  </div>' +
      '</section>';

    var summaryHtml =
      '<div class="grid grid-cols-1 xl:grid-cols-12 gap-4">' +
      '  <div class="xl:col-span-5 surface-card overflow-hidden flex flex-col">' +
      '    <div class="relative h-[195px] sm:h-[215px] bg-stone-200"><img src="' + S.esc(activePhoto.url) + '" alt="" data-action="open-lightbox" data-idx="' + st.activePhotoIdx + '" class="w-full h-full object-cover cursor-zoom-in" /><div class="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between text-white text-xs"><span class="px-2 py-0.5 rounded bg-stone-950/70 truncate">' + S.esc(activePhoto.caption) + '</span><span class="px-2 py-0.5 rounded bg-stone-950/70 font-mono-num font-bold">' + (st.activePhotoIdx + 1) + '/' + photos.length + '</span></div></div>' +
      '    <div class="p-2 flex gap-1.5 overflow-x-auto no-scrollbar border-t border-stone-100">' + photos.map(function (p, i) { return '<button type="button" data-action="set-photo" data-idx="' + i + '" class="shrink-0 w-12 h-8 rounded-lg overflow-hidden border-2 cursor-pointer ' + (i === st.activePhotoIdx ? 'border-[#c2410c]' : 'border-transparent opacity-60 hover:opacity-100') + '"><img src="' + S.esc(p.url) + '" alt="" class="w-full h-full object-cover" /></button>'; }).join('') + '</div>' +
      '    <div class="px-3 py-2.5 border-t border-stone-100">' + S.renderMarketBar(store, opts) + '</div>' +
      '  </div>' +

      '  <div class="xl:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-4">' +
      '    <div class="surface-card p-4">' + S.renderOwnerBlock(store, opts) + '</div>' +
      '    <div class="surface-card p-4">' + S.renderAgentBlock(store, opts) + '</div>' +
      '    <div class="surface-card p-4 space-y-2.5">' +
      '      <div class="flex items-center justify-between"><span class="text-[11px] font-bold uppercase tracking-wider text-[#c2410c]">Сделка #' + S.esc(activeDeal.id) + '</span><button type="button" data-action="set-tab" data-tab="relations" class="text-[11px] font-bold text-stone-600 hover:underline cursor-pointer">Связи →</button></div>' +
      '      <div class="text-sm font-extrabold text-stone-900">' + S.esc(activeDeal.title) + '</div>' +
      '      <div class="text-xs text-stone-500">' + S.esc(activeDeal.nextStep) + '</div>' +
      '      <div class="flex gap-1">' + activeDeal.pipelineSteps.map(function (_, i) { return '<span class="h-1.5 flex-1 rounded-full ' + (i <= activeDeal.stepIndex ? 'bg-[#c2410c]' : 'bg-stone-200') + '"></span>'; }).join('') + '</div>' +
      '    </div>' +
      '    <div class="surface-card p-4 space-y-2">' +
      '      <div class="flex items-center justify-between"><span class="text-[11px] font-bold uppercase tracking-wider text-stone-400">Топ заявки</span><button type="button" data-action="set-tab" data-tab="relations" class="text-[11px] font-bold text-[#c2410c] cursor-pointer">Все ' + st.leads.length + '</button></div>' +
      st.leads.slice(0, 2).map(function (l) {
        return '<div class="flex items-center gap-2.5">' + S.renderMatchRing(l.match, opts) + '<div class="min-w-0 flex-1"><div class="text-xs font-extrabold truncate">' + S.esc(l.name) + '</div><div class="text-[10.5px] text-stone-500 truncate">' + S.esc(l.status) + '</div></div></div>';
      }).join('') +
      '    </div>' +
      '  </div>' +
      '  <div class="xl:col-span-12 surface-card p-4 space-y-2.5">' +
      '    <div class="flex flex-wrap items-center justify-between gap-2"><span class="text-xs font-extrabold text-stone-800">Локация · м. ' + S.esc(loc.metro) + '</span><div class="flex gap-2 text-[11px] font-bold text-[#c2410c]"><button type="button" data-action="set-tab" data-tab="info" class="hover:underline cursor-pointer">Об объекте</button><span>·</span><button type="button" data-action="set-tab" data-tab="media" class="hover:underline cursor-pointer">Медиа</button><span>·</span><button type="button" data-action="set-tab" data-tab="location" class="hover:underline cursor-pointer">Карта и аналоги →</button></div></div>' +
      S.renderInteractiveMap(store, Object.assign({}, opts, { heightClass: 'h-44' })) +
      '  </div>' +
      '</div>';

    return (
      '<div class="font-golos theme-terracotta bg-[#f5f5f4] text-stone-900 min-h-[calc(100vh-48px)] flex flex-col lg:flex-row">' +
      '  <aside class="lg:w-[232px] shrink-0 bg-white border-b lg:border-b-0 lg:border-r border-stone-200/90 lg:sticky lg:top-12 lg:h-[calc(100vh-48px)] flex lg:flex-col justify-between p-3 gap-2 overflow-y-auto slim-scroll">' +
      '    <div class="flex lg:flex-col gap-2 w-full">' +
      '      <div class="hidden lg:block p-2.5 rounded-xl bg-stone-50 border border-stone-200 space-y-2">' +
      '        <div class="flex items-end justify-between"><span class="font-outfit text-xl font-extrabold text-[#c2410c] leading-none">' + S.esc(data.objectNumber) + '</span><span class="text-[10.5px] font-mono-num text-stone-500">' + (stageIdx + 1) + '/10</span></div>' +
      '        <div class="flex gap-1">' + data.stages.map(function (s, i) { return '<button type="button" data-action="set-stage" data-stage="' + S.esc(s.id) + '" title="' + S.esc(s.label) + '" class="h-1.5 flex-1 rounded-full cursor-pointer" style="background:' + (i <= stageIdx ? '#c2410c' : '#e7e5e4') + '"></button>'; }).join('') + '</div>' +
      '      </div>' +
      S.renderGroupedNav(store, { accent: 'terracotta', navStyle: 'soft' }) +
      '    </div>' +
      '    <div class="hidden lg:block pt-2.5 border-t border-stone-100"><button type="button" data-action="demo-toast" data-msg="Редактор #904 (демо)" class="tap-btn w-full h-9 rounded-lg bg-[#c2410c] hover:bg-[#9a3412] text-white text-xs font-bold cursor-pointer">Редактировать</button></div>' +
      '  </aside>' +
      '  <main class="flex-1 min-w-0 p-4 sm:p-5">' +
      '    <div class="max-w-[1380px] mx-auto space-y-4">' +
      passportBanner +
      (secondary !== null ? '<div class="surface-card p-5">' + secondary + '</div>' : summaryHtml) +
      '    </div>' +
      '  </main>' +
      '</div>'
    );
  };
})();
