(function () {
  'use strict';

  var S = window.CRM_SHARED;
  var L = window.CRM_LEAD_UI;
  window.CRM_PROTOS = window.CRM_PROTOS || {};

  // 05 · App-Hub 3×3 (ZERO Sidebars · Cohesive Monochrome + Emerald Live Preview Tiles + Drill-down)
  window.CRM_PROTOS.p5 = function renderProto05(store) {
    var st = store.getState();
    var opts = { dark: false, accent: 'emerald', radius: 'rounded-2xl' };

    if (st.entity === 'lead' && L) {
      var ld = store.getLeadData();
      var primary = ld.clients[0];
      var lSec = L.renderLeadSecondaryTab(store, opts);
      var lCounts = L.getLeadNavCounts(store);
      var lTitles = L.getLeadTabTitles();
      var lLatest = st.leadFeed[0];
      var activeDeal = st.deals[0];
      var lMissed = st.leadCall.consecutiveMissed;
      var likes = st.leadMatches.filter(function (m) { return m.reaction === 'LIKE'; }).length;

      var leadHubHome =
        '<div class="space-y-4">' +
        L.renderLeadArchivedBanner(store) +
        '  <section class="surface-card p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">' +
        '    <div class="flex items-start sm:items-center gap-4 min-w-0 flex-1">' +
        '      <div class="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-200 text-[#059669] text-lg font-extrabold flex items-center justify-center shrink-0">' + S.esc(primary.initials) + '</div>' +
        '      <div class="min-w-0 space-y-1.5">' +
        '        <div class="flex flex-wrap items-center gap-2"><span class="font-mono-num text-[11px] font-extrabold px-2 py-0.5 rounded bg-emerald-50 text-[#059669] border border-emerald-200">' + S.esc(ld.number) + '</span><span class="text-xs font-bold text-slate-500">' + S.esc(primary.name) + ' · ' + S.esc(ld.timeframe) + '</span></div>' +
        '        <h1 class="text-base sm:text-xl font-extrabold text-slate-900 leading-snug">' + S.esc(ld.title) + '</h1>' +
        '        <div class="flex flex-wrap items-baseline gap-2.5"><span class="text-xl font-extrabold font-mono-num text-slate-900">' + S.esc(ld.budgetLabel) + '</span><span class="text-xs text-slate-500">' + S.esc(ld.district) + ' · м. ' + S.esc(ld.metros[0]) + '</span></div>' +
        '      </div>' +
        '    </div>' +
        '    <div class="flex flex-wrap lg:flex-col items-stretch gap-2 shrink-0 lg:w-52">' +
        L.renderLeadStageDropdown(store, { align: 'right', compact: true }) +
        '      <div class="grid grid-cols-2 gap-1.5">' +
        '        <button type="button" data-action="lead-call-reached" class="tap-btn h-8 rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 text-[11px] font-bold cursor-pointer">Дозвон</button>' +
        '        <button type="button" data-action="lead-call-missed" class="tap-btn h-8 rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-800 text-[11px] font-bold cursor-pointer">Недозвон</button>' +
        '      </div>' +
        '      <button type="button" data-action="demo-toast" data-msg="Звонок клиенту ' + S.esc(primary.phone) + '" class="tap-btn h-8 rounded-lg bg-[#059669] hover:bg-[#047857] text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"><i data-lucide="phone" class="w-3.5 h-3.5"></i><span>Позвонить</span></button>' +
        '    </div>' +
        '  </section>' +

        '  <section class="surface-card p-3.5">' + L.renderLeadFunnelBar(store, opts) + '</section>' +

        '  <section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">' +
        '    <button type="button" data-action="set-lead-tab" data-tab="lead_brief" class="surface-card tile-hover p-4 text-left hover:border-emerald-400 cursor-pointer flex flex-col justify-between gap-3 group">' +
        '      <div class="flex items-start justify-between"><span class="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 text-[#059669] flex items-center justify-center"><i data-lucide="clipboard-list" class="w-5 h-5"></i></span><span class="text-xs font-bold text-[#059669] group-hover:translate-x-0.5 transition">→</span></div>' +
        '      <div><div class="text-sm font-extrabold text-slate-900">Параметры и бриф</div><div class="text-xs text-slate-500 mt-0.5 font-mono-num">2 комн · 55–75 м² · 5–16 эт</div></div>' +
        '      <div class="flex flex-wrap gap-1 text-[10.5px] font-semibold"><span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700">Генератор</span><span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700">С котом</span><span class="px-2 py-0.5 rounded bg-rose-50 text-rose-700">3 стоп-фактора</span></div>' +
        '    </button>' +

        '    <button type="button" data-action="set-lead-tab" data-tab="lead_matches" data-testid="lead-hub-tile-matches" class="surface-card tile-hover p-4 text-left hover:border-emerald-400 cursor-pointer flex flex-col justify-between gap-3 group">' +
        '      <div class="flex items-start justify-between"><span class="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center"><i data-lucide="building-2" class="w-5 h-5"></i></span><span class="font-mono-num text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-[#059669]">' + lCounts.matches + '</span></div>' +
        '      <div class="grid grid-cols-3 gap-1.5">' + st.leadMatches.slice(0, 3).map(function (m) { return '<div class="relative h-12 rounded-lg overflow-hidden bg-slate-200"><img src="' + S.esc(m.photoUrl) + '" alt="" class="w-full h-full object-cover" /><span class="absolute bottom-0.5 right-0.5 px-1 rounded bg-slate-950/75 text-white font-mono-num text-[9px] font-bold">' + m.match + '%</span></div>'; }).join('') + '</div>' +
        '      <div><div class="text-sm font-extrabold text-slate-900">Подборка объектов</div><div class="text-xs text-slate-500 mt-0.5">Основной: #904 · +' + st.leadCandidates.length + ' в автоподборе</div></div>' +
        '    </button>' +

        '    <button type="button" data-action="set-lead-tab" data-tab="lead_location" class="surface-card tile-hover p-4 text-left hover:border-emerald-400 cursor-pointer flex flex-col justify-between gap-3 group">' +
        '      <div class="flex items-start justify-between"><span class="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center"><i data-lucide="map-pin" class="w-5 h-5"></i></span><span class="text-xs font-bold text-[#059669] group-hover:translate-x-0.5 transition">→</span></div>' +
        '      <div><div class="text-sm font-extrabold text-slate-900">Локация поиска</div><div class="text-xs text-slate-500 mt-0.5">м. ' + S.esc(ld.metros.join(', ')) + '</div></div>' +
        '      <div class="text-[11px] font-semibold text-slate-600">' + S.esc(ld.district) + ' · радиус 1.2 км</div>' +
        '    </button>' +

        '    <button type="button" data-action="set-lead-tab" data-tab="lead_client" class="surface-card tile-hover p-4 text-left hover:border-emerald-400 cursor-pointer flex flex-col justify-between gap-3 group">' +
        '      <div class="flex items-start justify-between"><span class="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center"><i data-lucide="phone-call" class="w-5 h-5"></i></span><span class="text-[10.5px] font-bold px-2 py-0.5 rounded-full ' + (lMissed >= 3 ? 'bg-rose-50 text-rose-700' : 'bg-emerald-50 text-emerald-700') + '">' + (lMissed > 0 ? ('Недозвон ' + lMissed + '/5') : 'На связи') + '</span></div>' +
        '      <div><div class="text-sm font-extrabold text-slate-900">Клиент и прозвон</div><div class="text-xs text-slate-500 mt-0.5">' + S.esc(primary.name) + ' (+1 созаявитель)</div></div>' +
        '      <div class="text-[11px] font-mono-num text-slate-600">' + S.esc(primary.phone) + '</div>' +
        '    </button>' +

        '    <button type="button" data-action="set-lead-tab" data-tab="lead_relations" class="surface-card tile-hover p-4 text-left hover:border-emerald-400 cursor-pointer flex flex-col justify-between gap-3 group">' +
        '      <div class="flex items-start justify-between"><span class="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center"><i data-lucide="handshake" class="w-5 h-5"></i></span><span class="font-mono-num text-xs font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">' + lCounts.relations + '</span></div>' +
        '      <div><div class="text-sm font-extrabold text-slate-900">Сделки и оферы</div><div class="text-xs text-slate-500 mt-0.5">Сделка #' + S.esc(activeDeal.id) + ' · Оферов: ' + st.leadOffers.length + '</div></div>' +
        '      <div class="text-[11px] font-semibold text-[#059669]">Договор подбора ' + S.esc(ld.agreement.number) + '</div>' +
        '    </button>' +

        '    <button type="button" data-action="set-lead-tab" data-tab="lead_feed" class="surface-card tile-hover p-4 text-left hover:border-emerald-400 cursor-pointer flex flex-col justify-between gap-3 group">' +
        '      <div class="flex items-start justify-between"><span class="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center"><i data-lucide="activity" class="w-5 h-5"></i></span><span class="font-mono-num text-xs font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">' + lCounts.feed + '</span></div>' +
        '      <div><div class="text-sm font-extrabold text-slate-900">Лента событий</div><div class="text-xs text-slate-500 mt-0.5 truncate">' + (lLatest ? S.esc(lLatest.title) : 'Пусто') + '</div></div>' +
        '      <div class="text-[11px] font-semibold text-[#059669]">Звонки, показы, заметки →</div>' +
        '    </button>' +

        '    <button type="button" data-action="set-lead-tab" data-tab="lead_presentation" class="surface-card tile-hover p-4 text-left hover:border-emerald-400 cursor-pointer flex flex-col justify-between gap-3 group">' +
        '      <div class="flex items-start justify-between"><span class="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 text-[#059669] flex items-center justify-center"><i data-lucide="presentation" class="w-5 h-5"></i></span><span class="font-mono-num text-[11px] font-bold text-[#059669]">👍 ' + likes + '</span></div>' +
        '      <div><div class="text-sm font-extrabold text-slate-900">Подборка клиенту</div><div class="text-xs text-slate-500 mt-0.5">Ссылка /p/lead-312 · ' + st.leadPres.propIds.length + ' объекта</div></div>' +
        '      <div class="text-[11px] font-semibold text-slate-600">Реакции клиента и водяной знак</div>' +
        '    </button>' +

        '    <button type="button" data-action="open-property-from-lead" class="surface-card tile-hover p-4 text-left hover:border-emerald-400 cursor-pointer flex flex-col justify-between gap-3 group">' +
        '      <div class="flex items-start justify-between"><span class="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 text-[#059669] flex items-center justify-center"><i data-lucide="arrow-up-right" class="w-5 h-5"></i></span><span class="font-mono-num text-[11px] font-bold text-emerald-700">96%</span></div>' +
        '      <div><div class="text-sm font-extrabold text-slate-900">Основной объект #904</div><div class="text-xs text-slate-500 mt-0.5">24 500 UAH · ЖК «Парковый Квартал»</div></div>' +
        '      <div class="text-[11px] font-bold text-[#059669]">Перейти в карточку объекта →</div>' +
        '    </button>' +

        '    <button type="button" data-action="set-lead-tab" data-tab="lead_access" class="surface-card tile-hover p-4 text-left hover:border-emerald-400 cursor-pointer flex flex-col justify-between gap-3 group">' +
        '      <div class="flex items-start justify-between"><span class="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center"><i data-lucide="shield" class="w-5 h-5"></i></span><span class="text-[10.5px] font-bold px-2 py-0.5 rounded-full ' + (st.leadArchived ? 'bg-rose-50 text-rose-700' : 'bg-emerald-50 text-emerald-700') + '">' + (st.leadArchived ? 'Архив' : 'Активна') + '</span></div>' +
        '      <div><div class="text-sm font-extrabold text-slate-900">Доступ и история</div><div class="text-xs text-slate-500 mt-0.5">Матрица прав и отмена заявки</div></div>' +
        '      <div class="text-[11px] font-semibold text-slate-600">Создала: ' + S.esc(ld.createdBy) + '</div>' +
        '    </button>' +
        '  </section>' +
        '</div>';

      var leadDrilled =
        '<div class="space-y-4">' +
        L.renderLeadArchivedBanner(store) +
        '  <header class="surface-card px-4 py-3 flex flex-wrap items-center justify-between gap-3">' +
        '    <div class="flex items-center gap-3 min-w-0">' +
        '      <button type="button" data-action="set-lead-tab" data-tab="lead_summary" data-testid="lead-hub-back-btn" class="tap-btn h-9 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer"><i data-lucide="arrow-left" class="w-4 h-4"></i><span>Все разделы</span></button>' +
        '      <div class="min-w-0"><h1 class="text-sm sm:text-base font-extrabold text-slate-900 truncate">' + S.esc(lTitles[st.leadTab] || 'Раздел') + '</h1><p class="text-[11px] text-slate-500 truncate">Заявка ' + S.esc(ld.number) + ' · ' + S.esc(primary.name) + '</p></div>' +
        '    </div>' +
        '    <div class="flex items-center gap-2 shrink-0"><span class="font-mono-num text-xs font-extrabold text-[#059669] hidden sm:inline">' + S.esc(ld.budgetShort) + '</span>' + L.renderLeadStageDropdown(store, { align: 'right', compact: true }) + '</div>' +
        '  </header>' +
        '  <div class="surface-card p-5 sm:p-6">' + lSec + '</div>' +
        '</div>';

      return (
        '<div class="font-onest theme-emerald bg-[#f3f6f4] text-slate-900 min-h-[calc(100vh-48px)] p-4 sm:p-6">' +
        '  <div class="max-w-[1320px] mx-auto">' + (lSec !== null ? leadDrilled : leadHubHome) + '</div>' +
        '</div>'
      );
    }

    // ── OBJECT MODE (#904) — Cohesive Emerald + Slate Monochrome Icon Discipline ──
    var data = store.getData();
    var deal = store.getDeal();
    var loc = data.location;
    var photos = data.photos;
    var cover = photos[st.coverPhotoIdx || 0] || photos[0];
    var owner = data.owners[0];
    var activeDeal = st.deals[0];
    var counts = S.getNavCounts(store);
    var secondary = S.renderSecondaryTab(store, opts);
    var latestEv = st.feed[0];
    var enabledAds = st.ads.filter(function (a) { return a.enabled; }).length;
    var missed = st.call.consecutiveMissed;

    var tabMeta = {
      info: { title: 'Об объекте', sub: 'Паспорт, описание и 27 характеристик' },
      media: { title: 'Медиа и файлы', sub: 'Галерея, видеообзор и документы БТИ' },
      location: { title: 'Локация', sub: 'Карта, POI, адрес и аналоги в ЖК' },
      contacts: { title: 'Контакты и прозвон', sub: 'Собственники, ключи и трекер 5/5' },
      relations: { title: 'Связи и сделки', sub: 'Сделка #D-418, лиды и задачи' },
      feed: { title: 'Лента', sub: 'Таймлайн событий и чат OLX' },
      presentation: { title: 'Презентация', sub: 'A4 PDF-конструктор' },
      ads: { title: 'Реклама и аналитика', sub: 'Площадки, CTR и просмотры' },
      access: { title: 'Доступ и история', sub: 'Права видимости и аудит' }
    };

    var hubHome =
      '<div class="space-y-5">' +
      '  <section class="surface-card p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">' +
      '    <div class="flex flex-col sm:flex-row sm:items-center gap-4 min-w-0 flex-1">' +
      '      <button type="button" data-action="open-lightbox" data-idx="' + (st.coverPhotoIdx || 0) + '" class="relative w-full sm:w-48 h-[140px] sm:h-[124px] rounded-2xl overflow-hidden bg-slate-200 shrink-0 cursor-zoom-in group">' +
      '        <img src="' + S.esc(cover.url) + '" alt="" class="w-full h-full object-cover transition group-hover:scale-[1.03]" />' +
      '        <span class="absolute top-2 left-2 px-2 py-0.5 rounded-lg bg-white/95 text-slate-900 font-mono-num text-[10.5px] font-extrabold">' + S.esc(data.objectNumber) + '</span>' +
      '        <span class="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-slate-950/75 text-white font-mono-num text-[10.5px] font-bold">' + photos.length + ' фото</span>' +
      '      </button>' +
      '      <div class="min-w-0 space-y-2">' +
      '        <h1 class="text-base sm:text-xl font-extrabold text-slate-900 leading-snug">' + S.esc(deal.title) + '</h1>' +
      '        <p class="text-xs text-slate-500">' + S.esc(loc.compactAddress) + ' · м. ' + S.esc(loc.metro) + '</p>' +
      '        <div class="flex flex-wrap items-baseline gap-2.5">' +
      '          <span class="text-2xl font-extrabold font-mono-num text-slate-900">' + S.esc(deal.priceMain) + '</span>' +
      '          <span class="text-xs text-slate-500">' + S.esc(deal.priceSuffix) + '</span>' +
      '          <span class="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-mono-num font-bold">' + data.marketBenchmark.deltaPct + '% рынок</span>' +
      '        </div>' +
      '      </div>' +
      '    </div>' +
      '    <div class="flex flex-wrap lg:flex-col items-stretch gap-2 shrink-0 lg:w-52">' +
      S.renderStageDropdown(store, { dark: false, align: 'right', compact: true }) +
      '      <div class="grid grid-cols-2 gap-1.5">' +
      '        <button type="button" data-action="call-reached" class="tap-btn h-8 rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 text-[11px] font-bold cursor-pointer">Дозвон</button>' +
      '        <button type="button" data-action="call-missed" class="tap-btn h-8 rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-800 text-[11px] font-bold cursor-pointer">Недозвон</button>' +
      '      </div>' +
      '      <button type="button" data-action="demo-toast" data-msg="Звонок владельцу ' + S.esc(owner.phone) + '" class="tap-btn h-8 rounded-lg bg-[#059669] hover:bg-[#047857] text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"><i data-lucide="phone" class="w-3.5 h-3.5"></i><span>Позвонить</span></button>' +
      '    </div>' +
      '  </section>' +

      '  <section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">' +
      '    <button type="button" data-action="set-tab" data-tab="info" data-testid="hub-tile-info" class="surface-card tile-hover p-4 text-left hover:border-emerald-400 cursor-pointer flex flex-col justify-between gap-3 group">' +
      '      <div class="flex items-start justify-between"><span class="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 text-[#059669] flex items-center justify-center"><i data-lucide="file-sliders" class="w-5 h-5"></i></span><span class="text-xs font-bold text-[#059669] group-hover:translate-x-0.5 transition">→</span></div>' +
      '      <div><div class="text-sm font-extrabold text-slate-900">Об объекте</div><div class="text-xs text-slate-500 mt-0.5 font-mono-num">2 комн · 64 м² · 9/18 эт · 2.85 м</div></div>' +
      '      <div class="flex flex-wrap gap-1 text-[10.5px] font-semibold"><span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700">Генератор</span><span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700">Укрытие</span><span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700">27 параметров</span></div>' +
      '    </button>' +

      '    <button type="button" data-action="set-tab" data-tab="media" class="surface-card tile-hover p-4 text-left hover:border-emerald-400 cursor-pointer flex flex-col justify-between gap-3 group">' +
      '      <div class="flex items-start justify-between"><span class="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center"><i data-lucide="images" class="w-5 h-5"></i></span><span class="font-mono-num text-xs font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">' + counts.media + '</span></div>' +
      '      <div class="grid grid-cols-4 gap-1.5">' + photos.slice(0, 4).map(function (p) { return '<img src="' + S.esc(p.url) + '" alt="" class="h-11 w-full rounded-lg object-cover" />'; }).join('') + '</div>' +
      '      <div><div class="text-sm font-extrabold text-slate-900">Медиа и файлы</div><div class="text-xs text-slate-500 mt-0.5">' + photos.length + ' фото · Видео ' + S.esc(data.videoDuration) + ' · ' + data.documents.length + ' PDF</div></div>' +
      '    </button>' +

      '    <button type="button" data-action="set-tab" data-tab="location" class="surface-card tile-hover p-4 text-left hover:border-emerald-400 cursor-pointer flex flex-col justify-between gap-3 group">' +
      '      <div class="flex items-start justify-between"><span class="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center"><i data-lucide="map-pin" class="w-5 h-5"></i></span><span class="text-xs font-bold text-[#059669] group-hover:translate-x-0.5 transition">→</span></div>' +
      '      <div><div class="text-sm font-extrabold text-slate-900">Локация и аналоги</div><div class="text-xs text-slate-500 mt-0.5">м. ' + S.esc(loc.metro) + ' · ' + S.esc(loc.metroWalk) + '</div></div>' +
      '      <div class="text-[11px] font-semibold text-slate-600 truncate">' + S.esc(loc.district) + ' · ' + data.complexPeers.length + ' аналога в этом ЖК</div>' +
      '    </button>' +

      '    <button type="button" data-action="set-tab" data-tab="contacts" class="surface-card tile-hover p-4 text-left hover:border-emerald-400 cursor-pointer flex flex-col justify-between gap-3 group">' +
      '      <div class="flex items-start justify-between"><span class="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center"><i data-lucide="phone-call" class="w-5 h-5"></i></span><span class="text-[10.5px] font-bold px-2 py-0.5 rounded-full ' + (missed >= 3 ? 'bg-rose-50 text-rose-700' : 'bg-emerald-50 text-emerald-700') + '">' + (missed > 0 ? ('Недозвон ' + missed + '/5') : 'Дозвон ок') + '</span></div>' +
      '      <div><div class="text-sm font-extrabold text-slate-900">Контакты и прозвон</div><div class="text-xs text-slate-500 mt-0.5">' + S.esc(owner.name) + ' (+1 сособств.)</div></div>' +
      '      <div class="text-[11px] font-semibold text-slate-600 truncate">' + S.esc(data.keysAndViewing.keysLocation) + '</div>' +
      '    </button>' +

      '    <button type="button" data-action="set-tab" data-tab="relations" class="surface-card tile-hover p-4 text-left hover:border-emerald-400 cursor-pointer flex flex-col justify-between gap-3 group">' +
      '      <div class="flex items-start justify-between"><span class="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 text-[#059669] flex items-center justify-center"><i data-lucide="link-2" class="w-5 h-5"></i></span><span class="font-mono-num text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-[#059669]">' + counts.relations + '</span></div>' +
      '      <div><div class="text-sm font-extrabold text-slate-900">Связи и сделки</div><div class="text-xs text-slate-500 mt-0.5">Сделка #' + S.esc(activeDeal.id) + ' · ' + S.esc(activeDeal.nextStep) + '</div></div>' +
      '      <div class="text-[11px] font-bold text-[#059669]">' + st.leads.length + ' подходящих заявок (до 96%)</div>' +
      '    </button>' +

      '    <button type="button" data-action="set-tab" data-tab="feed" class="surface-card tile-hover p-4 text-left hover:border-emerald-400 cursor-pointer flex flex-col justify-between gap-3 group">' +
      '      <div class="flex items-start justify-between"><span class="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center"><i data-lucide="activity" class="w-5 h-5"></i></span><span class="font-mono-num text-xs font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">' + counts.feed + '</span></div>' +
      '      <div><div class="text-sm font-extrabold text-slate-900">Лента событий</div><div class="text-xs text-slate-500 mt-0.5 truncate">' + (latestEv ? S.esc(latestEv.title) : 'Пусто') + '</div></div>' +
      '      <div class="text-[11px] font-semibold text-[#059669]">Заметки, звонки, чат OLX →</div>' +
      '    </button>' +

      '    <button type="button" data-action="set-tab" data-tab="presentation" class="surface-card tile-hover p-4 text-left hover:border-emerald-400 cursor-pointer flex flex-col justify-between gap-3 group">' +
      '      <div class="flex items-start justify-between"><span class="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center"><i data-lucide="presentation" class="w-5 h-5"></i></span><span class="text-[10.5px] font-mono-num font-bold uppercase px-2 py-0.5 rounded bg-slate-100 text-slate-700">' + S.esc(st.pres.theme) + '</span></div>' +
      '      <div><div class="text-sm font-extrabold text-slate-900">PDF-презентация</div><div class="text-xs text-slate-500 mt-0.5">Конструктор A4 для клиентов</div></div>' +
      '      <div class="text-[11px] font-semibold text-slate-600">Выбрано ' + st.pres.photoIds.length + ' фото · Водяной знак ' + (st.pres.watermarks === 'YES' ? 'ВКЛ' : 'ВЫКЛ') + '</div>' +
      '    </button>' +

      '    <button type="button" data-action="set-tab" data-tab="ads" class="surface-card tile-hover p-4 text-left hover:border-emerald-400 cursor-pointer flex flex-col justify-between gap-3 group">' +
      '      <div class="flex items-start justify-between"><span class="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center"><i data-lucide="bar-chart-3" class="w-5 h-5"></i></span><span class="font-mono-num text-xs font-bold text-[#059669]">' + data.marketBenchmark.readinessPct + '%</span></div>' +
      '      <div><div class="text-sm font-extrabold text-slate-900">Реклама и аналитика</div><div class="text-xs text-slate-500 mt-0.5 font-mono-num">' + data.views.views30d + ' просм. / 30д · ' + data.views.totalViews + ' всего</div></div>' +
      '      <div class="text-[11px] font-semibold text-slate-600">' + enabledAds + ' из ' + st.ads.length + ' площадок активно</div>' +
      '    </button>' +

      '    <button type="button" data-action="set-tab" data-tab="access" class="surface-card tile-hover p-4 text-left hover:border-emerald-400 cursor-pointer flex flex-col justify-between gap-3 group">' +
      '      <div class="flex items-start justify-between"><span class="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center"><i data-lucide="shield" class="w-5 h-5"></i></span><span class="text-[10.5px] font-bold px-2 py-0.5 rounded-full ' + (st.isArchived ? 'bg-rose-50 text-rose-700' : 'bg-emerald-50 text-emerald-700') + '">' + (st.isArchived ? 'Архив' : 'Активен') + '</span></div>' +
      '      <div><div class="text-sm font-extrabold text-slate-900">Доступ и история</div><div class="text-xs text-slate-500 mt-0.5">Права, аудит и перенос в архив</div></div>' +
      '      <div class="text-[11px] font-semibold text-slate-600">Создал: ' + S.esc(data.audit.createdBy) + '</div>' +
      '    </button>' +
      '  </section>' +
      '</div>';

    var curMeta = tabMeta[st.activeTab] || { title: 'Раздел', sub: '' };
    var drilledScreen =
      '<div class="space-y-4">' +
      '  <header class="surface-card px-4 py-3 flex flex-wrap items-center justify-between gap-3">' +
      '    <div class="flex items-center gap-3 min-w-0">' +
      '      <button type="button" data-action="set-tab" data-tab="detail" data-testid="hub-back-btn" class="tap-btn h-9 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer"><i data-lucide="arrow-left" class="w-4 h-4"></i><span>Все разделы</span></button>' +
      '      <div class="min-w-0"><h1 class="text-sm sm:text-base font-extrabold text-slate-900 truncate">' + S.esc(curMeta.title) + '</h1><p class="text-[11px] text-slate-500 truncate">' + S.esc(curMeta.sub) + '</p></div>' +
      '    </div>' +
      '    <div class="flex items-center gap-2 shrink-0"><span class="font-mono-num text-xs font-extrabold text-[#059669] hidden sm:inline">' + S.esc(data.objectNumber) + ' · ' + S.esc(deal.priceMain) + '</span>' + S.renderStageDropdown(store, { dark: false, align: 'right', compact: true }) + '</div>' +
      '  </header>' +
      '  <div class="surface-card p-5 sm:p-6">' + secondary + '</div>' +
      '</div>';

    return (
      '<div class="font-onest theme-emerald bg-[#f3f6f4] text-slate-900 min-h-[calc(100vh-48px)] p-4 sm:p-6">' +
      '  <div class="max-w-[1320px] mx-auto">' +
      (secondary !== null ? drilledScreen : hubHome) +
      '  </div>' +
      '</div>'
    );
  };
})();
