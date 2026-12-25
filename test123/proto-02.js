(function () {
  'use strict';

  var S = window.CRM_SHARED;
  var L = window.CRM_LEAD_UI;
  window.CRM_PROTOS = window.CRM_PROTOS || {};

  // 02 · Right-Hand App (Content starts from LEFT edge · Navigation Sidebar on the RIGHT edge)
  window.CRM_PROTOS.p2 = function renderProto02(store) {
    var st = store.getState();
    var opts = { dark: false, accent: 'teal', radius: 'rounded-xl' };

    if (st.entity === 'lead' && L) {
      var ld = store.getLeadData();
      var primary = ld.clients[0];
      var lSec = L.renderLeadSecondaryTab(store, opts);
      var activeDeal = st.deals[0];

      var lSummary =
        '<div class="space-y-4">' +
        L.renderLeadArchivedBanner(store) +
        '  <div class="surface-card p-4">' + L.renderLeadFunnelBar(store, opts) + '</div>' +
        '  <section class="grid grid-cols-1 xl:grid-cols-12 gap-4">' +
        '    <div class="xl:col-span-7 surface-card p-5">' + L.renderLeadBriefSummary(store, opts) + '</div>' +
        '    <div class="xl:col-span-5 surface-card p-5 flex flex-col justify-between gap-4">' +
        L.renderLeadCallBlock(store, { compact: true }) +
        '      <div class="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">' +
        '        <div><div class="text-[11px] text-slate-500">Сделка #' + S.esc(activeDeal.id) + '</div><div class="text-xs font-extrabold text-slate-900">' + S.esc(activeDeal.pipelineSteps[activeDeal.stepIndex]) + '</div></div>' +
        '        <button type="button" data-action="advance-deal" data-deal="' + S.esc(activeDeal.id) + '" class="tap-btn h-8 px-3 rounded-lg bg-[#0f766e] hover:bg-[#0d625b] text-white text-[11px] font-bold cursor-pointer">След. этап →</button>' +
        '      </div>' +
        '    </div>' +
        '  </section>' +
        '  <section class="surface-card p-4 sm:p-5">' + L.renderLeadShortlistPreview(store, opts, 3) + '</section>' +
        '  <section class="grid grid-cols-1 md:grid-cols-12 gap-4">' +
        '    <div class="md:col-span-5 surface-card p-4 space-y-4">' + L.renderLeadClientBlock(store, opts) + '<div class="pt-3 border-t border-slate-100">' + S.renderAgentBlock(store, opts) + '</div></div>' +
        '    <div class="md:col-span-7 surface-card p-4 space-y-2.5">' +
        '      <div class="flex items-center justify-between text-xs"><span class="font-extrabold text-slate-800">Карта поиска · ' + S.esc(ld.district) + '</span><button type="button" data-action="set-lead-tab" data-tab="lead_location" class="text-[11px] font-bold text-[#0f766e] hover:underline cursor-pointer">Подробнее →</button></div>' +
        L.renderLeadSearchMap(store, Object.assign({}, opts, { heightClass: 'h-48' })) +
        '    </div>' +
        '  </section>' +
        '</div>';

      return (
        '<div class="font-golos theme-teal bg-[#f2f6f5] text-slate-900 min-h-[calc(100vh-48px)] flex flex-col lg:flex-row">' +
        '  <main class="flex-1 min-w-0 order-2 lg:order-1 p-4 sm:p-5">' +
        '    <div class="max-w-[1380px] mx-auto space-y-4">' +
        '      <header class="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200/90">' +
        '        <div class="min-w-0 flex-1"><div class="text-[11px] font-bold text-[#0f766e]">Заявка ' + S.esc(ld.number) + ' · меню справа</div><h1 class="text-base sm:text-lg font-extrabold text-slate-900 truncate">' + S.esc(ld.title) + '</h1></div>' +
        '        <div class="flex items-center gap-2 shrink-0">' + L.renderLeadStageDropdown(store, { align: 'right', compact: true }) + L.renderLeadActionsMenu(store, opts) + '</div>' +
        '      </header>' +
        (lSec !== null ? '<div class="space-y-4">' + L.renderLeadArchivedBanner(store) + '<div class="surface-card p-5">' + lSec + '</div></div>' : lSummary) +
        '    </div>' +
        '  </main>' +
        '  <aside class="lg:w-[258px] shrink-0 order-1 lg:order-2 bg-white border-b lg:border-b-0 lg:border-l border-slate-200/90 lg:sticky lg:top-12 lg:h-[calc(100vh-48px)] flex lg:flex-col justify-between p-3 gap-2 overflow-y-auto slim-scroll">' +
        '    <div class="flex lg:flex-col gap-2 w-full">' +
        '      <div class="hidden lg:block space-y-2 pb-2.5 border-b border-slate-100">' +
        '        <div class="flex items-center gap-2.5"><div class="w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 text-[#0f766e] font-extrabold text-xs flex items-center justify-center shrink-0">' + S.esc(primary.initials) + '</div><div class="min-w-0"><div class="text-xs font-extrabold text-slate-900 truncate">' + S.esc(primary.name) + '</div><div class="font-mono-num text-[11px] font-bold text-[#0f766e]">' + S.esc(ld.budgetShort) + '</div></div></div>' +
        '      </div>' +
        L.renderLeadGroupedNav(store, { accent: 'teal', navStyle: 'bar' }) +
        '    </div>' +
        '    <div class="hidden lg:block pt-2.5 border-t border-slate-100 space-y-1.5">' +
        '      <button type="button" data-action="demo-toast" data-msg="Звонок клиенту ' + S.esc(primary.phone) + '" class="tap-btn w-full h-8 rounded-lg bg-teal-50 hover:bg-teal-100 border border-teal-200 text-[#0f766e] text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"><i data-lucide="phone" class="w-3.5 h-3.5"></i><span>Позвонить</span></button>' +
        '      <button type="button" data-action="set-lead-tab" data-tab="lead_matches" class="tap-btn w-full h-9 rounded-lg bg-[#0f766e] hover:bg-[#0d625b] text-white text-xs font-bold cursor-pointer">Подборка (' + st.leadMatches.length + ')</button>' +
        '    </div>' +
        '  </aside>' +
        '</div>'
      );
    }

    // ── OBJECT MODE (#904) ──
    var data = store.getData();
    var deal = store.getDeal();
    var loc = data.location;
    var photos = data.photos;
    var cover = photos[st.coverPhotoIdx || 0] || photos[0];
    var activePhoto = photos[st.activePhotoIdx] || photos[0];
    var owner = data.owners[0];
    var stage = store.getStage();
    var activeDeal = st.deals[0];
    var secondary = S.renderSecondaryTab(store, opts);

    var summaryHtml =
      '<div class="space-y-4">' +
      '  <section class="grid grid-cols-1 xl:grid-cols-12 gap-4">' +
      '    <div class="xl:col-span-5 surface-card overflow-hidden flex flex-col">' +
      '      <div class="relative h-[195px] sm:h-[215px] bg-slate-200">' +
      '        <img src="' + S.esc(activePhoto.url) + '" alt="" data-action="open-lightbox" data-idx="' + st.activePhotoIdx + '" class="w-full h-full object-cover cursor-zoom-in" />' +
      '        <div class="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-lg bg-white/95 text-slate-900 text-[11px] font-bold shadow-sm">' + S.esc(deal.badge) + '</div>' +
      '        <div class="absolute bottom-2.5 right-2.5 flex gap-1">' +
      '          <button type="button" data-action="photo-prev" class="w-7 h-7 rounded-lg bg-white/95 text-slate-900 shadow flex items-center justify-center cursor-pointer"><i data-lucide="chevron-left" class="w-3.5 h-3.5"></i></button>' +
      '          <button type="button" data-action="photo-next" class="w-7 h-7 rounded-lg bg-white/95 text-slate-900 shadow flex items-center justify-center cursor-pointer"><i data-lucide="chevron-right" class="w-3.5 h-3.5"></i></button>' +
      '        </div>' +
      '      </div>' +
      '      <div class="p-2 flex gap-1.5 overflow-x-auto no-scrollbar border-t border-slate-100">' +
      photos.map(function (p, i) { return '<button type="button" data-action="set-photo" data-idx="' + i + '" class="shrink-0 w-12 h-8 rounded-lg overflow-hidden border-2 cursor-pointer ' + (i === st.activePhotoIdx ? 'border-[#0f766e]' : 'border-transparent opacity-60 hover:opacity-100') + '"><img src="' + S.esc(p.url) + '" alt="" class="w-full h-full object-cover" /></button>'; }).join('') +
      '      </div>' +
      '      <div class="px-3 py-2.5 border-t border-slate-100">' + S.renderMarketBar(store, opts) + '</div>' +
      '    </div>' +

      '    <div class="xl:col-span-7 surface-card p-5 flex flex-col justify-between gap-4">' +
      '      <div class="space-y-3">' +
      '        <div class="flex flex-wrap items-center justify-between gap-2"><span class="text-xs font-bold text-[#0f766e]">Паспорт и финансы</span><span class="font-mono-num text-[11px] font-bold px-2 py-0.5 rounded bg-teal-50 border border-teal-200 text-[#0f766e]">' + S.esc(data.objectNumber) + ' · ' + S.esc(stage.label) + '</span></div>' +
      '        <div class="flex items-baseline gap-2.5 flex-wrap"><span class="text-3xl font-extrabold font-mono-num text-slate-900">' + S.esc(deal.priceMain) + '</span><span class="text-xs text-slate-500">' + S.esc(deal.priceSuffix) + '</span><span class="px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-mono-num font-bold">▼ ' + S.esc(deal.priceChange.pct) + '</span></div>' +
      '        <div class="flex flex-wrap gap-1.5 text-xs font-mono-num"><span class="px-2 py-0.5 rounded bg-teal-50 text-[#0f766e] font-bold">' + S.esc(deal.pricePerM2) + '</span>' + deal.conversions.map(function (c) { return '<span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700">' + S.esc(c.value) + '</span>'; }).join('') + '</div>' +
      '        <div class="grid grid-cols-4 divide-x divide-slate-200/80 py-2.5 border-y border-slate-100 text-center"><div><div class="text-lg font-extrabold font-mono-num">2</div><div class="text-[10.5px] text-slate-500">комн</div></div><div><div class="text-lg font-extrabold font-mono-num">64</div><div class="text-[10.5px] text-slate-500">м²</div></div><div><div class="text-lg font-extrabold font-mono-num">9/18</div><div class="text-[10.5px] text-slate-500">эт</div></div><div><div class="text-lg font-extrabold font-mono-num">2.85</div><div class="text-[10.5px] text-slate-500">м</div></div></div>' +
      '      </div>' +
      S.renderCallCheckBlock(store, Object.assign({}, opts, { compact: true })) +
      '    </div>' +
      '  </section>' +

      '  <section class="grid grid-cols-1 md:grid-cols-12 gap-4">' +
      '    <div class="md:col-span-7 surface-card p-4 grid grid-cols-1 sm:grid-cols-2 gap-4">' + S.renderOwnerBlock(store, opts) + '<div class="sm:border-l sm:border-slate-100 sm:pl-4 pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100">' + S.renderAgentBlock(store, opts) + '</div></div>' +
      '    <div class="md:col-span-5 surface-card p-4 flex flex-col justify-between gap-2.5">' +
      '      <div class="flex items-center justify-between"><span class="text-xs font-bold text-[#0f766e]">Сделка #' + S.esc(activeDeal.id) + '</span><span class="text-[11px] text-slate-500">Завтра 14:00</span></div>' +
      '      <div><div class="text-sm font-extrabold text-slate-900">' + S.esc(activeDeal.title) + '</div><div class="text-xs text-slate-500 mt-0.5">Этап: ' + S.esc(activeDeal.pipelineSteps[activeDeal.stepIndex]) + '</div></div>' +
      '      <div class="flex gap-2"><button type="button" data-action="advance-deal" data-deal="' + S.esc(activeDeal.id) + '" class="tap-btn flex-1 h-8 rounded-lg bg-[#0f766e] hover:bg-[#0d625b] text-white text-xs font-bold cursor-pointer">След. этап →</button><button type="button" data-action="open-lead-from-property" class="tap-btn h-8 px-3 rounded-lg border border-teal-200 bg-teal-50 text-[#0f766e] text-xs font-bold cursor-pointer">Заявка #312</button></div>' +
      '    </div>' +
      '  </section>' +

      '  <section class="surface-card p-4 space-y-2.5">' +
      '    <div class="flex flex-wrap items-center justify-between gap-2"><span class="text-xs font-extrabold text-slate-800">Локация · м. ' + S.esc(loc.metro) + ' (' + S.esc(loc.metroWalk) + ')</span><button type="button" data-action="set-tab" data-tab="location" class="text-[11px] font-bold text-[#0f766e] hover:underline cursor-pointer">Карта и аналоги ЖК →</button></div>' +
      S.renderInteractiveMap(store, Object.assign({}, opts, { heightClass: 'h-44' })) +
      '  </section>' +
      '</div>';

    return (
      '<div class="font-golos theme-teal bg-[#f2f6f5] text-slate-900 min-h-[calc(100vh-48px)] flex flex-col lg:flex-row">' +
      '  <main class="flex-1 min-w-0 order-2 lg:order-1 p-4 sm:p-5">' +
      '    <div class="max-w-[1380px] mx-auto space-y-4">' +
      '      <header class="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200/90">' +
      '        <div class="min-w-0 flex-1"><div class="text-[11px] font-bold text-[#0f766e]">Меню справа · под правую руку</div><h1 class="text-base sm:text-lg font-extrabold text-slate-900 truncate">' + S.esc(deal.title) + '</h1></div>' +
      '        <div class="flex items-center gap-2 shrink-0">' + S.renderStageDropdown(store, { dark: false, align: 'right', compact: true }) + S.renderActionsMenu(store, { dark: false }) + '</div>' +
      '      </header>' +
      (secondary !== null ? '<div class="surface-card p-5">' + secondary + '</div>' : summaryHtml) +
      '    </div>' +
      '  </main>' +

      '  <aside class="lg:w-[258px] shrink-0 order-1 lg:order-2 bg-white border-b lg:border-b-0 lg:border-l border-slate-200/90 lg:sticky lg:top-12 lg:h-[calc(100vh-48px)] flex lg:flex-col justify-between p-3 gap-2 overflow-y-auto slim-scroll">' +
      '    <div class="flex lg:flex-col gap-2 w-full">' +
      '      <div class="hidden lg:block space-y-2 pb-2 border-b border-slate-100">' +
      '        <img src="' + S.esc(cover.url) + '" alt="" class="w-full h-16 rounded-xl object-cover" />' +
      '        <div class="flex items-center justify-between"><span class="font-mono-num text-xs font-extrabold text-[#0f766e]">' + S.esc(data.objectNumber) + '</span><span class="text-xs font-mono-num font-bold text-slate-800">' + S.esc(deal.priceMain) + '</span></div>' +
      '      </div>' +
      S.renderGroupedNav(store, { accent: 'teal', navStyle: 'bar' }) +
      '    </div>' +
      '    <div class="hidden lg:block pt-2.5 border-t border-slate-100 space-y-1.5">' +
      '      <button type="button" data-action="demo-toast" data-msg="Звонок владельцу ' + S.esc(owner.phone) + '" class="tap-btn w-full h-8 rounded-lg bg-teal-50 hover:bg-teal-100 border border-teal-200 text-[#0f766e] text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"><i data-lucide="phone" class="w-3.5 h-3.5"></i><span>Позвонить</span></button>' +
      '      <button type="button" data-action="demo-toast" data-msg="Редактор #904 (демо)" class="tap-btn w-full h-9 rounded-lg bg-[#0f766e] hover:bg-[#0d625b] text-white text-xs font-bold cursor-pointer">Редактировать</button>' +
      '    </div>' +
      '  </aside>' +
      '</div>'
    );
  };
})();
