(function () {
  'use strict';

  var S = window.CRM_SHARED;

  window.CRM_PROTOS = window.CRM_PROTOS || {};

  window.CRM_PROTOS.p1 = function renderProto1(store) {
    var st = store.getState();
    var data = store.getData();
    var deal = store.getDeal();
    var loc = data.location;
    var photos = data.photos;
    var opts = { dark: false, accent: 'blue', radius: 'rounded-xl' };

    var relCount = st.leads.length + st.deals.length + st.tasks.filter(function (t) { return !t.done; }).length;
    var tabs = [
      { id: 'detail', label: 'Обзор', icon: 'layout-dashboard' },
      { id: 'feed', label: 'Лента', icon: 'activity', count: st.feed.length },
      { id: 'relations', label: 'Связи', icon: 'link-2', count: relCount },
      { id: 'presentation', label: 'Презентация', icon: 'presentation' },
      { id: 'ads', label: 'Реклама', icon: 'megaphone' },
      { id: 'access', label: 'Доступ', icon: 'shield' }
    ];

    var secondary = S.renderSecondaryTab(store, opts);

    var mosaicHtml =
      '<div class="grid grid-cols-1 md:grid-cols-12 gap-2.5">' +
      '  <div class="md:col-span-7 relative aspect-[16/10] md:aspect-auto md:h-[340px] lg:h-[390px] rounded-2xl overflow-hidden bg-slate-200 group cursor-pointer" data-action="open-lightbox" data-idx="0">' +
      '    <img src="' + S.esc(photos[0].url) + '" alt="' + S.esc(photos[0].caption) + '" class="w-full h-full object-cover transition duration-500 group-hover:scale-[1.03]" />' +
      '    <div class="absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-transparent pointer-events-none"></div>' +
      '    <div class="absolute top-3 left-3 flex items-center gap-1.5">' +
      '      <span class="px-2.5 py-1 rounded-lg bg-slate-950/70 backdrop-blur-md text-white text-[11px] font-bold">' + S.esc(deal.badge) + '</span>' +
      '      <span class="px-2 py-1 rounded-lg bg-white/90 text-slate-900 text-[11px] font-bold inline-flex items-center gap-1"><i data-lucide="play" class="w-3 h-3 fill-rose-600 text-rose-600"></i>Видео ' + S.esc(data.videoDuration) + '</span>' +
      '    </div>' +
      '    <div class="absolute bottom-3 left-3 right-3 flex items-end justify-between text-white">' +
      '      <span class="text-xs font-semibold drop-shadow">' + S.esc(photos[0].caption) + '</span>' +
      '      <span class="px-2.5 py-1 rounded-lg bg-slate-950/70 backdrop-blur-md text-[11px] font-mono-num font-bold inline-flex items-center gap-1.5"><i data-lucide="maximize-2" class="w-3 h-3"></i>' + photos.length + ' фото</span>' +
      '    </div>' +
      '  </div>' +
      '  <div class="hidden md:grid md:col-span-5 grid-cols-2 grid-rows-2 gap-2.5 h-[340px] lg:h-[390px]">' +
      [1, 2, 3, 4].map(function (idx, pos) {
        var isLast = pos === 3;
        return (
          '<div class="relative rounded-2xl overflow-hidden bg-slate-200 group cursor-pointer" data-action="open-lightbox" data-idx="' + idx + '">' +
          '  <img src="' + S.esc(photos[idx].url) + '" alt="' + S.esc(photos[idx].caption) + '" class="w-full h-full object-cover transition duration-500 group-hover:scale-[1.04]" />' +
          (isLast
            ? '<div class="absolute inset-0 bg-slate-950/55 hover:bg-slate-950/45 transition flex flex-col items-center justify-center text-white">' +
              '<span class="text-lg font-extrabold font-mono-num">+' + (photos.length - 4) + ' фото</span>' +
              '<span class="text-[11px] font-semibold opacity-90 mt-0.5">Открыть галерею</span></div>'
            : '') +
          '</div>'
        );
      }).join('') +
      '  </div>' +
      '  <div class="grid grid-cols-4 gap-1.5 md:hidden">' +
      [1, 2, 3, 4].map(function (idx) {
        return '<button type="button" data-action="open-lightbox" data-idx="' + idx + '" class="aspect-[4/3] rounded-lg overflow-hidden bg-slate-200 cursor-pointer"><img src="' + S.esc(photos[idx].url) + '" alt="" class="w-full h-full object-cover" /></button>';
      }).join('') +
      '  </div>' +
      '</div>';

    var detailHtml =
      '<div class="space-y-8">' +
      '  <div class="flex flex-wrap items-center gap-x-8 gap-y-4 pb-6 border-b border-slate-200">' +
      '    <div><div class="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Комнат</div><div class="text-xl font-extrabold font-mono-num text-slate-900 mt-0.5">2</div></div>' +
      '    <div><div class="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Площадь</div><div class="text-xl font-extrabold font-mono-num text-slate-900 mt-0.5">64 <span class="text-xs font-semibold text-slate-500">/ 36 / 14 м²</span></div></div>' +
      '    <div><div class="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Этаж</div><div class="text-xl font-extrabold font-mono-num text-slate-900 mt-0.5">9 <span class="text-xs font-semibold text-slate-500">из 18</span></div></div>' +
      '    <div><div class="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Потолки</div><div class="text-xl font-extrabold font-mono-num text-slate-900 mt-0.5">2.85 <span class="text-xs font-semibold text-slate-500">м</span></div></div>' +
      '    <div><div class="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Год дома</div><div class="text-xl font-extrabold font-mono-num text-slate-900 mt-0.5">2021</div></div>' +
      '  </div>' +

      '  <section class="space-y-3">' +
      '    <div class="flex flex-wrap items-center justify-between gap-2">' +
      '      <h3 class="text-sm font-extrabold text-slate-900 tracking-tight">Локация и окружение</h3>' +
      '      <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-[11px] font-bold"><i data-lucide="train-front" class="w-3.5 h-3.5"></i>м. ' + S.esc(loc.metro) + ' · ' + S.esc(loc.metroWalk) + '</span>' +
      '    </div>' +
      '    <p class="text-xs font-semibold text-slate-700 flex items-center gap-1.5"><i data-lucide="map-pin" class="w-3.5 h-3.5 text-[#043f88] shrink-0"></i><span>' + S.esc(loc.shortAddress) + ' — <span class="text-slate-500 font-normal">' + S.esc(loc.landmark) + '</span></span></p>' +
      '    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">' +
      '      <div class="lg:col-span-7">' + S.renderInteractiveMap(store, Object.assign({}, opts, { heightClass: 'h-60' })) + '</div>' +
      '      <div class="lg:col-span-5">' + S.renderPoiList(store, opts) + '</div>' +
      '    </div>' +
      '  </section>' +

      '  <section class="space-y-2.5 pt-6 border-t border-slate-200">' +
      '    <h3 class="text-sm font-extrabold text-slate-900 tracking-tight">Описание объекта</h3>' +
      '    <p class="text-[13.5px] leading-relaxed text-slate-700 max-w-[70ch]">' + S.esc(deal.description) + '</p>' +
      '  </section>' +

      '  <section class="space-y-3 pt-6 border-t border-slate-200">' +
      '    <h3 class="text-sm font-extrabold text-slate-900 tracking-tight">Характеристики</h3>' +
      S.renderSpecsGroups(store, Object.assign({}, opts, { flat: true })) +
      '  </section>' +

      '  <section class="space-y-3 pt-6 border-t border-slate-200">' +
      '    <h3 class="text-sm font-extrabold text-slate-900 tracking-tight">Удобства и автономность</h3>' +
      S.renderAmenitiesBlock(store, opts) +
      '  </section>' +

      '  <section class="space-y-3 pt-6 border-t border-slate-200">' +
      '    <h3 class="text-sm font-extrabold text-slate-900 tracking-tight">Документы права собственности</h3>' +
      S.renderDocumentsBlock(store, opts) +
      '  </section>' +

      S.renderAuditFooter(store, opts) +
      '</div>';

    var archiveBanner = st.isArchived
      ? '<div class="mb-4 px-4 py-2.5 rounded-xl bg-amber-50 border border-amber-200 flex flex-wrap items-center justify-between gap-2 text-xs text-amber-900 font-semibold">' +
        '<span class="inline-flex items-center gap-2"><i data-lucide="archive" class="w-4 h-4 text-amber-600"></i>Объект находится в архиве (демо-состояние).</span>' +
        '<button type="button" data-action="restore-object" class="px-3 py-1 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold cursor-pointer">Восстановить</button></div>'
      : '';

    return (
      '<div class="font-manrope bg-[#f7f9fc] text-slate-900 min-h-[calc(100vh-48px)] pb-14">' +
      '  <header class="bg-white border-b border-slate-200/90 sticky top-12 z-30">' +
      '    <div class="max-w-[1440px] mx-auto px-4 sm:px-6 min-h-[58px] py-2 flex flex-wrap items-center justify-between gap-3">' +
      '      <div class="flex items-center gap-3 min-w-0 flex-1">' +
      '        <button type="button" data-action="demo-toast" data-msg="Возврат к списку объектов (демо)" aria-label="Назад" class="w-8 h-8 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-600 flex items-center justify-center shrink-0 cursor-pointer"><i data-lucide="arrow-left" class="w-4 h-4"></i></button>' +
      '        <div class="min-w-0 flex-1">' +
      '          <div class="flex items-center gap-2">' +
      '            <span class="font-mono-num text-[11px] font-bold px-1.5 py-0.5 rounded bg-blue-50 text-[#043f88] border border-blue-100">' + S.esc(data.objectNumber) + '</span>' +
      '            <span class="text-[11px] font-semibold text-slate-400 truncate hidden sm:inline">CRM Объект · ' + S.esc(deal.label) + '</span>' +
      '          </div>' +
      '          <h1 class="text-sm sm:text-[15px] font-extrabold text-slate-900 truncate leading-snug">' + S.esc(deal.title) + '</h1>' +
      '        </div>' +
      '      </div>' +
      '      <div class="flex items-center gap-2 shrink-0 flex-wrap">' +
      S.renderStageDropdown(store, { dark: false, align: 'right', compact: true }) +
      '        <button type="button" data-action="toggle-favorite" aria-label="В избранное" class="tap-btn h-8 w-8 rounded-lg border ' + (st.isFavorite ? 'bg-amber-50 border-amber-200 text-amber-500' : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50') + ' flex items-center justify-center cursor-pointer"><i data-lucide="star" class="w-4 h-4 ' + (st.isFavorite ? 'fill-amber-400' : '') + '"></i></button>' +
      '        <button type="button" data-action="demo-toast" data-msg="Открыта форма редактирования #904 (демо)" class="tap-btn h-8 px-3 rounded-lg bg-[#043f88] hover:bg-[#03326c] text-white text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"><i data-lucide="pencil" class="w-3.5 h-3.5"></i><span class="hidden sm:inline">Редактировать</span></button>' +
      S.renderActionsMenu(store, { dark: false }) +
      '      </div>' +
      '    </div>' +
      '  </header>' +

      '  <div class="max-w-[1440px] mx-auto px-4 sm:px-6 pt-5 space-y-6">' +
      archiveBanner +
      mosaicHtml +

      '    <div class="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">' +
      '      <div class="xl:col-span-8 bg-white rounded-2xl border border-slate-200/90 overflow-hidden">' +
      '        <nav class="flex items-center gap-1 px-4 sm:px-6 border-b border-slate-200 overflow-x-auto no-scrollbar">' +
      tabs.map(function (tb) {
        var on = st.activeTab === tb.id;
        return (
          '<button type="button" data-action="set-tab" data-tab="' + tb.id + '" ' +
          'class="relative h-12 px-3 inline-flex items-center gap-1.5 text-xs font-bold whitespace-nowrap shrink-0 transition cursor-pointer ' +
          (on ? 'text-[#043f88]' : 'text-slate-500 hover:text-slate-900') + '">' +
          '<i data-lucide="' + tb.icon + '" class="w-3.5 h-3.5"></i>' +
          '<span>' + tb.label + '</span>' +
          (tb.count != null ? '<span class="font-mono-num text-[10.5px] px-1.5 py-0.5 rounded-full ' + (on ? 'bg-blue-50 text-[#043f88]' : 'bg-slate-100 text-slate-500') + '">' + tb.count + '</span>' : '') +
          (on ? '<span class="absolute bottom-0 left-2 right-2 h-0.5 bg-[#043f88] rounded-full"></span>' : '') +
          '</button>'
        );
      }).join('') +
      '        </nav>' +
      '        <div class="p-5 sm:p-6">' + (secondary !== null ? secondary : detailHtml) + '</div>' +
      '      </div>' +

      '      <aside class="xl:col-span-4 xl:sticky xl:top-[122px] space-y-4">' +
      '        <div class="bg-white rounded-2xl border border-slate-200/90 p-5 space-y-3.5">' +
      '          <div class="flex items-start justify-between gap-2">' +
      '            <div>' +
      '              <div class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Стоимость · ' + S.esc(deal.label) + '</div>' +
      '              <div class="flex items-baseline gap-1.5 mt-1">' +
      '                <span class="text-2xl sm:text-[26px] font-extrabold font-mono-num tracking-tight text-slate-900">' + S.esc(deal.priceMain) + '</span>' +
      (deal.priceSuffix ? '<span class="text-xs font-semibold text-slate-500">' + S.esc(deal.priceSuffix) + '</span>' : '') +
      '              </div>' +
      '            </div>' +
      '            <span class="inline-flex items-center gap-0.5 px-2 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-mono-num font-bold shrink-0" title="Было ' + S.esc(deal.priceChange.from) + '">▼ ' + S.esc(deal.priceChange.label) + '</span>' +
      '          </div>' +
      '          <div class="flex flex-wrap items-center gap-2 text-xs font-mono-num">' +
      '            <span class="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-bold">' + S.esc(deal.pricePerM2) + '</span>' +
      deal.conversions.map(function (cv) {
        return '<span class="px-2 py-0.5 rounded-md border border-slate-200 text-slate-600 font-semibold">' + S.esc(cv.code) + ' ' + S.esc(cv.value) + '</span>';
      }).join('') +
      '          </div>' +
      '          <div class="flex items-center gap-2 pt-2 border-t border-slate-100">' +
      '            <button type="button" data-action="copy-link" class="tap-btn flex-1 h-9 rounded-xl border border-slate-300 bg-slate-50 hover:bg-slate-100 text-[#043f88] text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"><i data-lucide="link-2" class="w-3.5 h-3.5"></i><span>Скопировать ссылку</span></button>' +
      '            <button type="button" data-action="demo-toast" data-msg="Поделиться в Telegram (демо)" aria-label="Telegram" class="w-9 h-9 rounded-xl border border-sky-200 bg-sky-50 text-sky-600 hover:bg-sky-500 hover:text-white flex items-center justify-center transition cursor-pointer"><i data-lucide="send" class="w-4 h-4"></i></button>' +
      '            <button type="button" data-action="demo-toast" data-msg="Поделиться в WhatsApp (демо)" aria-label="WhatsApp" class="w-9 h-9 rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white flex items-center justify-center transition cursor-pointer"><i data-lucide="message-circle" class="w-4 h-4"></i></button>' +
      '          </div>' +
      '        </div>' +

      '        <div class="bg-white rounded-2xl border border-slate-200/90 p-5">' + S.renderCallCheckBlock(store, opts) + '</div>' +
      '        <div class="bg-white rounded-2xl border border-slate-200/90 p-5">' + S.renderOwnerBlock(store, opts) + '</div>' +
      '        <div class="bg-white rounded-2xl border border-slate-200/90 p-5">' + S.renderAgentBlock(store, opts) + '</div>' +
      '        <div class="bg-white rounded-2xl border border-slate-200/90 p-5">' + S.renderViewsWidget(store, opts) + '</div>' +
      '      </aside>' +
      '    </div>' +
      '  </div>' +
      '</div>'
    );
  };
})();
