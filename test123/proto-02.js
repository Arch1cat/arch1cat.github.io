(function () {
  'use strict';

  var S = window.CRM_SHARED;
  window.CRM_PROTOS = window.CRM_PROTOS || {};

  // 02 · Linear Light (Ultra-Clean Hairline SaaS + Right Property Inspector)
  window.CRM_PROTOS.p2 = function renderProto02(store) {
    var st = store.getState();
    var data = store.getData();
    var deal = store.getDeal();
    var loc = data.location;
    var photos = data.photos;
    var cover = photos[st.coverPhotoIdx || 0] || photos[0];
    var activePhoto = photos[st.activePhotoIdx] || photos[0];
    var ag = store.getAgent();
    var opts = { dark: false, accent: 'emerald', radius: 'rounded-xl' };
    var secondary = S.renderSecondaryTab(store, opts);

    var summaryHtml =
      '<div class="space-y-4">' +
      '  <section class="grid grid-cols-1 xl:grid-cols-12 gap-4">' +
      '    <div class="xl:col-span-6 linear-pane overflow-hidden flex flex-col">' +
      '      <div class="relative h-[195px] sm:h-[215px] bg-slate-100">' +
      '        <img src="' + S.esc(activePhoto.url) + '" alt="" data-action="open-lightbox" data-idx="' + st.activePhotoIdx + '" class="w-full h-full object-cover cursor-zoom-in" />' +
      '        <div class="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-white/95 text-slate-900 text-[10.5px] font-bold border border-slate-200">' + S.esc(deal.badge) + '</div>' +
      '        <div class="absolute bottom-2.5 right-2.5 flex gap-1">' +
      '          <button type="button" data-action="photo-prev" class="w-7 h-7 rounded bg-white/95 text-slate-900 border border-slate-200 flex items-center justify-center cursor-pointer"><i data-lucide="chevron-left" class="w-3.5 h-3.5"></i></button>' +
      '          <button type="button" data-action="photo-next" class="w-7 h-7 rounded bg-white/95 text-slate-900 border border-slate-200 flex items-center justify-center cursor-pointer"><i data-lucide="chevron-right" class="w-3.5 h-3.5"></i></button>' +
      '        </div>' +
      '      </div>' +
      '      <div class="p-2 flex gap-1.5 overflow-x-auto no-scrollbar border-t border-slate-200 bg-slate-50">' +
      photos.map(function (p, i) { return '<button type="button" data-action="set-photo" data-idx="' + i + '" class="shrink-0 w-12 h-8 rounded overflow-hidden border-2 cursor-pointer ' + (i === st.activePhotoIdx ? 'border-emerald-600' : 'border-transparent opacity-60 hover:opacity-100') + '"><img src="' + S.esc(p.url) + '" alt="" class="w-full h-full object-cover" /></button>'; }).join('') +
      '      </div>' +
      '    </div>' +
      '    <div class="xl:col-span-6 linear-pane p-4 flex flex-col justify-between gap-3">' +
      '      <div class="space-y-3">' +
      '        <div class="flex items-baseline justify-between gap-2 flex-wrap">' +
      '          <div class="flex items-baseline gap-2"><span class="text-2xl font-extrabold font-mono-num text-slate-900">' + S.esc(deal.priceMain) + '</span><span class="text-xs text-slate-500">' + S.esc(deal.priceSuffix) + '</span></div>' +
      '          <span class="px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-mono-num font-bold">▼ ' + S.esc(deal.priceChange.pct) + '</span>' +
      '        </div>' +
      '        <div class="flex flex-wrap gap-1.5 text-[11px] font-mono-num"><span class="px-2 py-0.5 rounded bg-slate-100 text-slate-800 font-bold">' + S.esc(deal.pricePerM2) + '</span>' + deal.conversions.map(function (c) { return '<span class="px-2 py-0.5 rounded border border-slate-200 text-slate-600">' + S.esc(c.value) + '</span>'; }).join('') + '</div>' +
      S.renderMarketBar(store, opts) +
      '      </div>' +
      '      <div class="grid grid-cols-3 gap-2 pt-2.5 border-t border-slate-100">' +
      '        <button type="button" data-action="set-tab" data-tab="info" class="h-8 rounded-lg border border-slate-200 hover:bg-slate-50 text-[11px] font-bold text-slate-700 cursor-pointer">Параметры →</button>' +
      '        <button type="button" data-action="set-tab" data-tab="media" class="h-8 rounded-lg border border-slate-200 hover:bg-slate-50 text-[11px] font-bold text-slate-700 cursor-pointer">Медиа (' + photos.length + ') →</button>' +
      '        <button type="button" data-action="set-tab" data-tab="location" class="h-8 rounded-lg border border-slate-200 hover:bg-slate-50 text-[11px] font-bold text-slate-700 cursor-pointer">Карта →</button>' +
      '      </div>' +
      '    </div>' +
      '  </section>' +

      '  <section class="grid grid-cols-1 md:grid-cols-3 gap-3.5">' +
      '    <div class="linear-pane p-4">' + S.renderCallCheckBlock(store, Object.assign({}, opts, { compact: true })) + '</div>' +
      '    <div class="linear-pane p-4">' + S.renderOwnerBlock(store, opts) + '</div>' +
      '    <div class="linear-pane p-4 flex flex-col justify-between gap-2.5">' +
      '      <div class="flex items-center justify-between"><span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Активная сделка</span><span class="font-mono-num text-[11px] font-bold text-emerald-700">#D-418</span></div>' +
      '      <div><div class="text-sm font-extrabold text-slate-900">Ирина Мельник</div><div class="text-xs text-slate-500 mt-0.5">Показ завтра, 14:00 · 96% match</div></div>' +
      '      <button type="button" data-action="set-tab" data-tab="relations" class="tap-btn h-8 rounded-lg bg-[#059669] hover:bg-[#047857] text-white text-xs font-bold cursor-pointer">Открыть Связи</button>' +
      '    </div>' +
      '  </section>' +

      '  <section class="linear-pane p-4 space-y-2.5">' +
      '    <div class="flex items-center justify-between"><span class="text-xs font-bold text-slate-700">м. ' + S.esc(loc.metro) + ' · ' + S.esc(loc.metroWalk) + '</span><button type="button" data-action="set-tab" data-tab="location" class="text-[11px] font-bold text-emerald-700 hover:underline cursor-pointer">Открыть карту и аналоги →</button></div>' +
      S.renderInteractiveMap(store, Object.assign({}, opts, { heightClass: 'h-44' })) +
      '  </section>' +
      '</div>';

    var inspector =
      '<aside class="w-full xl:w-[276px] shrink-0 bg-white border-t xl:border-t-0 xl:border-l border-slate-200 xl:sticky xl:top-12 xl:h-[calc(100vh-48px)] xl:overflow-y-auto slim-scroll p-4 space-y-4">' +
      '  <div class="text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-slate-400">Свойства</div>' +
      '  <dl class="divide-y divide-slate-100 text-xs">' +
      [
        { k: 'ID', v: data.objectNumber, mono: true },
        { k: 'Тип сделки', v: 'Аренда' },
        { k: 'Площадь', v: '64 м² (36 / 14)', mono: true },
        { k: 'Комнат', v: '2', mono: true },
        { k: 'Этаж', v: '9 / 18', mono: true },
        { k: 'Потолки', v: '2.85 м', mono: true },
        { k: 'Автономность', v: 'Генератор · Укрытие' },
        { k: 'Ключи', v: 'Консьерж, 2-й п.' }
      ].map(function (r) {
        return '<div class="py-2 flex items-baseline justify-between gap-3"><dt class="text-slate-500 shrink-0">' + r.k + '</dt><dd class="font-bold text-slate-900 text-right ' + (r.mono ? 'font-mono-num' : '') + '">' + S.esc(r.v) + '</dd></div>';
      }).join('') +
      '  </dl>' +
      '  <div class="pt-3 border-t border-slate-100 space-y-2">' +
      '    <div class="text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-slate-400">Ответственный</div>' +
      '    <div class="flex items-center gap-2.5"><span class="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold text-xs flex items-center justify-center">' + S.esc(ag.initials) + '</span><div class="min-w-0"><div class="text-xs font-bold text-slate-900 truncate">' + S.esc(ag.name) + '</div><div class="text-[11px] font-mono-num text-slate-500">' + S.esc(ag.phone) + '</div></div></div>' +
      '    <button type="button" data-action="set-tab" data-tab="contacts" class="w-full h-7 rounded-lg border border-slate-200 hover:bg-slate-50 text-[11px] font-bold text-slate-700 cursor-pointer">Контакты и передача</button>' +
      '  </div>' +
      '  <div class="pt-3 border-t border-slate-100 space-y-1.5 text-[11px] text-slate-500">' +
      '    <div class="flex justify-between"><span>Просмотры 30д</span><strong class="font-mono-num text-slate-900">' + data.views.views30d + '</strong></div>' +
      '    <div class="flex justify-between"><span>На рынке</span><strong class="font-mono-num text-slate-900">' + data.marketBenchmark.daysOnMarket + ' дн.</strong></div>' +
      '    <div class="flex justify-between"><span>Обновлено</span><strong class="font-mono-num text-slate-900">Сегодня, 10:15</strong></div>' +
      '  </div>' +
      '</aside>';

    return (
      '<div class="font-golos theme-emerald bg-[#f8fafc] text-slate-900 min-h-[calc(100vh-48px)] flex flex-col lg:flex-row">' +
      '  <aside class="lg:w-[224px] shrink-0 bg-white border-b lg:border-b-0 lg:border-r border-slate-200 lg:sticky lg:top-12 lg:h-[calc(100vh-48px)] flex lg:flex-col justify-between p-3 gap-2 overflow-y-auto slim-scroll">' +
      '    <div class="flex lg:flex-col gap-2 w-full">' +
      '      <div class="hidden lg:flex items-center gap-2 px-1 pb-2.5 border-b border-slate-100"><img src="' + S.esc(cover.url) + '" alt="" class="w-9 h-8 rounded object-cover shrink-0" /><div class="min-w-0"><div class="text-xs font-extrabold text-slate-900 truncate">' + S.esc(data.objectNumber) + ' · Парковый</div><div class="text-[10.5px] font-mono-num text-emerald-700 font-bold">' + S.esc(deal.priceMain) + '</div></div></div>' +
      S.renderGroupedNav(store, { accent: 'emerald', navStyle: 'bar' }) +
      '    </div>' +
      '    <div class="hidden lg:block pt-2.5 border-t border-slate-100"><button type="button" data-action="demo-toast" data-msg="Редактор #904 (демо)" class="tap-btn w-full h-8 rounded-lg bg-[#059669] hover:bg-[#047857] text-white text-xs font-bold cursor-pointer">Редактировать</button></div>' +
      '  </aside>' +
      '  <div class="flex-1 min-w-0 flex flex-col">' +
      '    <header class="bg-white border-b border-slate-200 px-4 sm:px-5 h-14 flex items-center justify-between gap-3 shrink-0">' +
      '      <div class="flex items-center gap-2.5 min-w-0"><span class="font-mono-num text-xs font-bold text-slate-400 shrink-0">' + S.esc(data.objectNumber) + '</span><span class="text-slate-300">/</span><h1 class="text-sm font-extrabold text-slate-900 truncate">' + S.esc(deal.title) + '</h1></div>' +
      '      <div class="flex items-center gap-2 shrink-0">' + S.renderStageDropdown(store, { dark: false, align: 'right', compact: true }) + S.renderActionsMenu(store, { dark: false }) + '</div>' +
      '    </header>' +
      '    <div class="flex-1 min-w-0 flex flex-col xl:flex-row">' +
      '      <main class="flex-1 min-w-0 p-4 sm:p-5">' +
      (secondary !== null ? '<div class="linear-pane p-5">' + secondary + '</div>' : summaryHtml) +
      '      </main>' +
      inspector +
      '    </div>' +
      '  </div>' +
      '</div>'
    );
  };
})();
