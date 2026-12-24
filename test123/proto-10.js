(function () {
  'use strict';

  var S = window.CRM_SHARED;
  window.CRM_PROTOS = window.CRM_PROTOS || {};

  // 10 · Native Super-App (iOS/Android App Shell + Mobile Bottom Tab Bar)
  window.CRM_PROTOS.p10 = function renderProto10(store) {
    var st = store.getState();
    var data = store.getData();
    var deal = store.getDeal();
    var loc = data.location;
    var photos = data.photos;
    var activePhoto = photos[st.activePhotoIdx] || photos[0];
    var owner = data.owners[0];
    var openTasks = st.tasks.filter(function (t) { return !t.done; }).length;
    var opts = { dark: false, accent: 'emerald', radius: 'rounded-2xl' };
    var relCount = st.leads.length + st.deals.length + openTasks;

    var navItems = [
      { id: 'detail', label: 'Обзор', icon: 'layout-dashboard' },
      { id: 'relations', label: 'Связи', icon: 'link-2', count: relCount },
      { id: 'feed', label: 'Лента', icon: 'activity', count: st.feed.length },
      { id: 'presentation', label: 'PDF', icon: 'presentation' },
      { id: 'ads', label: 'Реклама', icon: 'megaphone' },
      { id: 'access', label: 'Доступ', icon: 'shield' }
    ];

    var secondary = S.renderSecondaryTab(store, opts);

    var overviewHtml =
      '<div class="space-y-4">' +
      '  <section class="grid grid-cols-1 xl:grid-cols-12 gap-4">' +
      '    <div class="xl:col-span-5 flex flex-col gap-3">' +
      '      <div class="relative h-[200px] sm:h-[235px] rounded-[22px] overflow-hidden bg-slate-900 shadow-md">' +
      '        <img src="' + S.esc(activePhoto.url) + '" alt="" data-action="open-lightbox" data-idx="' + st.activePhotoIdx + '" class="w-full h-full object-cover cursor-zoom-in" />' +
      '        <div class="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/35 pointer-events-none"></div>' +
      '        <div class="absolute top-3 inset-x-3 flex gap-1">' + photos.map(function (_, i) { return '<button type="button" data-action="set-photo" data-idx="' + i + '" class="h-1 flex-1 rounded-full cursor-pointer ' + (i <= st.activePhotoIdx ? 'bg-white' : 'bg-white/35') + '"></button>'; }).join('') + '</div>' +
      '        <div class="absolute inset-y-12 left-0 w-1/3 cursor-pointer" data-action="photo-prev"></div>' +
      '        <div class="absolute inset-y-12 right-0 w-1/3 cursor-pointer" data-action="photo-next"></div>' +
      '        <div class="absolute bottom-4 inset-x-4 text-white space-y-1">' +
      '          <div class="flex flex-wrap gap-1.5"><span class="px-2 py-0.5 rounded-full bg-white/20 backdrop-blur-md text-[11px] font-bold">' + S.esc(deal.badge) + '</span><span class="px-2 py-0.5 rounded-full bg-emerald-500/80 text-[11px] font-bold">м. ' + S.esc(loc.metro) + '</span></div>' +
      '          <div class="text-xs opacity-90">' + S.esc(activePhoto.caption) + '</div>' +
      '        </div>' +
      '      </div>' +
      '      <div class="bg-white rounded-[18px] border border-slate-200/80 p-2 shadow-sm flex items-center gap-1.5 overflow-x-auto no-scrollbar">' +
      photos.map(function (p, i) { return '<button type="button" data-action="set-photo" data-idx="' + i + '" class="shrink-0 w-14 h-9 rounded-lg overflow-hidden border-2 transition cursor-pointer ' + (i === st.activePhotoIdx ? 'border-emerald-600' : 'border-transparent opacity-60 hover:opacity-100') + '"><img src="' + S.esc(p.url) + '" alt="" class="w-full h-full object-cover" /></button>'; }).join('') +
      '      </div>' +
      '    </div>' +
      '    <div class="xl:col-span-7 space-y-3">' +
      '      <div class="bg-white rounded-[22px] border border-slate-200/80 p-4 shadow-sm space-y-2.5">' +
      '        <div class="flex items-center justify-between gap-2"><span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Стоимость</span>' + S.renderStageDropdown(store, { dark: false, align: 'right', compact: true }) + '</div>' +
      '        <div class="flex items-baseline gap-2 flex-wrap"><span class="font-outfit text-3xl font-extrabold text-slate-900">' + S.esc(deal.priceMain) + '</span><span class="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-mono-num font-bold">▼ ' + S.esc(deal.priceChange.pct) + '</span></div>' +
      '        <div class="grid grid-cols-4 gap-2 py-2 border-y border-slate-100 text-center"><div><div class="font-outfit text-lg font-bold">2</div><div class="text-[10.5px] text-slate-500">комн</div></div><div><div class="font-outfit text-lg font-bold">64</div><div class="text-[10.5px] text-slate-500">м²</div></div><div><div class="font-outfit text-lg font-bold">9/18</div><div class="text-[10.5px] text-slate-500">эт</div></div><div><div class="font-outfit text-lg font-bold">2021</div><div class="text-[10.5px] text-slate-500">год</div></div></div>' +
      S.renderMarketBar(store, opts) +
      '      </div>' +
      '      <div class="p-3.5 rounded-[22px] bg-gradient-to-br from-emerald-600 to-teal-700 text-white flex items-center justify-between gap-3 shadow-md">' +
      '        <div><div class="text-[10.5px] font-bold uppercase tracking-wider text-emerald-100">Ближайший показ</div><div class="text-sm font-extrabold">Завтра, 14:00 · Ирина Мельник</div></div>' +
      '        <button type="button" data-action="set-tab" data-tab="relations" class="px-3 py-1.5 rounded-xl bg-white text-emerald-800 text-xs font-extrabold shrink-0 cursor-pointer">Связи</button>' +
      '      </div>' +
      '    </div>' +
      '  </section>' +
      '  <section class="grid grid-cols-1 md:grid-cols-2 gap-4"><div class="bg-white rounded-[22px] border border-slate-200/80 p-5 shadow-sm">' + S.renderOwnerBlock(store, opts) + '</div><div class="bg-white rounded-[22px] border border-slate-200/80 p-5 shadow-sm">' + S.renderAgentBlock(store, opts) + '</div></section>' +
      '  <section class="bg-white rounded-[22px] border border-slate-200/80 p-5 shadow-sm space-y-3"><h3 class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Локация</h3>' + S.renderInteractiveMap(store, Object.assign({}, opts, { heightClass: 'h-56' })) + '</section>' +
      '  <section class="bg-white rounded-[22px] border border-slate-200/80 p-5 shadow-sm space-y-3"><h3 class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Характеристики</h3>' + S.renderSpecsGroups(store, Object.assign({}, opts, { tabbed: true })) + '</section>' +
      '</div>';

    return (
      '<div class="font-manrope theme-emerald bg-[#f4f6f9] text-slate-900 min-h-[calc(100vh-48px)] p-3 sm:p-4 field-dock-pad flex flex-col lg:flex-row gap-4">' +
      '  <aside class="hidden lg:flex w-64 shrink-0 app-float-sidebar p-3.5 sticky top-16 h-[calc(100vh-80px)] flex-col justify-between gap-3">' +
      '    <div class="flex flex-col gap-1">' +
      '      <div class="relative h-20 rounded-2xl overflow-hidden bg-slate-900 mb-2"><img src="' + S.esc(photos[0].url) + '" alt="" class="w-full h-full object-cover" /><div class="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent"></div><div class="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between text-white text-xs font-extrabold"><span class="font-mono-num">' + S.esc(data.objectNumber) + '</span><span class="font-mono-num">' + S.esc(deal.priceMain) + '</span></div></div>' +
      '      <div class="p-2.5 mb-2 rounded-xl bg-slate-50 border border-slate-200/80">' + S.renderCallCheckBlock(store, Object.assign({}, opts, { compact: true })) + '</div>' +
      navItems.map(function (it) {
        var on = st.activeTab === it.id;
        return '<button type="button" data-action="set-tab" data-tab="' + it.id + '" class="h-10 px-3 rounded-xl inline-flex items-center justify-between gap-2 text-xs font-bold transition cursor-pointer ' + (on ? 'bg-slate-900 text-white shadow' : 'text-slate-600 hover:bg-slate-100') + '"><span class="inline-flex items-center gap-2"><i data-lucide="' + it.icon + '" class="w-4 h-4 shrink-0"></i><span>' + it.label + '</span></span>' + (it.count != null ? '<span class="font-mono-num text-[10.5px] px-1.5 py-0.5 rounded-full ' + (on ? 'bg-white/20 text-white' : 'bg-slate-200/70 text-slate-700') + '">' + it.count + '</span>' : '') + '</button>';
      }).join('') +
      '    </div>' +
      '    <div class="pt-3 border-t border-slate-100 space-y-2">' +
      '      <button type="button" data-action="demo-toast" data-msg="Звонок владельцу ' + S.esc(owner.phone) + '" class="w-full h-9 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"><i data-lucide="phone" class="w-3.5 h-3.5"></i><span>Позвонить</span></button>' +
      '      <button type="button" data-action="toggle-cmd-palette" class="w-full h-8 rounded-xl border border-slate-200 text-slate-600 text-xs font-semibold flex items-center justify-between px-3 cursor-pointer"><span>Команды</span><kbd class="font-mono-num text-[10px]">⌘K</kbd></button>' +
      '    </div>' +
      '  </aside>' +

      '  <div class="flex-1 min-w-0 space-y-4">' +
      '    <header class="bg-white rounded-[20px] border border-slate-200/80 px-4 sm:px-5 py-3 shadow-sm flex flex-wrap items-center justify-between gap-2"><div class="min-w-0 flex-1"><h1 class="text-sm sm:text-lg font-extrabold text-slate-900 truncate">' + S.esc(deal.title) + '</h1><p class="text-xs text-slate-500 truncate">' + S.esc(loc.compactAddress) + '</p></div><button type="button" data-action="copy-link" class="h-8 px-3 rounded-xl bg-slate-900 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"><i data-lucide="share-2" class="w-3.5 h-3.5"></i><span class="hidden sm:inline">Ссылка</span></button></header>' +
      (secondary !== null ? '<div class="bg-white rounded-[22px] border border-slate-200/80 p-5 sm:p-6 shadow-sm">' + secondary + '</div>' : overviewHtml) +
      '  </div>' +

      '  <nav class="lg:hidden fixed bottom-3 inset-x-3 z-40 rounded-2xl bg-slate-950/95 backdrop-blur-lg text-white p-1.5 shadow-2xl border border-slate-700/80 flex items-center justify-around" aria-label="Мобильное меню">' +
      navItems.slice(0, 5).map(function (it) {
        var on = st.activeTab === it.id;
        return '<button type="button" data-action="set-tab" data-tab="' + it.id + '" class="flex-1 py-1.5 px-1 rounded-xl flex flex-col items-center gap-0.5 text-[10px] font-bold cursor-pointer ' + (on ? 'bg-emerald-600 text-white' : 'text-slate-300') + '"><i data-lucide="' + it.icon + '" class="w-4 h-4"></i><span>' + it.label + '</span></button>';
      }).join('') +
      '  </nav>' +
      '</div>'
    );
  };
})();
