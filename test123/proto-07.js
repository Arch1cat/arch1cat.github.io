(function () {
  'use strict';

  var S = window.CRM_SHARED;
  var L = window.CRM_LEAD_UI;
  window.CRM_PROTOS = window.CRM_PROTOS || {};

  // 07 · Slim Icon-Rail (64px Icon-Only Left Rail + 4 Top Macro Tabs · Zero duplicate hero photo on Summary)
  window.CRM_PROTOS.p7 = function renderProto07(store) {
    var st = store.getState();
    var opts = { dark: false, accent: 'terracotta', radius: 'rounded-xl' };

    if (st.entity === 'lead' && L) {
      var ld = store.getLeadData();
      var lCounts = L.getLeadNavCounts(store);
      var lGroup = st.leadGroup || 'overview';
      var lSec = L.renderLeadSecondaryTab(store, opts);
      var lGroupObj = ld.navGroups[0];
      for (var li = 0; li < ld.navGroups.length; li++) {
        if (ld.navGroups[li].id === lGroup) { lGroupObj = ld.navGroups[li]; break; }
      }
      var lFlat = [];
      ld.navGroups.forEach(function (g) { g.items.forEach(function (it) { lFlat.push(it); }); });

      var lRail =
        '<aside class="hidden lg:flex w-16 shrink-0 bg-white border-r border-stone-200 sticky top-12 h-[calc(100vh-48px)] flex-col items-center justify-between py-3">' +
        '  <div class="flex flex-col items-center gap-1.5">' +
        '    <div class="w-9 h-9 rounded-xl bg-[#c2410c] text-white font-mono-num font-black text-[11px] flex items-center justify-center mb-1">312</div>' +
        lFlat.map(function (it) {
          var on = st.leadTab === it.id;
          return '<button type="button" data-action="set-lead-tab" data-tab="' + it.id + '" title="' + S.esc(it.label) + '" aria-label="' + S.esc(it.label) + '" class="w-10 h-9 rounded-xl flex items-center justify-center transition cursor-pointer ' +
            (on ? 'bg-orange-50 text-[#c2410c] border border-orange-200 shadow-sm' : 'text-stone-500 hover:bg-stone-100 hover:text-stone-900') + '"><i data-lucide="' + it.icon + '" class="w-4 h-4"></i></button>';
        }).join('') +
        '  </div>' +
        '  <button type="button" data-action="toggle-cmd-palette" title="Команды ⌘K" class="w-10 h-9 rounded-xl border border-stone-200 text-stone-600 hover:bg-stone-100 flex items-center justify-center cursor-pointer"><i data-lucide="command" class="w-4 h-4"></i></button>' +
        '</aside>';

      var lMacroBar =
        '<div class="flex flex-wrap items-center justify-between gap-2.5">' +
        '  <div class="inline-flex flex-wrap gap-1 p-1 rounded-xl bg-stone-200/70">' +
        ld.navGroups.map(function (g) {
          var on = lGroup === g.id;
          return '<button type="button" data-action="set-lead-group" data-group="' + g.id + '" class="px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition cursor-pointer ' +
            (on ? 'bg-[#c2410c] text-white shadow-sm' : 'text-stone-700 hover:bg-white/70') + '">' + S.esc(g.title || 'Сводка') + (g.items.length > 1 ? ' <span class="opacity-75 font-mono-num text-[10.5px]">' + g.items.length + '</span>' : '') + '</button>';
        }).join('') +
        '  </div>' +
        (lGroupObj.items.length > 1
          ? '<div class="flex flex-wrap gap-1.5">' +
            lGroupObj.items.map(function (it) {
              var on = st.leadTab === it.id;
              var cnt = it.countKey ? lCounts[it.countKey] : null;
              return '<button type="button" data-action="set-lead-tab" data-tab="' + it.id + '" class="h-8 px-3 rounded-lg border text-xs font-bold whitespace-nowrap transition cursor-pointer ' +
                (on ? 'bg-orange-50 border-orange-300 text-[#c2410c]' : 'bg-white border-stone-200 text-stone-600 hover:bg-stone-50') + '">' + S.esc(it.label) + (cnt != null ? ' (' + cnt + ')' : '') + '</button>';
            }).join('') +
            '</div>'
          : '') +
        '</div>';

      var lSummary =
        '<div class="space-y-4">' +
        L.renderLeadArchivedBanner(store) +
        '  <section class="surface-card p-3.5 flex flex-wrap items-center justify-between gap-3">' +
        '    <div class="min-w-0 flex-1"><div class="flex items-center gap-2"><span class="font-mono-num text-[11px] font-extrabold text-[#c2410c]">' + S.esc(ld.number) + '</span><h1 class="text-sm sm:text-base font-extrabold text-stone-900 truncate">' + S.esc(ld.title) + '</h1></div><div class="text-xs text-stone-500 mt-0.5"><strong class="font-mono-num text-stone-900">' + S.esc(ld.budgetLabel) + '</strong> · ' + S.esc(ld.clients[0].name) + ' · ' + S.esc(ld.district) + '</div></div>' +
        '    <div class="flex items-center gap-1.5 shrink-0">' + L.renderLeadStageDropdown(store, { align: 'right', compact: true }) + L.renderLeadActionsMenu(store, opts) + '</div>' +
        '  </section>' +
        '  <section class="surface-card p-3.5">' + L.renderLeadFunnelBar(store, opts) + '</section>' +
        '  <div class="grid grid-cols-1 xl:grid-cols-12 gap-4">' +
        '    <div class="xl:col-span-7 surface-card p-5">' + L.renderLeadBriefSummary(store, opts) + '</div>' +
        '    <div class="xl:col-span-5 surface-card p-5 space-y-4">' + L.renderLeadCallBlock(store, { compact: true }) + '<div class="pt-3 border-t border-stone-100">' + L.renderLeadClientBlock(store, opts) + '</div></div>' +
        '  </div>' +
        '  <section class="surface-card p-4 sm:p-5">' + L.renderLeadShortlistPreview(store, opts, 3) + '</section>' +
        '</div>';

      return (
        '<div class="font-golos theme-terracotta bg-[#f5f5f4] text-stone-900 min-h-[calc(100vh-48px)] flex flex-row">' +
        lRail +
        '  <main class="flex-1 min-w-0 p-4 sm:p-5">' +
        '    <div class="max-w-[1400px] mx-auto space-y-3.5">' +
        lMacroBar +
        (lSec !== null ? '<div class="space-y-4">' + L.renderLeadArchivedBanner(store) + '<div class="surface-card p-5 sm:p-6">' + lSec + '</div></div>' : lSummary) +
        '    </div>' +
        '  </main>' +
        '</div>'
      );
    }

    // ── OBJECT MODE (#904) — Eliminated duplicate hero photo on Summary! ──
    var data = store.getData();
    var deal = store.getDeal();
    var loc = data.location;
    var photos = data.photos;
    var cover = photos[st.coverPhotoIdx || 0] || photos[0];
    var activePhoto = photos[st.activePhotoIdx] || photos[0];
    var counts = S.getNavCounts(store);
    var curGroup = st.p5Group || 'overview';
    var secondary = S.renderSecondaryTab(store, opts);
    var activeDeal = st.deals[0];

    var activeGroupObj = data.navGroups[0];
    for (var i = 0; i < data.navGroups.length; i++) {
      if (data.navGroups[i].id === curGroup) { activeGroupObj = data.navGroups[i]; break; }
    }

    var allFlat = [];
    data.navGroups.forEach(function (g) { g.items.forEach(function (it) { allFlat.push(it); }); });

    var iconRail =
      '<aside class="hidden lg:flex w-16 shrink-0 bg-white border-r border-stone-200 sticky top-12 h-[calc(100vh-48px)] flex-col items-center justify-between py-3">' +
      '  <div class="flex flex-col items-center gap-1.5">' +
      '    <div class="w-9 h-9 rounded-xl bg-[#c2410c] text-white font-mono-num font-black text-[11px] flex items-center justify-center mb-1">904</div>' +
      allFlat.map(function (it) {
        var on = st.activeTab === it.id;
        return '<button type="button" data-action="set-tab" data-tab="' + it.id + '" title="' + S.esc(it.label) + '" aria-label="' + S.esc(it.label) + '" class="w-10 h-9 rounded-xl flex items-center justify-center transition cursor-pointer ' +
          (on ? 'bg-orange-50 text-[#c2410c] border border-orange-200 shadow-sm' : 'text-stone-500 hover:bg-stone-100 hover:text-stone-900') + '"><i data-lucide="' + it.icon + '" class="w-4 h-4"></i></button>';
      }).join('') +
      '  </div>' +
      '  <button type="button" data-action="toggle-cmd-palette" title="Команды ⌘K" class="w-10 h-9 rounded-xl border border-stone-200 text-stone-600 hover:bg-stone-100 flex items-center justify-center cursor-pointer"><i data-lucide="command" class="w-4 h-4"></i></button>' +
      '</aside>';

    var macroTopBar =
      '<div class="flex flex-wrap items-center justify-between gap-2.5">' +
      '  <div class="inline-flex flex-wrap gap-1 p-1 rounded-xl bg-stone-200/70">' +
      data.navGroups.map(function (g) {
        var on = curGroup === g.id;
        var label = g.title || 'Сводка';
        return '<button type="button" data-action="set-p5-group" data-group="' + g.id + '" class="px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition cursor-pointer ' +
          (on ? 'bg-[#c2410c] text-white shadow-sm' : 'text-stone-700 hover:bg-white/70') + '">' + S.esc(label) + (g.items.length > 1 ? ' <span class="opacity-75 font-mono-num text-[10.5px]">' + g.items.length + '</span>' : '') + '</button>';
      }).join('') +
      '  </div>' +
      (activeGroupObj.items.length > 1
        ? '<div class="flex flex-wrap gap-1.5">' +
          activeGroupObj.items.map(function (it) {
            var on = st.activeTab === it.id;
            var cnt = it.countKey ? counts[it.countKey] : null;
            return '<button type="button" data-action="set-tab" data-tab="' + it.id + '" class="h-8 px-3 rounded-lg border text-xs font-bold whitespace-nowrap transition cursor-pointer ' +
              (on ? 'bg-orange-50 border-orange-300 text-[#c2410c]' : 'bg-white border-stone-200 text-stone-600 hover:bg-stone-50') + '">' + S.esc(it.label) + (cnt != null ? ' (' + cnt + ')' : '') + '</button>';
          }).join('') +
          '</div>'
        : '') +
      '</div>';

    var showThumbInBanner = secondary !== null;
    var passportBanner =
      '<section class="surface-card p-3 flex flex-col md:flex-row md:items-center justify-between gap-3">' +
      '  <div class="flex items-center gap-3 min-w-0 flex-1">' +
      (showThumbInBanner
        ? '    <button type="button" data-action="open-lightbox" data-idx="' + (st.coverPhotoIdx || 0) + '" class="relative w-20 h-14 rounded-xl overflow-hidden bg-stone-200 shrink-0 cursor-zoom-in"><img src="' + S.esc(cover.url) + '" alt="" class="w-full h-full object-cover" /></button>'
        : '') +
      '    <div class="min-w-0 space-y-0.5">' +
      '      <div class="flex flex-wrap items-center gap-2"><span class="font-mono-num text-[11px] font-extrabold text-[#c2410c]">' + S.esc(data.objectNumber) + '</span><span class="text-xs sm:text-sm font-extrabold text-stone-900 truncate">' + S.esc(deal.title) + '</span></div>' +
      '      <div class="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-mono-num text-stone-600"><strong class="text-stone-900 text-sm">' + S.esc(deal.priceMain) + '</strong><span>·</span><span>2к · 64 м² · 9/18 эт</span><span>·</span><span class="text-emerald-700 font-bold">' + data.marketBenchmark.deltaPct + '% рынок</span></div>' +
      '    </div>' +
      '  </div>' +
      '  <div class="flex flex-wrap items-center gap-1.5 shrink-0">' +
      S.renderStageDropdown(store, { dark: false, align: 'right', compact: true }) +
      '    <button type="button" data-action="call-reached" class="tap-btn h-8 px-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-bold cursor-pointer">Дозвон</button>' +
      '    <button type="button" data-action="call-missed" class="tap-btn h-8 px-2.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-bold cursor-pointer">Недозвон</button>' +
      S.renderActionsMenu(store, { dark: false }) +
      '  </div>' +
      '</section>';

    var summaryHtml =
      '<div class="grid grid-cols-1 xl:grid-cols-12 gap-4">' +
      '  <div class="xl:col-span-5 surface-card overflow-hidden flex flex-col">' +
      '    <div class="relative h-[200px] sm:h-[220px] bg-stone-200"><img src="' + S.esc(activePhoto.url) + '" alt="" data-action="open-lightbox" data-idx="' + st.activePhotoIdx + '" class="w-full h-full object-cover cursor-zoom-in" /><div class="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between text-white text-xs"><span class="px-2 py-0.5 rounded bg-stone-950/70 truncate">' + S.esc(activePhoto.caption) + '</span><span class="px-2 py-0.5 rounded bg-stone-950/70 font-mono-num font-bold">' + (st.activePhotoIdx + 1) + '/' + photos.length + '</span></div></div>' +
      '    <div class="p-2 flex gap-1.5 overflow-x-auto no-scrollbar border-t border-stone-100">' + photos.map(function (p, i) { return '<button type="button" data-action="set-photo" data-idx="' + i + '" class="shrink-0 w-12 h-8 rounded-lg overflow-hidden border-2 cursor-pointer ' + (i === st.activePhotoIdx ? 'border-[#c2410c]' : 'border-transparent opacity-60 hover:opacity-100') + '"><img src="' + S.esc(p.url) + '" alt="" class="w-full h-full object-cover" /></button>'; }).join('') + '</div>' +
      '    <div class="px-3 py-2.5 border-t border-stone-100">' + S.renderMarketBar(store, opts) + '</div>' +
      '  </div>' +
      '  <div class="xl:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-4">' +
      '    <div class="surface-card p-4">' + S.renderOwnerBlock(store, opts) + '</div>' +
      '    <div class="surface-card p-4">' + S.renderAgentBlock(store, opts) + '</div>' +
      '    <div class="surface-card p-4 space-y-2.5">' +
      '      <div class="flex items-center justify-between"><span class="text-xs font-bold text-[#c2410c]">Сделка #' + S.esc(activeDeal.id) + '</span><button type="button" data-action="set-tab" data-tab="relations" class="text-[11px] font-bold text-stone-600 cursor-pointer">Связи →</button></div>' +
      '      <div class="text-sm font-extrabold text-stone-900">' + S.esc(activeDeal.title) + '</div>' +
      '      <div class="flex gap-1">' + activeDeal.pipelineSteps.map(function (_, i) { return '<span class="h-1.5 flex-1 rounded-full ' + (i <= activeDeal.stepIndex ? 'bg-[#c2410c]' : 'bg-stone-200') + '"></span>'; }).join('') + '</div>' +
      '    </div>' +
      '    <div class="surface-card p-4 space-y-2">' +
      '      <div class="flex items-center justify-between"><span class="text-xs font-bold text-stone-500">Топ заявки</span><button type="button" data-action="open-lead-from-property" class="text-[11px] font-bold text-[#c2410c] cursor-pointer">Заявка #312 →</button></div>' +
      st.leads.slice(0, 2).map(function (l) {
        return '<div class="flex items-center gap-2.5">' + S.renderMatchRing(l.match, opts) + '<div class="min-w-0 flex-1"><div class="text-xs font-extrabold truncate">' + S.esc(l.name) + '</div><div class="text-[10.5px] text-stone-500 truncate">' + S.esc(l.status) + '</div></div></div>';
      }).join('') +
      '    </div>' +
      '  </div>' +
      '  <div class="xl:col-span-12 surface-card p-4 space-y-2">' +
      '    <div class="flex items-center justify-between text-xs"><span class="font-bold text-stone-800">Локация · м. ' + S.esc(loc.metro) + '</span><button type="button" data-action="set-tab" data-tab="location" class="text-[11px] font-bold text-[#c2410c] cursor-pointer">Карта и аналоги →</button></div>' +
      S.renderInteractiveMap(store, Object.assign({}, opts, { heightClass: 'h-44' })) +
      '  </div>' +
      '</div>';

    return (
      '<div class="font-golos theme-terracotta bg-[#f5f5f4] text-stone-900 min-h-[calc(100vh-48px)] flex flex-row">' +
      iconRail +
      '  <main class="flex-1 min-w-0 p-4 sm:p-5">' +
      '    <div class="max-w-[1400px] mx-auto space-y-3.5">' +
      macroTopBar +
      passportBanner +
      (secondary !== null ? '<div class="surface-card p-5 sm:p-6">' + secondary + '</div>' : summaryHtml) +
      '    </div>' +
      '  </main>' +
      '</div>'
    );
  };
})();
