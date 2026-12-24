(function () {
  'use strict';

  var S = window.CRM_SHARED;
  window.CRM_PROTOS = window.CRM_PROTOS || {};

  // 01 · Midnight Gold (Flagship #p4)
  window.CRM_PROTOS.p1 = function renderProto01(store) {
    var st = store.getState();
    var data = store.getData();
    var deal = store.getDeal();
    var loc = data.location;
    var photos = data.photos;
    var activePhoto = photos[st.activePhotoIdx] || photos[0];
    var stage = store.getStage();
    var openTasks = st.tasks.filter(function (t) { return !t.done; }).length;
    var opts = { dark: true, accent: 'gold', radius: 'rounded-xl' };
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
      '    <div class="xl:col-span-5 dark-cockpit-card overflow-hidden flex flex-col">' +
      '      <div class="relative h-[200px] sm:h-[225px] bg-[#061124] group">' +
      '        <img src="' + S.esc(activePhoto.url) + '" alt="' + S.esc(activePhoto.caption) + '" data-action="open-lightbox" data-idx="' + st.activePhotoIdx + '" class="w-full h-full object-cover cursor-zoom-in transition duration-500 group-hover:scale-[1.02]" />' +
      '        <div class="absolute inset-0 bg-gradient-to-t from-[#070d18]/80 via-transparent to-[#070d18]/30 pointer-events-none"></div>' +
      '        <div class="absolute top-3 left-3 flex items-center gap-2"><span class="px-2.5 py-1 rounded-lg bg-[#070d18]/80 border border-[#d4af7a]/40 text-[#e6c694] text-[11px] font-bold backdrop-blur-md">' + S.esc(deal.badge) + '</span><span class="px-2 py-1 rounded-lg bg-[#070d18]/80 border border-white/15 text-white text-[11px] font-bold inline-flex items-center gap-1 backdrop-blur-md"><i data-lucide="video" class="w-3 h-3 text-[#d4af7a]"></i>' + S.esc(data.videoDuration) + '</span></div>' +
      '        <div class="absolute top-3 right-3 flex items-center gap-1.5"><button type="button" data-action="photo-prev" aria-label="Назад" class="w-8 h-8 rounded-lg bg-[#070d18]/80 hover:bg-[#0d1728] border border-white/15 text-white flex items-center justify-center cursor-pointer"><i data-lucide="chevron-left" class="w-4 h-4"></i></button><button type="button" data-action="photo-next" aria-label="Вперёд" class="w-8 h-8 rounded-lg bg-[#070d18]/80 hover:bg-[#0d1728] border border-white/15 text-white flex items-center justify-center cursor-pointer"><i data-lucide="chevron-right" class="w-4 h-4"></i></button></div>' +
      '        <div class="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2 text-white"><span class="text-xs font-medium text-slate-200 truncate">' + S.esc(activePhoto.caption) + '</span><button type="button" data-action="open-lightbox" data-idx="' + st.activePhotoIdx + '" class="px-2.5 py-1 rounded-lg bg-[#070d18]/80 border border-white/20 text-[11px] font-mono-num font-bold shrink-0 cursor-pointer hover:border-[#d4af7a]">' + (st.activePhotoIdx + 1) + ' / ' + photos.length + ' · Открыть</button></div>' +
      '      </div>' +
      '      <div class="p-2 flex items-center gap-1.5 overflow-x-auto no-scrollbar bg-[#091221] border-t border-[#1e293b]">' +
      photos.map(function (p, i) { return '<button type="button" data-action="set-photo" data-idx="' + i + '" class="shrink-0 w-14 h-9 rounded-lg overflow-hidden border-2 transition cursor-pointer ' + (i === st.activePhotoIdx ? 'border-[#d4af7a]' : 'border-transparent opacity-60 hover:opacity-100') + '"><img src="' + S.esc(p.url) + '" alt="" class="w-full h-full object-cover" /></button>'; }).join('') +
      '      </div>' +
      '      <div class="px-3 py-2.5 bg-[#091221] border-t border-[#1e293b]">' + S.renderMarketBar(store, opts) + '</div>' +
      '    </div>' +

      '    <div class="xl:col-span-7 dark-cockpit-card p-4 flex flex-col justify-between gap-3">' +
      '      <div class="space-y-3">' +
      '        <div class="flex items-center justify-between gap-2 flex-wrap"><span class="font-mono-num text-xs font-bold text-[#d4af7a] bg-[#d4af7a]/10 border border-[#d4af7a]/30 px-2 py-0.5 rounded-md">' + S.esc(data.objectNumber) + '</span>' + S.renderStageDropdown(store, { dark: true, align: 'right', compact: true }) + '</div>' +
      '        <div><div class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Стоимость · ' + S.esc(deal.label) + '</div>' +
      '          <div class="flex flex-wrap items-baseline gap-2.5 mt-1"><span class="text-3xl font-extrabold font-mono-num text-white tracking-tight">' + S.esc(deal.priceMain) + '</span>' + (deal.priceSuffix ? '<span class="text-xs text-slate-400">' + S.esc(deal.priceSuffix) + '</span>' : '') + '<span class="px-2 py-0.5 rounded-md bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-[11px] font-mono-num font-bold">▼ ' + S.esc(deal.priceChange.pct) + '</span></div>' +
      '          <div class="flex flex-wrap gap-2 mt-2 text-xs font-mono-num text-slate-300"><span class="px-2 py-0.5 rounded bg-[#111d33] border border-[#24334d]">' + S.esc(deal.pricePerM2) + '</span>' + deal.conversions.map(function (cv) { return '<span class="px-2 py-0.5 rounded bg-[#111d33] border border-[#24334d]">' + S.esc(cv.code) + ' ' + S.esc(cv.value) + '</span>'; }).join('') + '</div></div>' +
      '        <div class="grid grid-cols-4 gap-2 py-2 border-y border-[#1e293b] text-center">' +
      '          <div><div class="text-base font-extrabold font-mono-num text-white">2</div><div class="text-[10.5px] text-slate-400">комн.</div></div>' +
      '          <div><div class="text-base font-extrabold font-mono-num text-white">64</div><div class="text-[10.5px] text-slate-400">м² общ.</div></div>' +
      '          <div><div class="text-base font-extrabold font-mono-num text-white">9/18</div><div class="text-[10.5px] text-slate-400">этаж</div></div>' +
      '          <div><div class="text-base font-extrabold font-mono-num text-white">2.85</div><div class="text-[10.5px] text-slate-400">м пот.</div></div>' +
      '        </div>' +
      '        <div class="flex flex-wrap gap-1.5 text-[11px] font-semibold">' +
      '          <span class="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#111d33] border border-[#24334d] text-[#38a8ff]"><i data-lucide="train-front" class="w-3 h-3"></i>м. ' + S.esc(loc.metro) + '</span>' +
      '          <span class="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#d4af7a]/15 border border-[#d4af7a]/35 text-[#e6c694]"><i data-lucide="zap" class="w-3 h-3"></i>Генератор</span>' +
      '          <span class="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-emerald-500/15 border border-emerald-500/35 text-emerald-300"><i data-lucide="shield-check" class="w-3 h-3"></i>Укрытие</span>' +
      '        </div>' +
      '      </div>' +
      '      <div class="grid grid-cols-1 md:grid-cols-12 gap-3 items-end pt-2 border-t border-[#1e293b]">' +
      '        <div class="md:col-span-8">' + S.renderCallCheckBlock(store, Object.assign({}, opts, { compact: true })) + '</div>' +
      '        <div class="md:col-span-4 flex gap-2"><button type="button" data-action="copy-link" class="tap-btn flex-1 h-9 rounded-lg border border-[#263651] bg-[#111d33] hover:border-[#d4af7a]/60 text-slate-100 text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"><i data-lucide="link-2" class="w-3.5 h-3.5 text-[#d4af7a]"></i><span>Ссылка</span></button><button type="button" data-action="set-tab" data-tab="relations" class="tap-btn flex-1 h-9 rounded-lg bg-[#d4af7a] hover:bg-[#e0c08f] text-[#070d18] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer"><i data-lucide="sparkles" class="w-3.5 h-3.5"></i><span>Лиды (' + st.leads.length + ')</span></button></div>' +
      '      </div>' +
      '    </div>' +
      '  </section>' +

      '  <section class="grid grid-cols-1 xl:grid-cols-12 gap-5">' +
      '    <div class="xl:col-span-8 space-y-5">' +
      '      <div class="dark-cockpit-card p-5 space-y-3"><div class="flex flex-wrap items-center justify-between gap-2"><h3 class="text-xs font-extrabold uppercase tracking-wider text-[#d4af7a]">Адрес и локация</h3><span class="text-xs text-[#38a8ff] font-semibold">м. ' + S.esc(loc.metro) + ' · ' + S.esc(loc.metroWalk) + '</span></div><p class="text-xs text-slate-300">' + S.esc(loc.shortAddress) + '</p>' + S.renderInteractiveMap(store, Object.assign({}, opts, { heightClass: 'h-60' })) + S.renderPoiList(store, opts) + '</div>' +
      '      <div class="dark-cockpit-card p-5 space-y-3"><h3 class="text-xs font-extrabold uppercase tracking-wider text-[#d4af7a]">Описание</h3><p class="text-[13.5px] leading-relaxed text-slate-300 max-w-[70ch]">' + S.esc(deal.description) + '</p></div>' +
      '      <div class="dark-cockpit-card p-5 space-y-4"><h3 class="text-xs font-extrabold uppercase tracking-wider text-[#d4af7a]">Характеристики</h3>' + S.renderSpecsGroups(store, Object.assign({}, opts, { flat: true })) + '</div>' +
      '    </div>' +
      '    <div class="xl:col-span-4 space-y-5">' +
      '      <div class="dark-cockpit-card p-5 space-y-5">' + S.renderOwnerBlock(store, opts) + '<div class="pt-4 border-t border-[#1e293b]">' + S.renderAgentBlock(store, opts) + '</div></div>' +
      '      <div class="dark-cockpit-card p-5 space-y-3"><h3 class="text-xs font-extrabold uppercase tracking-wider text-[#d4af7a]">Автономность</h3>' + S.renderAmenitiesBlock(store, opts) + '</div>' +
      '      <div class="dark-cockpit-card p-5 space-y-3"><h3 class="text-xs font-extrabold uppercase tracking-wider text-[#d4af7a]">Документы</h3>' + S.renderDocumentsBlock(store, opts) + '</div>' +
      '      <div class="dark-cockpit-card p-5">' + S.renderViewsWidget(store, opts) + '</div>' +
      '    </div>' +
      '  </section>' +
      '  <div class="dark-cockpit-card p-4">' + S.renderAuditFooter(store, opts) + '</div>' +
      '</div>';

    return (
      '<div class="font-manrope theme-dark bg-[#070d18] text-slate-100 min-h-[calc(100vh-48px)] flex flex-col lg:flex-row">' +
      '  <aside class="lg:w-60 shrink-0 bg-[#09111f] border-b lg:border-b-0 lg:border-r border-[#1e293b] lg:sticky lg:top-12 lg:h-[calc(100vh-48px)] flex lg:flex-col justify-between p-3 gap-3">' +
      '    <div class="flex lg:flex-col gap-1 overflow-x-auto no-scrollbar w-full">' +
      '      <div class="hidden lg:block p-2.5 mb-2 rounded-xl bg-[#0d1728] border border-[#1e293b] space-y-2">' +
      '        <div class="flex items-center gap-2.5"><img src="' + S.esc(photos[0].url) + '" alt="" class="w-11 h-9 rounded-lg object-cover shrink-0" /><div class="min-w-0"><div class="text-xs font-extrabold text-white truncate">Объект ' + S.esc(data.objectNumber) + '</div><div class="text-[10.5px] font-mono-num text-[#d4af7a]">' + S.esc(deal.priceMain) + '</div></div></div>' +
      '        <div class="flex items-center gap-1.5 text-[10.5px] font-bold text-slate-300"><span class="w-2 h-2 rounded-full" style="background:' + stage.color + '"></span><span class="truncate">' + S.esc(stage.label) + '</span></div>' +
      '      </div>' +
      navItems.map(function (it) {
        var on = st.activeTab === it.id;
        return '<button type="button" data-action="set-tab" data-tab="' + it.id + '" class="h-9 px-3 rounded-lg inline-flex items-center justify-between gap-2 text-xs font-bold whitespace-nowrap shrink-0 transition cursor-pointer ' + (on ? 'bg-[#162540] text-[#d4af7a] border border-[#d4af7a]/30' : 'text-slate-400 hover:bg-[#0f1c31] hover:text-slate-100 border border-transparent') + '"><span class="inline-flex items-center gap-2"><i data-lucide="' + it.icon + '" class="w-4 h-4 shrink-0"></i><span>' + it.label + '</span></span>' + (it.count != null ? '<span class="font-mono-num text-[10.5px] px-1.5 py-0.5 rounded bg-[#09111f] text-slate-300">' + it.count + '</span>' : '') + '</button>';
      }).join('') +
      '    </div>' +
      '    <div class="hidden lg:block pt-3 border-t border-[#1e293b] space-y-2">' +
      '      <button type="button" data-action="toggle-cmd-palette" class="w-full h-8 rounded-lg border border-[#1e293b] bg-[#0d1728] text-slate-300 hover:border-[#d4af7a]/40 text-xs font-semibold flex items-center justify-between px-3 cursor-pointer"><span>Команды</span><kbd class="font-mono-num text-[10px] opacity-70">⌘K</kbd></button>' +
      '      <button type="button" data-action="demo-toast" data-msg="Открыт редактор #904 (демо)" class="tap-btn w-full h-9 rounded-lg bg-[#d4af7a] hover:bg-[#e0c08f] text-[#070d18] text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer"><i data-lucide="pencil" class="w-3.5 h-3.5"></i><span>Редактировать</span></button>' +
      '    </div>' +
      '  </aside>' +
      '  <div class="flex-1 min-w-0 p-4 sm:p-6 space-y-5">' +
      '    <header class="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#1e293b]">' +
      '      <div class="min-w-0 flex-1"><h1 class="text-base sm:text-xl font-extrabold text-white tracking-tight truncate">' + S.esc(deal.title) + '</h1><p class="text-xs text-slate-400 mt-0.5 flex items-center gap-2 flex-wrap"><span>' + S.esc(loc.compactAddress) + '</span><span>·</span><span class="text-[#38a8ff]">м. ' + S.esc(loc.metro) + '</span></p></div>' +
      '      <div class="flex items-center gap-2 shrink-0"><button type="button" data-action="toggle-favorite" class="h-8 w-8 rounded-lg border ' + (st.isFavorite ? 'border-[#d4af7a] bg-[#d4af7a]/15 text-[#d4af7a]' : 'border-[#263651] bg-[#111d33] text-slate-300') + ' flex items-center justify-center cursor-pointer"><i data-lucide="star" class="w-4 h-4 ' + (st.isFavorite ? 'fill-[#d4af7a]' : '') + '"></i></button>' + S.renderActionsMenu(store, { dark: true }) + '</div>' +
      '    </header>' +
      (secondary !== null ? '<div class="dark-cockpit-card p-5 sm:p-6">' + secondary + '</div>' : overviewHtml) +
      '  </div>' +
      '</div>'
    );
  };
})();
