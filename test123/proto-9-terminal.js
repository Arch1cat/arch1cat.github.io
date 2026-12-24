(function () {
  'use strict';

  var S = window.CRM_SHARED;
  window.CRM_PROTOS = window.CRM_PROTOS || {};

  window.CRM_PROTOS.p9 = function renderProto9(store) {
    var st = store.getState();
    var data = store.getData();
    var deal = store.getDeal();
    var loc = data.location;
    var photos = data.photos;
    var activePhoto = photos[st.activePhotoIdx] || photos[0];
    var owner = data.owners[0];
    var agent = store.getAgent();
    var stage = store.getStage();
    var openTasks = st.tasks.filter(function (t) { return !t.done; }).length;
    var opts = { dark: false, accent: 'steel', radius: 'rounded' };
    var p9Tab = st.p9Tab || 'terminal';

    var specGroups = data.getSpecGroups(st.dealMode);

    var terminalGrid =
      '<div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-12 gap-2.5">' +
      '  <div class="xl:col-span-3 space-y-2.5">' +
      '    <div class="terminal-cell p-2 space-y-2">' +
      '      <div class="relative aspect-[4/3] bg-slate-200 overflow-hidden rounded-sm"><img src="' + S.esc(activePhoto.url) + '" alt="" data-action="open-lightbox" data-idx="' + st.activePhotoIdx + '" class="w-full h-full object-cover cursor-zoom-in" /><span class="absolute top-1.5 left-1.5 px-1.5 py-0.5 bg-slate-950/80 text-white text-[10px] font-mono-num font-bold">' + (st.activePhotoIdx + 1) + '/' + photos.length + '</span></div>' +
      '      <div class="grid grid-cols-6 gap-1">' + photos.map(function (p, i) { return '<button type="button" data-action="set-photo" data-idx="' + i + '" class="aspect-[4/3] overflow-hidden border cursor-pointer ' + (i === st.activePhotoIdx ? 'border-[#0369a1]' : 'border-transparent opacity-65') + '"><img src="' + S.esc(p.url) + '" alt="" class="w-full h-full object-cover" /></button>'; }).join('') + '</div>' +
      '    </div>' +
      '    <div class="terminal-cell p-2.5 space-y-2">' +
      '      <div class="text-[10px] font-mono-num font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200 pb-1">PRICE / BENCHMARK</div>' +
      '      <div class="flex items-baseline justify-between"><span class="font-mono-num text-lg font-extrabold text-slate-900">' + S.esc(deal.priceMain) + '</span><span class="font-mono-num text-[10.5px] font-bold text-emerald-700">▼ ' + S.esc(deal.priceChange.pct) + '</span></div>' +
      '      <div class="grid grid-cols-2 gap-1 text-[10.5px] font-mono-num">' + deal.conversions.map(function (c) { return '<div class="px-1.5 py-1 bg-slate-50 border border-slate-200"><strong>' + S.esc(c.code) + '</strong> ' + S.esc(c.value) + '</div>'; }).join('') + '</div>' +
      S.renderMarketBar(store, opts) +
      '    </div>' +
      '    <div class="terminal-cell p-2.5">' + S.renderViewsWidget(store, opts) + '</div>' +
      '  </div>' +

      '  <div class="xl:col-span-3 space-y-2.5">' +
      '    <div class="terminal-cell p-2.5 space-y-2">' +
      '      <div class="text-[10px] font-mono-num font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200 pb-1">SPECS MATRIX</div>' +
      specGroups.map(function (g) {
        return '<div class="space-y-0.5"><div class="text-[10px] font-bold uppercase text-[#0369a1] pt-1">' + S.esc(g.title) + '</div>' +
          '<dl class="divide-y divide-slate-100">' + g.items.slice(0, 5).map(function (it) { return '<div class="flex justify-between gap-2 py-0.5 text-[11px]"><dt class="text-slate-500 truncate">' + S.esc(it.label) + '</dt><dd class="font-mono-num font-semibold text-slate-900 text-right truncate">' + S.esc(it.val) + '</dd></div>'; }).join('') + '</dl></div>';
      }).join('') +
      '    </div>' +
      '    <div class="terminal-cell p-2.5 space-y-2">' +
      '      <div class="text-[10px] font-mono-num font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200 pb-1">GEO / MAP</div>' +
      '      <div class="text-[11px] font-semibold text-slate-800">' + S.esc(loc.shortAddress) + '</div>' +
      S.renderInteractiveMap(store, Object.assign({}, opts, { heightClass: 'h-36' })) +
      '    </div>' +
      '  </div>' +

      '  <div class="xl:col-span-3 space-y-2.5">' +
      '    <div class="terminal-cell p-2.5 space-y-2">' +
      '      <div class="text-[10px] font-mono-num font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200 pb-1">OWNER & CALL CHECK</div>' +
      '      <div class="flex items-center justify-between gap-1"><div><div class="text-xs font-extrabold">' + S.esc(owner.name) + '</div><div class="font-mono-num text-[11px] font-bold text-slate-700">' + S.esc(owner.phone) + '</div></div>' + S.renderMessengerIcons(owner.phone, { dark: false }) + '</div>' +
      '      <div class="pt-2 border-t border-slate-200">' + S.renderCallCheckBlock(store, Object.assign({}, opts, { compact: true })) + '</div>' +
      '    </div>' +
      '    <div class="terminal-cell p-2.5 space-y-2">' +
      '      <div class="flex items-center justify-between border-b border-slate-200 pb-1"><span class="text-[10px] font-mono-num font-bold uppercase tracking-wider text-slate-500">MATCHED LEADS (' + st.leads.length + ')</span><button type="button" data-action="set-p9-tab" data-tab="relations" class="text-[10px] font-bold text-[#0369a1] cursor-pointer">ALL →</button></div>' +
      st.leads.map(function (l) {
        return '<div class="p-2 bg-slate-50 border border-slate-200 space-y-1.5">' +
          '<div class="flex items-center justify-between gap-1"><span class="text-[11.5px] font-bold truncate">' + S.esc(l.name) + '</span><span class="font-mono-num text-[10.5px] font-extrabold text-emerald-700">' + l.match + '%</span></div>' +
          '<div class="flex items-center justify-between text-[10.5px] text-slate-500 font-mono-num"><span>' + S.esc(st.dealMode === 'sale' ? l.budgetSale : l.budget) + '</span><span>' + S.esc(l.status) + '</span></div>' +
          '<div class="flex gap-1"><button type="button" data-action="send-lead-pres" data-lead="' + S.esc(l.id) + '" class="flex-1 h-6 bg-white border border-slate-300 text-[10px] font-bold cursor-pointer">PDF</button><button type="button" data-action="schedule-lead-showing" data-lead="' + S.esc(l.id) + '" class="flex-1 h-6 bg-[#0369a1] text-white text-[10px] font-bold cursor-pointer">ПОКАЗ</button></div></div>';
      }).join('') +
      '    </div>' +
      '    <div class="terminal-cell p-2.5">' + S.renderAgentBlock(store, opts) + '</div>' +
      '  </div>' +

      '  <div class="xl:col-span-3 space-y-2.5">' +
      '    <div class="terminal-cell p-2.5 space-y-2">' +
      '      <div class="flex items-center justify-between border-b border-slate-200 pb-1"><span class="text-[10px] font-mono-num font-bold uppercase tracking-wider text-slate-500">LIVE FEED (' + st.feed.length + ')</span><button type="button" data-action="set-p9-tab" data-tab="feed" class="text-[10px] font-bold text-[#0369a1] cursor-pointer">FULL →</button></div>' +
      '      <form data-action="submit-comment" class="flex gap-1"><textarea name="comment" rows="1" placeholder="Быстрая заметка…" class="flex-1 h-7 rounded px-2 py-1 text-[11px] border border-slate-300 resize-none">' + S.esc(st.commentDraft) + '</textarea><button type="submit" class="h-7 px-2.5 bg-[#0369a1] text-white text-[10.5px] font-bold cursor-pointer">OK</button></form>' +
      '      <div class="divide-y divide-slate-100 max-h-60 overflow-y-auto slim-scroll">' +
      st.feed.slice(0, 6).map(function (ev) {
        return '<div class="py-1.5 space-y-0.5"><div class="flex justify-between gap-1 text-[10.5px]"><strong class="truncate text-slate-900">' + S.esc(ev.title) + '</strong><span class="font-mono-num text-slate-400 shrink-0">' + S.esc(ev.time) + '</span></div><div class="text-[10.5px] text-slate-600 line-clamp-2">' + S.esc(ev.desc) + '</div></div>';
      }).join('') +
      '      </div>' +
      '    </div>' +
      '    <div class="terminal-cell p-2.5 space-y-1.5">' +
      '      <div class="text-[10px] font-mono-num font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200 pb-1">TASKS (' + openTasks + ')</div>' +
      st.tasks.map(function (tk) {
        return '<button type="button" data-action="toggle-task" data-task="' + S.esc(tk.id) + '" class="w-full flex items-start gap-1.5 text-left py-1 text-[11px] cursor-pointer"><span class="w-3.5 h-3.5 mt-0.5 border shrink-0 flex items-center justify-center ' + (tk.done ? 'bg-emerald-600 border-emerald-600 text-white' : 'border-slate-400') + '">' + (tk.done ? '<i data-lucide="check" class="w-2.5 h-2.5"></i>' : '') + '</span><span class="' + (tk.done ? 'line-through opacity-50' : 'font-semibold') + '">' + S.esc(tk.title) + '</span></button>';
      }).join('') +
      '    </div>' +
      '    <div class="terminal-cell p-2.5 space-y-1.5">' +
      '      <div class="text-[10px] font-mono-num font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200 pb-1">SYNDICATION</div>' +
      '      <div class="grid grid-cols-2 gap-1 text-[10.5px] font-mono-num">' + st.ads.map(function (a) { return '<button type="button" data-action="toggle-ad" data-ad="' + S.esc(a.id) + '" class="px-1.5 py-1 border text-left flex items-center justify-between cursor-pointer ' + (a.enabled ? 'bg-emerald-50 border-emerald-300 text-emerald-800' : 'bg-slate-50 border-slate-200 text-slate-500') + '"><span>' + S.esc(a.id.toUpperCase()) + '</span><strong>' + (a.enabled ? 'ON' : 'OFF') + '</strong></button>'; }).join('') + '</div>' +
      '    </div>' +
      '  </div>' +
      '</div>';

    var bodyHtml = p9Tab === 'terminal' ? terminalGrid :
      '<div class="terminal-cell p-4 sm:p-5">' +
      (p9Tab === 'relations' ? S.renderRelationsTab(store, opts) :
       p9Tab === 'feed' ? S.renderFeedTab(store, opts) :
       p9Tab === 'presentation' ? S.renderPresentationTab(store, opts) :
       p9Tab === 'ads' ? S.renderAdsTab(store, opts) :
       S.renderAccessTab(store, opts)) +
      '</div>';

    return (
      '<div class="font-jakarta theme-steel bg-[#eef2f6] text-slate-900 min-h-[calc(100vh-48px)] pb-12">' +
      '  <div class="bg-[#090d16] text-slate-100 border-b border-slate-800 px-3 sm:px-4 py-2 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono-num">' +
      '    <div class="flex flex-wrap items-center gap-3">' +
      '      <span class="px-1.5 py-0.5 bg-[#0369a1] text-white font-bold">' + S.esc(data.objectNumber) + '</span>' +
      '      <span class="font-bold text-white truncate max-w-[260px] font-jakarta">' + S.esc(deal.title) + '</span>' +
      '      <span class="text-slate-600 hidden sm:inline">|</span>' +
      '      <span class="font-bold text-white">' + S.esc(deal.priceMain) + '</span>' +
      '      <span class="text-emerald-400">' + data.marketBenchmark.deltaPct + '% vs MKT</span>' +
      '      <span class="text-slate-400 hidden md:inline">VIEWS 30D: <strong class="text-white">' + data.views.views30d + '</strong></span>' +
      '      <span class="text-slate-400 hidden md:inline">LEADS: <strong class="text-sky-400">' + st.leads.length + '</strong></span>' +
      '      <span class="inline-flex items-center gap-1"><span class="w-1.5 h-1.5 rounded-full" style="background:' + stage.color + '"></span>' + S.esc(stage.label.toUpperCase()) + '</span>' +
      '    </div>' +
      '    <div class="flex items-center gap-1.5">' + S.renderStageDropdown(store, { dark: true, align: 'right', compact: true }) + '</div>' +
      '  </div>' +

      '  <div class="bg-white border-b border-slate-300 px-3 sm:px-4 flex items-center gap-1 overflow-x-auto no-scrollbar">' +
      [{ id: 'terminal', l: 'Терминал (всё сразу)', ic: 'grid-2x2' }, { id: 'relations', l: 'Связи', ic: 'link-2' }, { id: 'feed', l: 'Лента', ic: 'activity' }, { id: 'presentation', l: 'PDF', ic: 'presentation' }, { id: 'ads', l: 'Реклама', ic: 'megaphone' }, { id: 'access', l: 'Доступ', ic: 'shield' }].map(function (tb) {
        var on = p9Tab === tb.id;
        return '<button type="button" data-action="set-p9-tab" data-tab="' + tb.id + '" class="h-9 px-3 text-[11.5px] font-bold whitespace-nowrap border-b-2 inline-flex items-center gap-1.5 cursor-pointer ' + (on ? 'border-[#0369a1] text-[#0369a1]' : 'border-transparent text-slate-600 hover:text-slate-900') + '"><i data-lucide="' + tb.ic + '" class="w-3.5 h-3.5"></i><span>' + tb.l + '</span></button>';
      }).join('') +
      '  </div>' +

      '  <div class="p-2.5 sm:p-3">' + bodyHtml + '</div>' +
      '</div>'
    );
  };
})();
