(function () {
  'use strict';

  var S = window.CRM_SHARED;
  window.CRM_PROTOS = window.CRM_PROTOS || {};

  window.CRM_PROTOS.p10 = function renderProto10(store) {
    var st = store.getState();
    var data = store.getData();
    var deal = store.getDeal();
    var loc = data.location;
    var photos = data.photos;
    var activePhoto = photos[st.activePhotoIdx] || photos[0];
    var owner = data.owners[0];
    var opts = { dark: false, accent: 'emerald', radius: 'rounded-2xl' };
    var p10Tab = st.p10Tab || 'actions';
    var openTasks = st.tasks.filter(function (t) { return !t.done; }).length;
    var relCount = st.leads.length + st.deals.length + openTasks;

    var storyBars =
      '<div class="absolute top-3 inset-x-3 z-10 flex items-center gap-1">' +
      photos.map(function (_, i) {
        return '<button type="button" data-action="set-photo" data-idx="' + i + '" aria-label="Фото ' + (i + 1) + '" class="h-1 flex-1 rounded-full cursor-pointer transition ' + (i <= st.activePhotoIdx ? 'bg-white' : 'bg-white/35') + '"></button>';
      }).join('') +
      '</div>';

    var actionsSheet =
      '<div class="space-y-4">' +
      '  <div class="p-4 rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white flex items-center justify-between gap-3 shadow-md">' +
      '    <div class="space-y-0.5"><div class="text-[10.5px] font-bold uppercase tracking-wider text-emerald-100">Ближайший показ</div><div class="text-sm font-extrabold">Завтра, 14:00 · Ирина Мельник</div><div class="text-[11px] text-emerald-100/90">Ключи у консьержа · 2-й подъезд</div></div>' +
      '    <button type="button" data-action="set-p10-tab" data-tab="relations" class="px-3 py-1.5 rounded-xl bg-white text-emerald-800 text-xs font-extrabold shrink-0 cursor-pointer">Детали</button>' +
      '  </div>' +
      '  <div class="p-4 rounded-2xl bg-white border border-emerald-100 shadow-2xs space-y-3">' + S.renderCallCheckBlock(store, opts) + '</div>' +
      '  <div class="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-2xs">' + S.renderOwnerBlock(store, opts) + '</div>' +
      '  <div class="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-2xs">' + S.renderAgentBlock(store, opts) + '</div>' +
      '  <div class="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-2xs space-y-3"><h3 class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Автономность и удобства</h3>' + S.renderAmenitiesBlock(store, opts) + '</div>' +
      '  <div class="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-2xs space-y-3"><h3 class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Характеристики</h3>' + S.renderSpecsGroups(store, Object.assign({}, opts, { tabbed: true })) + '</div>' +
      '</div>';

    var sheetContent = p10Tab === 'actions' ? actionsSheet :
      '<div class="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs">' +
      (p10Tab === 'relations' ? S.renderRelationsTab(store, opts) :
       p10Tab === 'feed' ? S.renderFeedTab(store, opts) :
       p10Tab === 'presentation' ? S.renderPresentationTab(store, opts) :
       p10Tab === 'ads' ? S.renderAdsTab(store, opts) :
       S.renderAccessTab(store, opts)) +
      '</div>';

    return (
      '<div class="font-manrope theme-emerald bg-[#f2f6f3] text-slate-900 min-h-[calc(100vh-48px)] field-dock-pad">' +
      '  <div class="max-w-6xl mx-auto px-4 sm:px-6 pt-5 space-y-5">' +
      '    <div class="flex flex-wrap items-center justify-between gap-2">' +
      '      <div class="flex items-center gap-2"><span class="px-2 py-0.5 rounded-lg bg-emerald-600 text-white text-[11px] font-mono-num font-bold">' + S.esc(data.objectNumber) + '</span><span class="text-xs font-bold text-slate-500">Field Super-App · Режим показа</span></div>' +
      '      <div class="flex items-center gap-2">' + S.renderStageDropdown(store, { dark: false, align: 'right', compact: true }) + S.renderActionsMenu(store, { dark: false }) + '</div>' +
      '    </div>' +

      '    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">' +
      '      <div class="lg:col-span-5 space-y-4 lg:sticky lg:top-16">' +
      '        <div class="relative aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/4.3] rounded-[24px] overflow-hidden bg-slate-900 shadow-lg">' +
      '          <img src="' + S.esc(activePhoto.url) + '" alt="' + S.esc(activePhoto.caption) + '" data-action="open-lightbox" data-idx="' + st.activePhotoIdx + '" class="w-full h-full object-cover cursor-zoom-in" />' +
      '          <div class="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/40 pointer-events-none"></div>' +
      storyBars +
      '          <div class="absolute inset-y-12 left-0 w-1/3 cursor-pointer" data-action="photo-prev" aria-label="Назад"></div>' +
      '          <div class="absolute inset-y-12 right-0 w-1/3 cursor-pointer" data-action="photo-next" aria-label="Вперёд"></div>' +
      '          <div class="absolute bottom-4 inset-x-4 text-white space-y-2">' +
      '            <div class="flex flex-wrap gap-1.5"><span class="px-2 py-0.5 rounded-full bg-white/20 backdrop-blur-md text-[11px] font-bold">' + S.esc(deal.badge) + '</span><span class="px-2 py-0.5 rounded-full bg-emerald-500/80 text-[11px] font-bold">м. ' + S.esc(loc.metro) + '</span></div>' +
      '            <h1 class="font-outfit text-xl font-bold leading-snug">' + S.esc(deal.title) + '</h1>' +
      '            <div class="flex items-baseline justify-between gap-2"><span class="font-outfit text-2xl font-extrabold tabular-nums">' + S.esc(deal.priceMain) + '</span><span class="text-xs font-mono-num opacity-90">' + S.esc(deal.pricePerM2) + '</span></div>' +
      '          </div>' +
      '        </div>' +
      '        <div class="p-3.5 rounded-2xl bg-white border border-slate-200/80 space-y-2.5">' +
      '          <div class="grid grid-cols-4 gap-2 text-center">' +
      '            <div><div class="font-outfit text-lg font-bold">2</div><div class="text-[10.5px] text-slate-500">комн</div></div>' +
      '            <div><div class="font-outfit text-lg font-bold">64</div><div class="text-[10.5px] text-slate-500">м²</div></div>' +
      '            <div><div class="font-outfit text-lg font-bold">9/18</div><div class="text-[10.5px] text-slate-500">эт</div></div>' +
      '            <div><div class="font-outfit text-lg font-bold">2021</div><div class="text-[10.5px] text-slate-500">год</div></div>' +
      '          </div>' +
      S.renderInteractiveMap(store, Object.assign({}, opts, { heightClass: 'h-40' })) +
      '        </div>' +
      '      </div>' +

      '      <div class="lg:col-span-7 space-y-4">' +
      '        <nav class="flex items-center gap-1 p-1 rounded-2xl bg-white border border-slate-200/80 overflow-x-auto no-scrollbar">' +
      [{ id: 'actions', l: 'Пульт', ic: 'zap' }, { id: 'relations', l: 'Связи', ic: 'link-2', c: relCount }, { id: 'feed', l: 'Лента', ic: 'activity', c: st.feed.length }, { id: 'presentation', l: 'PDF', ic: 'presentation' }, { id: 'ads', l: 'Реклама', ic: 'megaphone' }, { id: 'access', l: 'Доступ', ic: 'shield' }].map(function (tb) {
        var on = p10Tab === tb.id;
        return '<button type="button" data-action="set-p10-tab" data-tab="' + tb.id + '" class="flex-1 h-9 px-3 rounded-xl inline-flex items-center justify-center gap-1.5 text-xs font-bold whitespace-nowrap cursor-pointer transition ' + (on ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100') + '"><i data-lucide="' + tb.ic + '" class="w-3.5 h-3.5"></i><span>' + tb.l + '</span>' + (tb.c != null ? '<span class="font-mono-num text-[10px] opacity-75">' + tb.c + '</span>' : '') + '</button>';
      }).join('') +
      '        </nav>' +
      sheetContent +
      '      </div>' +
      '    </div>' +
      '  </div>' +

      '  <div class="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 max-w-[96vw]">' +
      '    <div class="flex items-center gap-1 p-1.5 rounded-full bg-slate-950/95 backdrop-blur-lg text-white shadow-2xl border border-slate-700/80 overflow-x-auto no-scrollbar">' +
      '      <button type="button" data-action="demo-toast" data-msg="Звонок владельцу ' + S.esc(owner.phone) + '" class="tap-btn h-9 px-3 rounded-full bg-white/15 hover:bg-white/25 text-[11.5px] font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"><i data-lucide="phone" class="w-3.5 h-3.5 text-emerald-400"></i><span class="hidden sm:inline">Владелец</span></button>' +
      '      <button type="button" data-action="call-reached" class="tap-btn h-9 px-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-[11.5px] font-bold inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"><i data-lucide="check" class="w-3.5 h-3.5"></i><span>Дозвон</span></button>' +
      '      <button type="button" data-action="call-missed" class="tap-btn h-9 px-3 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 text-[11.5px] font-bold inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"><i data-lucide="phone-missed" class="w-3.5 h-3.5"></i><span>Недозвон</span></button>' +
      '      <button type="button" data-action="set-p10-tab" data-tab="relations" class="tap-btn h-9 px-3 rounded-full bg-white/15 hover:bg-white/25 text-[11.5px] font-bold inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"><i data-lucide="link-2" class="w-3.5 h-3.5"></i><span>Связи ' + relCount + '</span></button>' +
      '      <button type="button" data-action="set-p10-tab" data-tab="feed" class="tap-btn h-9 px-3 rounded-full bg-white/15 hover:bg-white/25 text-[11.5px] font-bold inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"><i data-lucide="activity" class="w-3.5 h-3.5"></i><span>Лента</span></button>' +
      '      <button type="button" data-action="set-p10-tab" data-tab="presentation" class="tap-btn h-9 px-3 rounded-full bg-white/15 hover:bg-white/25 text-[11.5px] font-bold inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"><i data-lucide="file-text" class="w-3.5 h-3.5"></i><span>PDF</span></button>' +
      '    </div>' +
      '  </div>' +
      '</div>'
    );
  };
})();
