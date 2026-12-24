(function () {
  'use strict';

  var S = window.CRM_SHARED;
  window.CRM_PROTOS = window.CRM_PROTOS || {};

  // 10 · Pearl Super-App (Native iOS/Android feel + Bottom Tab-Bar + Slide-Up "Ещё" Sheet)
  window.CRM_PROTOS.p10 = function renderProto10(store) {
    var st = store.getState();
    var data = store.getData();
    var deal = store.getDeal();
    var loc = data.location;
    var photos = data.photos;
    var cover = photos[st.coverPhotoIdx || 0] || photos[0];
    var activePhoto = photos[st.activePhotoIdx] || photos[0];
    var owner = data.owners[0];
    var counts = S.getNavCounts(store);
    var opts = { dark: false, accent: 'emerald', radius: 'rounded-2xl' };
    var secondary = S.renderSecondaryTab(store, opts);

    var summaryHtml =
      '<div class="space-y-4">' +
      '  <section class="grid grid-cols-1 xl:grid-cols-12 gap-4">' +
      '    <div class="xl:col-span-5 flex flex-col gap-2.5">' +
      '      <div class="relative h-[200px] sm:h-[225px] rounded-[22px] overflow-hidden bg-slate-900 shadow-md">' +
      '        <img src="' + S.esc(activePhoto.url) + '" alt="" data-action="open-lightbox" data-idx="' + st.activePhotoIdx + '" class="w-full h-full object-cover cursor-zoom-in" />' +
      '        <div class="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-slate-950/35 pointer-events-none"></div>' +
      '        <div class="absolute top-3 inset-x-3 flex gap-1">' + photos.map(function (_, i) { return '<button type="button" data-action="set-photo" data-idx="' + i + '" class="h-1 flex-1 rounded-full cursor-pointer ' + (i <= st.activePhotoIdx ? 'bg-white' : 'bg-white/40') + '"></button>'; }).join('') + '</div>' +
      '        <div class="absolute inset-y-12 left-0 w-1/3 cursor-pointer" data-action="photo-prev"></div>' +
      '        <div class="absolute inset-y-12 right-0 w-1/3 cursor-pointer" data-action="photo-next"></div>' +
      '        <div class="absolute bottom-3.5 inset-x-4 text-white space-y-1">' +
      '          <div class="flex flex-wrap gap-1.5"><span class="px-2 py-0.5 rounded-full bg-white/25 backdrop-blur-md text-[11px] font-bold">' + S.esc(deal.badge) + '</span><span class="px-2 py-0.5 rounded-full bg-emerald-500 text-[11px] font-bold">м. ' + S.esc(loc.metro) + '</span></div>' +
      '          <div class="text-xs opacity-95 truncate">' + S.esc(activePhoto.caption) + '</div>' +
      '        </div>' +
      '      </div>' +
      '      <div class="surface-card p-2 flex items-center gap-1.5 overflow-x-auto no-scrollbar">' +
      photos.map(function (p, i) { return '<button type="button" data-action="set-photo" data-idx="' + i + '" class="shrink-0 w-12 h-8 rounded-lg overflow-hidden border-2 cursor-pointer ' + (i === st.activePhotoIdx ? 'border-emerald-600' : 'border-transparent opacity-60 hover:opacity-100') + '"><img src="' + S.esc(p.url) + '" alt="" class="w-full h-full object-cover" /></button>'; }).join('') +
      '      </div>' +
      '    </div>' +

      '    <div class="xl:col-span-7 space-y-3">' +
      '      <div class="surface-card p-4 space-y-2.5">' +
      '        <div class="flex items-center justify-between gap-2"><span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Стоимость</span>' + S.renderStageDropdown(store, { dark: false, align: 'right', compact: true }) + '</div>' +
      '        <div class="flex items-baseline gap-2 flex-wrap"><span class="font-outfit text-3xl font-extrabold text-slate-900">' + S.esc(deal.priceMain) + '</span><span class="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-mono-num font-bold">▼ ' + S.esc(deal.priceChange.pct) + '</span></div>' +
      '        <div class="grid grid-cols-4 gap-2 py-2 border-y border-slate-100 text-center"><div><div class="font-outfit text-lg font-bold">2</div><div class="text-[10.5px] text-slate-500">комн</div></div><div><div class="font-outfit text-lg font-bold">64</div><div class="text-[10.5px] text-slate-500">м²</div></div><div><div class="font-outfit text-lg font-bold">9/18</div><div class="text-[10.5px] text-slate-500">эт</div></div><div><div class="font-outfit text-lg font-bold">2021</div><div class="text-[10.5px] text-slate-500">год</div></div></div>' +
      S.renderMarketBar(store, opts) +
      '      </div>' +
      '      <div class="p-3.5 rounded-[20px] bg-gradient-to-br from-emerald-600 to-teal-700 text-white flex items-center justify-between gap-3 shadow-sm">' +
      '        <div><div class="text-[10.5px] font-bold uppercase tracking-wider text-emerald-100">Ближайший показ</div><div class="text-sm font-extrabold">Завтра, 14:00 · Ирина Мельник</div></div>' +
      '        <button type="button" data-action="set-tab" data-tab="relations" class="px-3 py-1.5 rounded-xl bg-white text-emerald-800 text-xs font-extrabold shrink-0 cursor-pointer">Связи</button>' +
      '      </div>' +
      '    </div>' +
      '  </section>' +

      '  <section class="grid grid-cols-2 lg:grid-cols-4 gap-3">' +
      [
        { id: 'info', icon: 'file-sliders', title: 'Об объекте', sub: '27 параметров · описание' },
        { id: 'media', icon: 'images', title: 'Медиа и файлы', sub: photos.length + ' фото · видео · БТИ' },
        { id: 'location', icon: 'map-pin', title: 'Локация', sub: 'м. ' + loc.metro + ' · аналоги' },
        { id: 'contacts', icon: 'phone-call', title: 'Контакты', sub: 'ключи · прозвон 5/5' }
      ].map(function (tile) {
        return '<button type="button" data-action="set-tab" data-tab="' + tile.id + '" class="surface-card p-3.5 text-left hover:border-emerald-300 hover:bg-emerald-50/40 transition cursor-pointer flex items-center gap-3">' +
          '<span class="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0"><i data-lucide="' + tile.icon + '" class="w-4 h-4"></i></span>' +
          '<span class="min-w-0"><span class="text-xs font-extrabold text-slate-900 block truncate">' + S.esc(tile.title) + '</span><span class="text-[10.5px] text-slate-500 block truncate">' + S.esc(tile.sub) + '</span></span>' +
          '</button>';
      }).join('') +
      '  </section>' +

      '  <section class="grid grid-cols-1 md:grid-cols-2 gap-4"><div class="surface-card p-4">' + S.renderOwnerBlock(store, opts) + '</div><div class="surface-card p-4">' + S.renderAgentBlock(store, opts) + '</div></section>' +
      '</div>';

    var moreDrawer = st.mobileDrawerOpen
      ? '<div class="lg:hidden fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-end" data-action="close-mobile-drawer-backdrop">' +
        '  <div data-testid="mobile-more-drawer" class="sheet-up w-full bg-white rounded-t-[26px] p-4 pb-6 space-y-3 shadow-2xl border-t border-slate-200">' +
        '    <div class="flex items-center justify-between"><span class="text-sm font-extrabold text-slate-900">Все разделы объекта</span><button type="button" data-action="close-mobile-drawer" class="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center cursor-pointer"><i data-lucide="x" class="w-4 h-4"></i></button></div>' +
        '    <div class="grid grid-cols-2 gap-2">' +
        [
          { id: 'media', icon: 'images', l: 'Медиа и файлы', c: counts.media },
          { id: 'location', icon: 'map-pin', l: 'Локация' },
          { id: 'contacts', icon: 'phone-call', l: 'Контакты и прозвон' },
          { id: 'presentation', icon: 'presentation', l: 'PDF-презентация' },
          { id: 'ads', icon: 'bar-chart-3', l: 'Реклама и аналитика' },
          { id: 'access', icon: 'shield', l: 'Доступ и история' }
        ].map(function (it) {
          var on = st.activeTab === it.id;
          return '<button type="button" data-action="set-tab" data-tab="' + it.id + '" class="p-3 rounded-2xl border text-left flex items-center gap-2.5 cursor-pointer ' + (on ? 'bg-emerald-50 border-emerald-300 text-emerald-800' : 'bg-slate-50 border-slate-200 text-slate-800') + '"><i data-lucide="' + it.icon + '" class="w-4 h-4 shrink-0"></i><span class="text-xs font-bold truncate">' + S.esc(it.l) + '</span></button>';
        }).join('') +
        '    </div>' +
        '  </div>' +
        '</div>'
      : '';

    var bottomTabs = [
      { id: 'detail', label: 'Сводка', icon: 'layout-dashboard' },
      { id: 'info', label: 'Объект', icon: 'file-sliders' },
      { id: 'relations', label: 'Связи', icon: 'link-2' },
      { id: 'feed', label: 'Лента', icon: 'activity' }
    ];

    return (
      '<div class="font-jakarta theme-emerald bg-[#f3f5f8] text-slate-900 min-h-[calc(100vh-48px)] p-3 sm:p-4 field-dock-pad flex flex-col lg:flex-row gap-4">' +
      '  <aside class="hidden lg:flex w-[252px] shrink-0 app-float-sidebar p-3.5 sticky top-16 h-[calc(100vh-80px)] flex-col justify-between gap-2 overflow-y-auto slim-scroll">' +
      '    <div class="flex flex-col gap-2">' +
      '      <div class="relative h-20 rounded-2xl overflow-hidden bg-slate-900"><img src="' + S.esc(cover.url) + '" alt="" class="w-full h-full object-cover" /><div class="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent"></div><div class="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between text-white text-xs font-extrabold"><span class="font-mono-num">' + S.esc(data.objectNumber) + '</span><span class="font-mono-num">' + S.esc(deal.priceMain) + '</span></div></div>' +
      S.renderGroupedNav(store, { accent: 'emerald', navStyle: 'pill', desktopOnly: true }) +
      '    </div>' +
      '    <div class="pt-2 border-t border-slate-100 space-y-1.5">' +
      '      <button type="button" data-action="demo-toast" data-msg="Звонок владельцу ' + S.esc(owner.phone) + '" class="w-full h-9 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"><i data-lucide="phone" class="w-3.5 h-3.5"></i><span>Позвонить владельцу</span></button>' +
      '      <button type="button" data-action="toggle-cmd-palette" class="w-full h-8 rounded-xl border border-slate-200 text-slate-600 text-[11.5px] font-semibold flex items-center justify-between px-3 cursor-pointer"><span>Команды</span><kbd class="font-mono-num text-[10px]">⌘K</kbd></button>' +
      '    </div>' +
      '  </aside>' +

      '  <div class="flex-1 min-w-0">' +
      '    <div class="max-w-[1360px] mx-auto space-y-4">' +
      '      <header class="surface-card px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-2"><div class="min-w-0 flex-1"><h1 class="text-sm sm:text-lg font-extrabold text-slate-900 truncate">' + S.esc(deal.title) + '</h1><p class="text-xs text-slate-500 truncate">' + S.esc(loc.compactAddress) + '</p></div><button type="button" data-action="copy-link" class="h-8 px-3 rounded-xl bg-slate-900 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"><i data-lucide="share-2" class="w-3.5 h-3.5"></i><span class="hidden sm:inline">Ссылка</span></button></header>' +
      (secondary !== null ? '<div class="surface-card p-5 sm:p-6">' + secondary + '</div>' : summaryHtml) +
      '    </div>' +
      '  </div>' +

      '  <nav class="lg:hidden fixed bottom-3 inset-x-3 z-40 rounded-2xl bg-white/95 backdrop-blur-lg text-slate-700 p-1.5 shadow-xl border border-slate-200 flex items-center justify-around" aria-label="Мобильное меню">' +
      bottomTabs.map(function (it) {
        var on = st.activeTab === it.id;
        return '<button type="button" data-action="set-tab" data-tab="' + it.id + '" class="flex-1 py-1.5 px-1 rounded-xl flex flex-col items-center gap-0.5 text-[10px] font-bold cursor-pointer ' + (on ? 'bg-emerald-600 text-white' : 'text-slate-600') + '"><i data-lucide="' + it.icon + '" class="w-4 h-4"></i><span>' + it.label + '</span></button>';
      }).join('') +
      '    <button type="button" data-action="toggle-mobile-drawer" data-testid="mobile-more-btn" class="flex-1 py-1.5 px-1 rounded-xl flex flex-col items-center gap-0.5 text-[10px] font-bold cursor-pointer ' + (st.mobileDrawerOpen ? 'bg-slate-900 text-white' : 'text-slate-600') + '"><i data-lucide="menu" class="w-4 h-4"></i><span>Ещё</span></button>' +
      '  </nav>' +
      moreDrawer +
      '</div>'
    );
  };
})();
