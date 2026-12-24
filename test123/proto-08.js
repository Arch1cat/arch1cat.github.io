(function () {
  'use strict';

  var S = window.CRM_SHARED;
  window.CRM_PROTOS = window.CRM_PROTOS || {};

  // 08 · Teal Deal-Hub (Botanical Light + Right Workflow Dock: Deal #D-418, Prozvon & Tasks)
  window.CRM_PROTOS.p8 = function renderProto08(store) {
    var st = store.getState();
    var data = store.getData();
    var deal = store.getDeal();
    var loc = data.location;
    var photos = data.photos;
    var activePhoto = photos[st.activePhotoIdx] || photos[0];
    var safe = !!st.clientSafe;
    var opts = { dark: false, accent: 'teal', radius: 'rounded-2xl', safe: safe };
    var activeTab = safe && ['info', 'media', 'location', 'presentation'].indexOf(st.activeTab) === -1 ? 'detail' : st.activeTab;
    var secondary = activeTab === 'detail' ? null : S.renderSecondaryTab(store, Object.assign({}, opts, { activeTab: activeTab }));
    var activeDeal = st.deals[0];

    var summaryHtml =
      '<div class="space-y-4">' +
      (safe
        ? '<div data-testid="client-safe-banner" class="bg-teal-50 border border-teal-200 text-teal-950 rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold"><span class="inline-flex items-center gap-2"><i data-lucide="shield-check" class="w-4 h-4 text-[#0f766e]"></i>Режим клиента: контакты владельца и рабочие разделы скрыты.</span><button type="button" data-action="toggle-client-safe" class="font-bold text-[#0f766e] underline cursor-pointer">Вернуть режим риелтора</button></div>'
        : '') +
      '  <section class="grid grid-cols-1 xl:grid-cols-12 gap-4">' +
      '    <div class="xl:col-span-6 surface-card overflow-hidden flex flex-col">' +
      '      <div class="relative h-[195px] sm:h-[215px] bg-slate-200"><img src="' + S.esc(activePhoto.url) + '" alt="" data-action="open-lightbox" data-idx="' + st.activePhotoIdx + '" class="w-full h-full object-cover cursor-zoom-in" /><div class="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-[#0f766e] text-white text-[11px] font-bold">' + S.esc(deal.badge) + '</div><div class="absolute bottom-2.5 right-2.5 flex gap-1"><button type="button" data-action="photo-prev" class="w-7 h-7 rounded-lg bg-white/95 text-slate-900 flex items-center justify-center shadow cursor-pointer"><i data-lucide="chevron-left" class="w-3.5 h-3.5"></i></button><button type="button" data-action="photo-next" class="w-7 h-7 rounded-lg bg-white/95 text-slate-900 flex items-center justify-center shadow cursor-pointer"><i data-lucide="chevron-right" class="w-3.5 h-3.5"></i></button></div></div>' +
      '      <div class="p-2 flex gap-1.5 overflow-x-auto no-scrollbar border-t border-slate-100">' + photos.map(function (p, i) { return '<button type="button" data-action="set-photo" data-idx="' + i + '" class="shrink-0 w-12 h-8 rounded-lg overflow-hidden border-2 cursor-pointer ' + (i === st.activePhotoIdx ? 'border-[#0f766e]' : 'border-transparent opacity-60 hover:opacity-100') + '"><img src="' + S.esc(p.url) + '" alt="" class="w-full h-full object-cover" /></button>'; }).join('') + '</div>' +
      '    </div>' +
      '    <div class="xl:col-span-6 surface-card p-4 flex flex-col justify-between gap-3">' +
      '      <div class="space-y-2.5">' +
      '        <div class="flex items-center justify-between"><span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Стоимость</span>' + (!safe ? S.renderStageDropdown(store, { dark: false, align: 'right', compact: true }) : '<span class="px-2 py-0.5 rounded-full bg-teal-50 text-[#0f766e] text-[11px] font-bold">Доступно</span>') + '</div>' +
      '        <div class="flex items-baseline gap-2 flex-wrap"><span class="text-2xl font-extrabold font-mono-num text-slate-900">' + S.esc(deal.priceMain) + '</span><span class="px-2 py-0.5 rounded bg-teal-50 text-[#0f766e] text-[11px] font-mono-num font-bold">' + S.esc(deal.pricePerM2) + '</span></div>' +
      '        <div class="grid grid-cols-4 gap-2 py-2 border-y border-slate-100 text-center"><div><div class="text-sm font-extrabold font-mono-num">2</div><div class="text-[10px] text-slate-500">комн</div></div><div><div class="text-sm font-extrabold font-mono-num">64</div><div class="text-[10px] text-slate-500">м²</div></div><div><div class="text-sm font-extrabold font-mono-num">9/18</div><div class="text-[10px] text-slate-500">эт</div></div><div><div class="text-sm font-extrabold font-mono-num">2.85</div><div class="text-[10px] text-slate-500">м</div></div></div>' +
      '      </div>' +
      S.renderMarketBar(store, opts) +
      '    </div>' +
      '  </section>' +

      '  <section class="grid grid-cols-1 md:grid-cols-2 gap-4">' +
      (!safe ? '<div class="surface-card p-4">' + S.renderOwnerBlock(store, opts) + '</div>' : '<div class="surface-card p-4 space-y-2"><div class="text-[11px] font-bold uppercase tracking-wider text-[#0f766e]">Преимущества</div><p class="text-xs text-slate-600 leading-relaxed">Резервный генератор на лифты и отопление, подземный паркинг с укрытием, 6 мин пешком до м. ' + S.esc(loc.metro) + '.</p></div>') +
      '    <div class="surface-card p-4">' + S.renderAgentBlock(store, opts) + '</div>' +
      '  </section>' +

      '  <section class="surface-card p-4 space-y-2.5">' +
      '    <div class="flex flex-wrap items-center justify-between gap-2"><span class="text-xs font-extrabold text-slate-800">Локация · м. ' + S.esc(loc.metro) + '</span><div class="flex gap-2 text-[11px] font-bold text-[#0f766e]"><button type="button" data-action="set-tab" data-tab="info" class="hover:underline cursor-pointer">Об объекте</button><span>·</span><button type="button" data-action="set-tab" data-tab="media" class="hover:underline cursor-pointer">Медиа</button><span>·</span><button type="button" data-action="set-tab" data-tab="location" class="hover:underline cursor-pointer">Карта →</button></div></div>' +
      S.renderInteractiveMap(store, Object.assign({}, opts, { heightClass: 'h-40' })) +
      '  </section>' +
      '</div>';

    var workflowRail = !safe
      ? '<aside class="w-full xl:w-[300px] shrink-0 bg-white border-t xl:border-t-0 xl:border-l border-slate-200 xl:sticky xl:top-12 xl:h-[calc(100vh-48px)] xl:overflow-y-auto slim-scroll p-4 space-y-4">' +
        '  <div class="p-3.5 rounded-2xl bg-teal-50/70 border border-teal-200/80 space-y-2.5">' +
        '    <div class="flex items-center justify-between"><span class="text-[10.5px] font-extrabold uppercase tracking-wider text-[#0f766e]">Сделка #' + S.esc(activeDeal.id) + '</span><span class="text-[10.5px] font-bold text-teal-800">' + S.esc(activeDeal.pipelineSteps[activeDeal.stepIndex]) + '</span></div>' +
        '    <div class="text-xs font-extrabold text-slate-900">' + S.esc(activeDeal.title) + '</div>' +
        '    <div class="flex gap-1">' + activeDeal.pipelineSteps.map(function (_, i) { return '<span class="h-1.5 flex-1 rounded-full ' + (i <= activeDeal.stepIndex ? 'bg-[#0f766e]' : 'bg-teal-200/60') + '"></span>'; }).join('') + '</div>' +
        '    <button type="button" data-action="advance-deal" data-deal="' + S.esc(activeDeal.id) + '" class="tap-btn w-full h-8 rounded-lg bg-[#0f766e] hover:bg-[#0d625b] text-white text-[11.5px] font-bold cursor-pointer">Следующий этап →</button>' +
        '  </div>' +
        '  <div class="pt-3 border-t border-slate-100">' + S.renderCallCheckBlock(store, Object.assign({}, opts, { compact: true })) + '</div>' +
        '  <div class="pt-3 border-t border-slate-100 space-y-2">' +
        '    <div class="flex items-center justify-between"><span class="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">Задачи</span><button type="button" data-action="set-tab" data-tab="relations" class="text-[11px] font-bold text-[#0f766e] cursor-pointer">Все →</button></div>' +
        st.tasks.slice(0, 3).map(function (tk) {
          return '<button type="button" data-action="toggle-task" data-task="' + S.esc(tk.id) + '" class="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start gap-2 text-left cursor-pointer"><span class="w-4 h-4 mt-0.5 rounded border shrink-0 flex items-center justify-center ' + (tk.done ? 'bg-[#0f766e] border-[#0f766e] text-white' : 'border-slate-300 bg-white') + '">' + (tk.done ? '<i data-lucide="check" class="w-3 h-3"></i>' : '') + '</span><span class="min-w-0 flex-1"><span class="text-[11.5px] font-bold block ' + (tk.done ? 'line-through opacity-50' : 'text-slate-800') + '">' + S.esc(tk.title) + '</span><span class="text-[10.5px] text-slate-400">' + S.esc(tk.due) + '</span></span></button>';
        }).join('') +
        '  </div>' +
        '</aside>'
      : '';

    return (
      '<div class="font-onest theme-teal bg-[#f0f5f4] text-slate-900 min-h-[calc(100vh-48px)] flex flex-col lg:flex-row">' +
      '  <aside class="lg:w-[236px] shrink-0 bg-white border-b lg:border-b-0 lg:border-r border-slate-200/90 lg:sticky lg:top-12 lg:h-[calc(100vh-48px)] flex lg:flex-col justify-between p-3 gap-2 overflow-y-auto slim-scroll">' +
      '    <div class="flex lg:flex-col gap-2 w-full">' +
      '      <div class="hidden lg:block p-3 rounded-2xl bg-[#0f766e] text-white space-y-1">' +
      '        <div class="text-[10px] font-bold uppercase tracking-wider text-teal-100">Ближайший показ</div>' +
      '        <div class="text-xs font-extrabold">Завтра, 14:00 · Ирина</div>' +
      '        <div class="text-[11px] font-mono-num text-teal-100">' + S.esc(data.objectNumber) + ' · ' + S.esc(deal.priceMain) + '</div>' +
      '      </div>' +
      S.renderGroupedNav(store, { accent: 'teal', navStyle: 'soft', safe: safe, activeTab: activeTab }) +
      '    </div>' +
      '    <div class="hidden lg:block pt-2.5 border-t border-slate-100 space-y-1.5">' +
      '      <button type="button" data-action="toggle-client-safe" data-testid="client-safe-toggle" class="tap-btn w-full h-9 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer ' + (safe ? 'bg-[#0f766e] border-[#0f766e] text-white' : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50') + '"><i data-lucide="' + (safe ? 'eye' : 'eye-off') + '" class="w-3.5 h-3.5"></i><span>' + (safe ? 'Клиент: ВКЛ' : 'Режим клиента') + '</span></button>' +
      '    </div>' +
      '  </aside>' +
      '  <div class="flex-1 min-w-0 flex flex-col xl:flex-row">' +
      '    <main class="flex-1 min-w-0 p-4 sm:p-5 space-y-4">' +
      '      <header class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200/80"><div class="min-w-0 flex-1"><h1 class="text-base sm:text-lg font-extrabold text-slate-900 truncate">' + S.esc(deal.title) + '</h1><p class="text-xs text-slate-500">' + S.esc(safe ? (loc.city + ', ' + loc.district) : loc.compactAddress) + '</p></div><button type="button" data-action="toggle-client-safe" class="lg:hidden h-8 px-2.5 rounded-lg border text-xs font-bold ' + (safe ? 'bg-[#0f766e] text-white border-[#0f766e]' : 'bg-white text-slate-800 border-slate-300') + '">' + (safe ? 'Клиент: ВКЛ' : 'Клиент') + '</button></header>' +
      (secondary !== null ? '<div class="surface-card p-5">' + secondary + '</div>' : summaryHtml) +
      '    </main>' +
      workflowRail +
      '  </div>' +
      '</div>'
    );
  };
})();
