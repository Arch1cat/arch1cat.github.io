(function () {
  'use strict';

  var S = window.CRM_SHARED;
  window.CRM_PROTOS = window.CRM_PROTOS || {};

  // 09 · Dark Triple-Pane (Midnight Sidebar + Main Workspace + Always-Open Live Right Dock)
  window.CRM_PROTOS.p9 = function renderProto09(store) {
    var st = store.getState();
    var data = store.getData();
    var deal = store.getDeal();
    var loc = data.location;
    var photos = data.photos;
    var activePhoto = photos[st.activePhotoIdx] || photos[0];
    var openTasks = st.tasks.filter(function (t) { return !t.done; }).length;
    var opts = { dark: true, accent: 'cyan', radius: 'rounded-xl' };
    var relCount = st.leads.length + st.deals.length + openTasks;
    var activeTab = st.activeTab === 'feed' ? 'detail' : st.activeTab;

    var navItems = [
      { id: 'detail', label: 'Обзор', icon: 'layout-dashboard' },
      { id: 'relations', label: 'Связи', icon: 'link-2', count: relCount },
      { id: 'presentation', label: 'Презентация', icon: 'presentation' },
      { id: 'ads', label: 'Реклама', icon: 'megaphone' },
      { id: 'access', label: 'Доступ', icon: 'shield' }
    ];

    var secondary = activeTab === 'detail' ? null : S.renderSecondaryTab(store, opts);

    var centerOverview =
      '<div class="space-y-4">' +
      '  <section class="grid grid-cols-1 md:grid-cols-12 gap-3.5">' +
      '    <div class="md:col-span-6 dark-triple-card overflow-hidden flex flex-col justify-between">' +
      '      <div class="relative h-[185px] sm:h-[205px] bg-black"><img src="' + S.esc(activePhoto.url) + '" alt="" data-action="open-lightbox" data-idx="' + st.activePhotoIdx + '" class="w-full h-full object-cover cursor-zoom-in" /><div class="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-[#070e1a]/80 border border-cyan-500/40 text-cyan-300 text-[11px] font-bold backdrop-blur-md">' + S.esc(deal.badge) + '</div><div class="absolute bottom-3 right-3 flex gap-1.5"><button type="button" data-action="photo-prev" class="w-8 h-8 rounded-lg bg-[#070e1a]/80 border border-white/15 text-white flex items-center justify-center cursor-pointer"><i data-lucide="chevron-left" class="w-4 h-4"></i></button><button type="button" data-action="photo-next" class="w-8 h-8 rounded-lg bg-[#070e1a]/80 border border-white/15 text-white flex items-center justify-center cursor-pointer"><i data-lucide="chevron-right" class="w-4 h-4"></i></button></div></div>' +
      '      <div class="p-2 flex gap-1.5 overflow-x-auto no-scrollbar bg-[#091221] border-t border-[#1d2e49]">' + photos.map(function (p, i) { return '<button type="button" data-action="set-photo" data-idx="' + i + '" class="shrink-0 w-12 h-8 rounded-lg overflow-hidden border-2 cursor-pointer ' + (i === st.activePhotoIdx ? 'border-[#06b6d4]' : 'border-transparent opacity-55') + '"><img src="' + S.esc(p.url) + '" alt="" class="w-full h-full object-cover" /></button>'; }).join('') + '</div>' +
      '    </div>' +
      '    <div class="md:col-span-6 dark-triple-card p-4 flex flex-col justify-between gap-2.5">' +
      '      <div class="space-y-2.5">' +
      '        <div class="flex flex-wrap items-center justify-between gap-2"><span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Стоимость</span>' + S.renderStageDropdown(store, { dark: true, align: 'right', compact: true }) + '</div>' +
      '        <div class="flex flex-wrap items-baseline gap-2"><span class="text-2xl font-extrabold font-mono-num text-white">' + S.esc(deal.priceMain) + '</span><span class="text-xs font-mono-num text-cyan-300">' + S.esc(deal.pricePerM2) + '</span></div>' +
      '        <div class="grid grid-cols-4 gap-1.5 py-2 border-y border-[#1d2e49] text-center">' +
      '          <div><div class="text-sm font-extrabold font-mono-num text-white">2</div><div class="text-[10px] text-slate-400">комн</div></div>' +
      '          <div><div class="text-sm font-extrabold font-mono-num text-white">64</div><div class="text-[10px] text-slate-400">м²</div></div>' +
      '          <div><div class="text-sm font-extrabold font-mono-num text-white">9/18</div><div class="text-[10px] text-slate-400">эт</div></div>' +
      '          <div><div class="text-sm font-extrabold font-mono-num text-white">2.85</div><div class="text-[10px] text-slate-400">м</div></div>' +
      '        </div>' +
      '      </div>' +
      S.renderMarketBar(store, opts) +
      '    </div>' +
      '  </section>' +
      '  <div class="grid grid-cols-1 md:grid-cols-2 gap-4"><div class="dark-triple-card p-4">' + S.renderOwnerBlock(store, opts) + '</div><div class="dark-triple-card p-4">' + S.renderAgentBlock(store, opts) + '</div></div>' +
      '  <div class="dark-triple-card p-4 space-y-3"><h3 class="text-xs font-extrabold uppercase tracking-wider text-cyan-400">Локация</h3>' + S.renderInteractiveMap(store, Object.assign({}, opts, { heightClass: 'h-52' })) + '</div>' +
      '  <div class="dark-triple-card p-4 space-y-3"><h3 class="text-xs font-extrabold uppercase tracking-wider text-cyan-400">Характеристики</h3>' + S.renderSpecsGroups(store, Object.assign({}, opts, { tabbed: true })) + '</div>' +
      '</div>';

    var dockTab = st.p9DockTab || 'feed';
    var dockBody = dockTab === 'tasks'
      ? '<div class="space-y-2.5"><form data-action="add-task-form" class="flex gap-1.5"><input type="text" name="taskTitle" data-task-input="true" value="' + S.esc(st.taskDraft) + '" placeholder="Новая задача…" class="flex-1 h-8 rounded-lg px-2.5 text-xs bg-[#070e1a] border border-[#1d2e49] text-slate-100" /><button type="submit" class="h-8 px-3 rounded-lg bg-[#06b6d4] text-[#061820] text-xs font-extrabold cursor-pointer">+</button></form>' +
        st.tasks.map(function (tk) { return '<button type="button" data-action="toggle-task" data-task="' + S.esc(tk.id) + '" class="w-full p-2.5 rounded-lg bg-[#091221] border border-[#1d2e49] flex items-start gap-2 text-left cursor-pointer"><span class="w-4 h-4 mt-0.5 rounded border shrink-0 flex items-center justify-center ' + (tk.done ? 'bg-cyan-500 border-cyan-500 text-slate-950' : 'border-slate-600') + '">' + (tk.done ? '<i data-lucide="check" class="w-3 h-3"></i>' : '') + '</span><span class="min-w-0 flex-1"><span class="text-xs font-bold block ' + (tk.done ? 'line-through opacity-50' : 'text-white') + '">' + S.esc(tk.title) + '</span><span class="text-[11px] text-slate-400">' + S.esc(tk.due) + '</span></span></button>'; }).join('') + '</div>'
      : dockTab === 'leads'
      ? '<div class="space-y-2.5">' + st.leads.map(function (l) { return '<div class="p-3 rounded-xl bg-[#091221] border border-[#1d2e49] space-y-2"><div class="flex items-center gap-2.5">' + S.renderMatchRing(l.match, opts) + '<div class="min-w-0 flex-1"><div class="text-xs font-extrabold text-white truncate">' + S.esc(l.name) + '</div><div class="text-[11px] text-slate-400 truncate">' + S.esc(st.dealMode === 'sale' ? l.budgetSale : l.budget) + '</div></div></div><div class="flex gap-1.5"><button type="button" data-action="send-lead-pres" data-lead="' + S.esc(l.id) + '" class="flex-1 h-7 rounded-lg bg-[#0e192b] border border-[#1d2e49] text-slate-200 text-[11px] font-bold cursor-pointer">' + (l.sentPres ? 'PDF ✓' : 'PDF') + '</button><button type="button" data-action="schedule-lead-showing" data-lead="' + S.esc(l.id) + '" class="flex-1 h-7 rounded-lg bg-[#06b6d4] text-[#061820] text-[11px] font-extrabold cursor-pointer">' + (l.showingScheduled ? 'Показ ✓' : 'Показ') + '</button></div></div>'; }).join('') + '</div>'
      : S.renderFeedTab(store, Object.assign({}, opts, { compact: true }));

    var rightDock = st.rightDockOpen
      ? '<aside class="w-full xl:w-[340px] shrink-0 bg-[#091221] border-t xl:border-t-0 xl:border-l border-[#1d2e49] xl:sticky xl:top-12 xl:h-[calc(100vh-48px)] xl:overflow-y-auto slim-scroll">' +
        '  <div class="p-3.5 border-b border-[#1d2e49]">' + S.renderCallCheckBlock(store, Object.assign({}, opts, { compact: true })) + '</div>' +
        '  <div class="px-3.5 pt-2 border-b border-[#1d2e49] flex gap-1">' +
        [{ id: 'feed', l: 'Лента', c: st.feed.length }, { id: 'tasks', l: 'Задачи', c: openTasks }, { id: 'leads', l: 'Лиды', c: st.leads.length }].map(function (dt) {
          var on = dockTab === dt.id;
          return '<button type="button" data-action="set-p9-dock-tab" data-dock="' + dt.id + '" class="px-2.5 py-2 text-[11.5px] font-bold border-b-2 transition cursor-pointer ' + (on ? 'border-[#06b6d4] text-cyan-300' : 'border-transparent text-slate-400 hover:text-white') + '">' + dt.l + ' <span class="font-mono-num text-[10px] opacity-75">' + dt.c + '</span></button>';
        }).join('') +
        '  </div>' +
        '  <div class="p-3.5">' + dockBody + '</div>' +
        '</aside>'
      : '';

    return (
      '<div class="font-manrope theme-dark bg-[#070e1a] text-slate-100 min-h-[calc(100vh-48px)] flex flex-col lg:flex-row">' +
      '  <aside class="lg:w-52 shrink-0 bg-[#091221] border-b lg:border-b-0 lg:border-r border-[#1d2e49] lg:sticky lg:top-12 lg:h-[calc(100vh-48px)] flex lg:flex-col justify-between p-3 gap-3">' +
      '    <div class="flex lg:flex-col gap-1 overflow-x-auto no-scrollbar w-full">' +
      '      <div class="hidden lg:flex items-center gap-2 px-2 pb-3 mb-1 border-b border-[#1d2e49]"><img src="' + S.esc(photos[0].url) + '" alt="" class="w-10 h-8 rounded-lg object-cover shrink-0" /><div class="min-w-0"><div class="text-xs font-extrabold text-white">' + S.esc(data.objectNumber) + '</div><div class="text-[10.5px] font-mono-num text-cyan-400">' + S.esc(deal.priceMain) + '</div></div></div>' +
      navItems.map(function (it) {
        var on = activeTab === it.id;
        return '<button type="button" data-action="set-tab" data-tab="' + it.id + '" class="h-9 px-3 rounded-lg inline-flex items-center justify-between gap-2 text-xs font-bold whitespace-nowrap shrink-0 transition cursor-pointer ' + (on ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/35' : 'text-slate-400 hover:bg-[#0e192b] hover:text-white border border-transparent') + '"><span class="inline-flex items-center gap-2"><i data-lucide="' + it.icon + '" class="w-4 h-4 shrink-0"></i><span>' + it.label + '</span></span>' + (it.count != null ? '<span class="font-mono-num text-[10.5px] opacity-80">' + it.count + '</span>' : '') + '</button>';
      }).join('') +
      '    </div>' +
      '    <div class="hidden lg:block pt-3 border-t border-[#1d2e49] space-y-2"><button type="button" data-action="toggle-cmd-palette" class="w-full h-8 rounded-lg border border-[#1d2e49] text-slate-300 text-xs font-semibold flex items-center justify-between px-3 cursor-pointer"><span>Команды</span><kbd class="font-mono-num text-[10px]">⌘K</kbd></button><button type="button" data-action="demo-toast" data-msg="Редактор #904 (демо)" class="tap-btn w-full h-9 rounded-lg bg-[#06b6d4] text-[#061820] text-xs font-extrabold cursor-pointer">Редактировать</button></div>' +
      '  </aside>' +
      '  <div class="flex-1 min-w-0 flex flex-col xl:flex-row">' +
      '    <main class="flex-1 min-w-0 p-4 sm:p-5 space-y-4">' +
      '      <header class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#1d2e49]"><div class="min-w-0 flex-1"><h1 class="text-sm sm:text-lg font-extrabold text-white truncate">' + S.esc(deal.title) + '</h1><p class="text-[11.5px] text-slate-400 truncate">' + S.esc(loc.compactAddress) + '</p></div><button type="button" data-action="toggle-right-dock" class="hidden xl:inline-flex items-center gap-1 h-8 px-2.5 rounded-lg border text-xs font-bold cursor-pointer ' + (st.rightDockOpen ? 'bg-cyan-500/15 border-cyan-500/35 text-cyan-300' : 'border-[#1d2e49] text-slate-300') + '"><i data-lucide="panel-right" class="w-3.5 h-3.5"></i><span>Лента</span></button></header>' +
      (secondary !== null ? '<div class="dark-triple-card p-5">' + secondary + '</div>' : centerOverview) +
      '    </main>' +
      rightDock +
      '  </div>' +
      '</div>'
    );
  };
})();
