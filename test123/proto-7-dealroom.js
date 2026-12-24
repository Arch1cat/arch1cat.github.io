(function () {
  'use strict';

  var S = window.CRM_SHARED;
  window.CRM_PROTOS = window.CRM_PROTOS || {};

  window.CRM_PROTOS.p7 = function renderProto7(store) {
    var st = store.getState();
    var data = store.getData();
    var deal = store.getDeal();
    var loc = data.location;
    var photos = data.photos;
    var stageIdx = store.getStageIndex();
    var owner = data.owners[0];
    var agent = store.getAgent();
    var opts = { dark: false, accent: 'emerald', radius: 'rounded-xl' };
    var leftTab = st.p7LeftTab || 'relations';

    var chevronStages = data.stages.slice(0, 7);
    var chevronHtml =
      '<div class="flex items-center gap-0.5 overflow-x-auto no-scrollbar">' +
      chevronStages.map(function (s, i) {
        var cur = s.id === st.stageId;
        var past = i < stageIdx;
        return '<button type="button" data-action="set-stage" data-stage="' + S.esc(s.id) + '" class="chevron-step h-8 px-4 text-[11px] font-bold whitespace-nowrap shrink-0 transition cursor-pointer" style="background:' + (cur ? '#047857' : past ? '#d1fae5' : '#e2e8f0') + ';color:' + (cur ? '#ffffff' : past ? '#065f46' : '#475569') + '">' + S.esc(s.label) + '</button>';
      }).join('') +
      '</div>';

    var leftBody = '';
    if (leftTab === 'detail') {
      leftBody =
        '<div class="space-y-6">' +
        '  <div class="grid grid-cols-3 sm:grid-cols-6 gap-2">' + photos.map(function (p, i) { return '<button type="button" data-action="open-lightbox" data-idx="' + i + '" class="aspect-[4/3] rounded-lg overflow-hidden cursor-zoom-in"><img src="' + S.esc(p.url) + '" alt="" class="w-full h-full object-cover" /></button>'; }).join('') + '</div>' +
        '  <p class="text-[13.5px] leading-relaxed text-slate-700">' + S.esc(deal.description) + '</p>' +
        S.renderInteractiveMap(store, Object.assign({}, opts, { heightClass: 'h-56' })) +
        S.renderSpecsGroups(store, Object.assign({}, opts, { flat: true })) +
        S.renderAmenitiesBlock(store, opts) +
        S.renderAuditFooter(store, opts) +
        '</div>';
    } else if (leftTab === 'presentation') {
      leftBody = S.renderPresentationTab(store, opts);
    } else if (leftTab === 'ads') {
      leftBody = S.renderAdsTab(store, opts);
    } else if (leftTab === 'access') {
      leftBody = S.renderAccessTab(store, opts);
    } else {
      leftBody = S.renderRelationsTab(store, opts);
    }

    var leftTabs = [
      { id: 'relations', label: 'Связи и воронка', icon: 'link-2' },
      { id: 'detail', label: 'Паспорт объекта', icon: 'file-text' },
      { id: 'presentation', label: 'Презентация', icon: 'presentation' },
      { id: 'ads', label: 'Реклама', icon: 'megaphone' },
      { id: 'access', label: 'Доступ', icon: 'shield' }
    ];

    return (
      '<div class="font-manrope theme-emerald bg-[#f3f5f8] text-slate-900 min-h-[calc(100vh-48px)] pb-14">' +
      '  <div class="max-w-[1480px] mx-auto px-4 sm:px-6 pt-4 space-y-4">' +
      '    <div class="bg-white rounded-2xl border border-slate-200 p-4 space-y-3 shadow-[0_2px_10px_-6px_rgba(15,23,42,0.08)]">' +
      '      <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">' +
      '        <div class="flex items-start gap-3.5 min-w-0">' +
      '          <img src="' + S.esc(photos[0].url) + '" alt="" data-action="open-lightbox" data-idx="0" class="w-28 h-20 rounded-xl object-cover shrink-0 cursor-zoom-in bg-slate-200" />' +
      '          <div class="min-w-0 space-y-1">' +
      '            <div class="flex flex-wrap items-center gap-2"><span class="font-mono-num text-[11px] font-bold px-1.5 py-0.5 rounded bg-emerald-50 text-[#047857] border border-emerald-200">' + S.esc(data.objectNumber) + '</span><span class="text-[11px] font-semibold text-slate-500">На этапе ' + data.marketBenchmark.stageDays + ' дн · Deal Room</span></div>' +
      '            <h1 class="text-sm sm:text-base font-extrabold text-slate-900 leading-snug">' + S.esc(deal.title) + '</h1>' +
      '            <div class="text-xs text-slate-500 flex flex-wrap items-center gap-x-3 gap-y-0.5"><span class="font-semibold text-slate-800">' + S.esc(deal.priceMain) + '</span><span>' + S.esc(deal.pricePerM2) + '</span><span>2 комн · 64 м² · 9/18</span><span>м. ' + S.esc(loc.metro) + '</span></div>' +
      '          </div>' +
      '        </div>' +
      '        <div class="flex flex-wrap items-center gap-3 shrink-0">' +
      '          <div class="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-3">' +
      '            <div><div class="text-[10px] font-bold uppercase text-slate-400">Владелец</div><div class="text-xs font-extrabold text-slate-900">' + S.esc(owner.name) + '</div><div class="text-[11px] font-mono-num text-slate-600">' + S.esc(owner.phone) + '</div></div>' +
      S.renderMessengerIcons(owner.phone, { dark: false }) +
      '          </div>' +
      '          <div class="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200"><div class="text-[10px] font-bold uppercase text-slate-400">Агент</div><div class="text-xs font-extrabold text-slate-900">' + S.esc(agent.name) + '</div><div class="text-[11px] text-emerald-700 font-bold">Активен</div></div>' +
      S.renderActionsMenu(store, { dark: false }) +
      '        </div>' +
      '      </div>' +
      '      <div class="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">' +
      chevronHtml +
      '        <button type="button" data-action="copy-link" class="h-8 px-3 rounded-lg bg-[#047857] hover:bg-[#065f46] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shrink-0"><i data-lucide="link-2" class="w-3.5 h-3.5"></i><span>Ссылка</span></button>' +
      '      </div>' +
      '    </div>' +

      '    <div class="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">' +
      '      <section class="xl:col-span-7 bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-[0_2px_10px_-6px_rgba(15,23,42,0.08)]">' +
      '        <nav class="flex items-center gap-1 px-4 border-b border-slate-200 overflow-x-auto no-scrollbar">' +
      leftTabs.map(function (tb) {
        var on = leftTab === tb.id;
        return '<button type="button" data-action="set-p7-left-tab" data-tab="' + tb.id + '" class="relative h-11 px-3 inline-flex items-center gap-1.5 text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer ' + (on ? 'text-[#047857]' : 'text-slate-500 hover:text-slate-900') + '"><i data-lucide="' + tb.icon + '" class="w-3.5 h-3.5"></i><span>' + tb.label + '</span>' + (on ? '<span class="absolute bottom-0 left-2 right-2 h-0.5 bg-[#047857]"></span>' : '') + '</button>';
      }).join('') +
      '        </nav>' +
      '        <div class="p-4 sm:p-5">' + leftBody + '</div>' +
      '      </section>' +

      '      <aside class="xl:col-span-5 space-y-4 xl:sticky xl:top-[116px]">' +
      '        <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-[0_2px_10px_-6px_rgba(15,23,42,0.08)]">' + S.renderCallCheckBlock(store, opts) + '</div>' +
      '        <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-[0_2px_10px_-6px_rgba(15,23,42,0.08)] space-y-3">' +
      '          <div class="flex items-center justify-between"><h3 class="text-xs font-extrabold uppercase tracking-wider text-slate-700 flex items-center gap-1.5"><i data-lucide="message-circle" class="w-4 h-4 text-[#047857]"></i>Лента и входящие (' + st.feed.length + ')</h3><span class="text-[11px] font-bold text-emerald-700">Live</span></div>' +
      S.renderFeedTab(store, opts) +
      '        </div>' +
      '      </aside>' +
      '    </div>' +
      '  </div>' +
      '</div>'
    );
  };
})();
