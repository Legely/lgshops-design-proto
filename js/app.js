(() => {
  "use strict";

  const SECTIONS_STORAGE_KEY = "lgshops_custom_sections_v2";
  const THEME_STORAGE_KEY = "lgshops_theme_v1";

  const THEME_PRESETS = [
    { id: "acid", name: "Acid Lime", accent: "#c8ff2e", bg: "#050507", tile: "#111216", border: "#23262f", radius: 20, btnRadius: 10 },
    { id: "cyan", name: "Cyber Cyan", accent: "#38e8ff", bg: "#06080d", tile: "#10141e", border: "#20283a", radius: 20, btnRadius: 10 },
    { id: "amber", name: "Signal Amber", accent: "#f5a623", bg: "#09090b", tile: "#131317", border: "#26262e", radius: 14, btnRadius: 8 },
    { id: "coral", name: "Coral Velvet", accent: "#ff7457", bg: "#0d0a0b", tile: "#181416", border: "#2d2428", radius: 22, btnRadius: 11 },
    { id: "violet", name: "Electric Violet", accent: "#a78bfa", bg: "#08070e", tile: "#131120", border: "#27233f", radius: 20, btnRadius: 10 },
    { id: "chrome", name: "Chrome Mono", accent: "#f4f4f5", bg: "#050506", tile: "#111114", border: "#27272a", radius: 16, btnRadius: 9 },
  ];

  const DEFAULT_SECTIONS = [
    {
      id: "suppliers",
      name: "Поставщики",
      desc: "База поставщиков ключей и подписок для контроля маржи и закупки",
      columns: ["Поставщик", "Канал / Сайт", "Категория", "Статус", "Заметка"],
      rows: [
        ["KeyVault Opt", "https://keyvault.example", "Steam / Xbox", "Проверен", "Выгрузка API раз в 5 мин, оплата USDT"],
        ["NordSupply TG", "@nordsupply_opt", "Подписки PS/Xbox", "Проверен", "Быстрые замены невалида до 30 мин"],
        ["G2Drop Bulk", "https://g2drop.example", "Игровые ключи", "Тест", "Проверка лимитов API"],
      ],
    },
  ];

  const PERIOD_DATA = {
    "24h": {
      kicker: "ВЫРУЧКА ЗА 24 ЧАСА",
      revenue: "28 450 ₽",
      delta: "+14.2% · 64 заказа",
      hourly: true,
      bars: [
        { label: "00", full: "00:00", rev: 620, ord: 2 },
        { label: "01", full: "01:00", rev: 480, ord: 1 },
        { label: "02", full: "02:00", rev: 390, ord: 1 },
        { label: "03", full: "03:00", rev: 290, ord: 1 },
        { label: "04", full: "04:00", rev: 350, ord: 1 },
        { label: "05", full: "05:00", rev: 420, ord: 1 },
        { label: "06", full: "06:00", rev: 580, ord: 2 },
        { label: "07", full: "07:00", rev: 740, ord: 2 },
        { label: "08", full: "08:00", rev: 960, ord: 2 },
        { label: "09", full: "09:00", rev: 1240, ord: 3 },
        { label: "10", full: "10:00", rev: 1480, ord: 3 },
        { label: "11", full: "11:00", rev: 1620, ord: 4 },
        { label: "12", full: "12:00", rev: 1890, ord: 4 },
        { label: "13", full: "13:00", rev: 1710, ord: 4 },
        { label: "14", full: "14:00", rev: 1540, ord: 3 },
        { label: "15", full: "15:00", rev: 1680, ord: 4 },
        { label: "16", full: "16:00", rev: 1850, ord: 4 },
        { label: "17", full: "17:00", rev: 2120, ord: 5 },
        { label: "18", full: "18:00", rev: 2490, ord: 6 },
        { label: "19", full: "19:00", rev: 1980, ord: 4 },
        { label: "20", full: "20:00", rev: 1460, ord: 3 },
        { label: "21", full: "21:00", rev: 1120, ord: 2 },
        { label: "22", full: "22:00", rev: 810, ord: 1 },
        { label: "23", full: "23:00", rev: 630, ord: 1 },
      ],
    },
    "7d": {
      kicker: "ВЫРУЧКА ЗА 7 ДНЕЙ",
      revenue: "184 920 ₽",
      delta: "+19.6% · 418 заказов",
      bars: [
        { label: "Пн", rev: 22400, ord: 51 },
        { label: "Вт", rev: 25100, ord: 58 },
        { label: "Ср", rev: 21800, ord: 49 },
        { label: "Чт", rev: 28900, ord: 65 },
        { label: "Пт", rev: 31200, ord: 70 },
        { label: "Сб", rev: 30120, ord: 68 },
        { label: "Вс", rev: 25400, ord: 57 },
      ],
    },
    "30d": {
      kicker: "ВЫРУЧКА ЗА 30 ДНЕЙ",
      revenue: "742 300 ₽",
      delta: "+27.4% · 1 690 заказов",
      bars: [
        { label: "Нед 1", rev: 158000, ord: 360 },
        { label: "Нед 2", rev: 179400, ord: 412 },
        { label: "Нед 3", rev: 194200, ord: 441 },
        { label: "Нед 4", rev: 210700, ord: 477 },
      ],
    },
  };

  const VIEW_META = {
    overview: { title: "Обзор", sub: "FunPay Cardinal & Playerok Universal · локальный хост" },
    shops: { title: "Магазины и боты", sub: "Управление процессами ботов на Windows-сервере" },
    delivery: { title: "Склад и автовыдача", sub: "Единый склад ключей и общие правила" },
    plugins: { title: "Плагины", sub: "Модули ботов и расширения ядра LGShops" },
    access: { title: "Доступ и AI / MCP", sub: "Turnstile, инвайты и токены для нейросетей" },
    settings: { title: "Хост и Telegram", sub: "Служба WinSW, Cloudflare Tunnel и уведомитель" },
  };

  const state = {
    view: "overview",
    activeCustomId: null,
    customLayout: "table",
    period: "24h",
    shopFilter: "all",
    pluginTier: "all",
    selectedStockId: "xbox-gpu-1m",
    consoleOpen: false,
    consolePaused: false,
    consoleSource: "all",
    theme: loadTheme(),
    customSections: loadSections(),
    bots: [
      {
        id: "fp-1",
        name: "Основной FunPay",
        platform: "funpay",
        engine: "FunPay Cardinal v0.1.16",
        account: "LegelyStore_FP",
        status: "running",
        ramMb: 218,
        cpuPct: 4.2,
        uptime: "11д 04ч",
        orders24h: 41,
        bridge: true,
        tgPanel: "@fp_cardinal_cp_bot",
        proxy: "socks5://185.•••:1080",
        logSrc: "FP-CARDINAL",
      },
      {
        id: "po-1",
        name: "Playerok Main",
        platform: "playerok",
        engine: "Playerok Universal v1.4",
        account: "Legely_PO",
        status: "running",
        ramMb: 174,
        cpuPct: 3.1,
        uptime: "11д 04ч",
        orders24h: 23,
        bridge: true,
        tgPanel: "@po_universal_cp_bot",
        proxy: "socks5://91.•••:1080",
        logSrc: "PO-UNIVERSAL",
      },
    ],
    stocks: [
      {
        id: "xbox-gpu-1m",
        name: "Xbox Game Pass Ultimate · 1 мес",
        price: "390 ₽",
        linkedLots: [
          { platform: "FP", shop: "Основной FunPay", lot: "Xbox Game Pass Ultimate 1 месяц [АВТО]" },
          { platform: "PO", shop: "Playerok Main", lot: "Подписка Xbox Ultimate 30 дней" },
        ],
        lines: ["XGPU-9K2M-44P1-AA80", "XGPU-7T4L-81W9-BB12", "XGPU-3N8Q-19Z4-CC45", "XGPU-5R1V-62M7-DD91"],
      },
      {
        id: "steam-500",
        name: "Steam Wallet Code · 500 RUB",
        price: "520 ₽",
        linkedLots: [
          { platform: "FP", shop: "Основной FunPay", lot: "Пополнение Steam 500 руб [Код]" },
          { platform: "PO", shop: "Playerok Main", lot: "Steam 500 RUB мгновенно" },
        ],
        lines: ["STM5-11AB-88CD-90EF", "STM5-22GH-77IJ-81KL", "STM5-33MN-66OP-72QR"],
      },
      {
        id: "robux-400",
        name: "Roblox Gift Card · 400 Robux",
        price: "490 ₽",
        linkedLots: [{ platform: "PO", shop: "Playerok Main", lot: "400 Robux Gift Card [Автовыдача]" }],
        lines: ["RBLX-8841-2910-5501", "RBLX-7732-1822-4490"],
      },
    ],
    plugins: [
      { id: "p1", name: "LGShops Bridge (Cardinal)", tier: "bot", target: "FunPay Cardinal", ver: "1.0.0", desc: "Мост событий и команд с ядром LGShops по локальному WebSocket.", enabled: true },
      { id: "p2", name: "LGShops Bridge (Playerok)", tier: "bot", target: "Playerok Universal", ver: "1.0.0", desc: "Слушает EventListener Playerok и транслирует заказы и чаты в ядро.", enabled: true },
      { id: "p3", name: "AutoLotRestore", tier: "bot", target: "FunPay Cardinal", ver: "2.3.1", desc: "Автоматически возвращает скрытые лоты после пополнения склада.", enabled: true },
      { id: "p4", name: "AutoRobux Helper", tier: "bot", target: "Playerok Universal", ver: "1.2.0", desc: "Шаблоны проверки и выдачи валюты для категории Roblox.", enabled: false },
      { id: "p5", name: "Telegram Notifier", tier: "core", target: "LGShops Core", ver: "1.0.0", desc: "Сводные уведомления о заказах, падениях ботов и входах с нового IP.", enabled: true },
      { id: "p6", name: "Suppliers Price Watch", tier: "core", target: "LGShops Core", ver: "0.4.0", desc: "Читает раздел «Поставщики» и сигнализирует о падении цены закупки.", enabled: false },
    ],
    invites: [
      { id: 1, code: "LG-9X2A-8810-K4P1", label: "Телефон / резерв", role: "admin", status: "active" },
      { id: 2, code: "LG-4K7M-1920-Q8N2", label: "Помощник по чатам", role: "viewer", status: "active" },
      { id: 3, code: "LG-1Z0P-5531-W2B9", label: "Первый тест", role: "viewer", status: "used" },
    ],
    mcpTokens: [
      { id: 1, prefix: "lgs_9aF2•••", label: "Основной ИИ-ассистент", scope: "operate", confirm: true },
      { id: 2, prefix: "lgs_4cD8•••", label: "Аналитика статистики", scope: "read", confirm: true },
    ],
    logs: [
      { ts: "11:14:22", src: "FP-CARDINAL", msg: "order.created #FP-89412 — Xbox Game Pass Ultimate (390 ₽)", level: "ok" },
      { ts: "11:14:22", src: "CORE", msg: "delivery.execute → списан ключ XGPU-9K2M-•••• со склада #1", level: "ok" },
      { ts: "11:09:05", src: "PO-UNIVERSAL", msg: "order.created #PO-44109 — Steam Wallet 500 RUB (520 ₽)", level: "ok" },
      { ts: "10:41:10", src: "MCP", msg: "Bearer lgs_9aF2••• вызвал read_bot_logs(shop='po-1') → 200 OK", level: "info" },
    ],
  };

  const $ = (id) => document.getElementById(id);

  function loadSections() {
    try {
      const raw = localStorage.getItem(SECTIONS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {}
    return structuredClone(DEFAULT_SECTIONS);
  }

  function saveSections() {
    try {
      localStorage.setItem(SECTIONS_STORAGE_KEY, JSON.stringify(state.customSections));
    } catch {}
  }

  function loadTheme() {
    try {
      const raw = localStorage.getItem(THEME_STORAGE_KEY);
      if (raw) return { ...THEME_PRESETS[0], ...JSON.parse(raw) };
    } catch {}
    return { ...THEME_PRESETS[0] };
  }

  function saveTheme() {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(state.theme));
    } catch {}
  }

  /* ================================
     COLOR MATH & LIVE THEME ENGINE
     ================================ */
  function hexToRgb(hex) {
    const clean = hex.replace("#", "");
    const num = parseInt(clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean, 16);
    return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
  }

  function shiftHex(hex, delta) {
    const [r, g, b] = hexToRgb(hex).map((v) => Math.max(0, Math.min(255, v + delta)));
    return "#" + [r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("");
  }

  function contrastInk(hex) {
    const [r, g, b] = hexToRgb(hex);
    const luma = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luma > 0.54 ? "#08090b" : "#f7f8fa";
  }

  function applyTheme() {
    const t = state.theme;
    const root = document.documentElement.style;
    const [ar, ag, ab] = hexToRgb(t.accent);

    root.setProperty("--accent", t.accent);
    root.setProperty("--accent-ink", contrastInk(t.accent));
    root.setProperty("--accent-soft", `rgba(${ar}, ${ag}, ${ab}, 0.13)`);
    root.setProperty("--accent-border", `rgba(${ar}, ${ag}, ${ab}, 0.38)`);

    root.setProperty("--bg", t.bg);
    root.setProperty("--tile", t.tile);
    root.setProperty("--tile-2", shiftHex(t.tile, 9));
    root.setProperty("--tile-well", shiftHex(t.bg, 5));
    root.setProperty("--border", t.border);
    root.setProperty("--border-hi", shiftHex(t.border, 18));

    root.setProperty("--tile-radius", `${t.radius}px`);
    root.setProperty("--btn-radius", `${t.btnRadius}px`);

    // Sync controls
    $("pickAccent").value = t.accent;
    $("hexAccent").textContent = t.accent;
    $("pickBg").value = t.bg;
    $("hexBg").textContent = t.bg;
    $("pickTile").value = t.tile;
    $("hexTile").textContent = t.tile;
    $("pickBorder").value = t.border;
    $("hexBorder").textContent = t.border;
    $("pickRadius").value = String(t.radius);
    $("radiusVal").textContent = `${t.radius}px`;
    $("pickBtnRadius").value = String(t.btnRadius);
    $("btnRadiusVal").textContent = `${t.btnRadius}px`;

    document.querySelectorAll(".preset-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.preset === t.id);
    });
  }

  function renderThemePresets() {
    $("themePresets").innerHTML = THEME_PRESETS.map(
      (p) => `
      <button class="preset-btn ${state.theme.id === p.id ? "active" : ""}" data-preset="${p.id}" type="button">
        <span class="preset-swatch" style="background:${p.accent};"></span>
        <span>${p.name}</span>
      </button>`
    ).join("");

    $("themePresets").querySelectorAll(".preset-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const preset = THEME_PRESETS.find((x) => x.id === btn.dataset.preset);
        if (!preset) return;
        state.theme = { ...preset };
        saveTheme();
        applyTheme();
        showToast("Палитра применена", preset.name);
      });
    });
  }

  /* ================================
     UTILITIES
     ================================ */
  function nowTime() {
    return new Date().toTimeString().slice(0, 8);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(title, msg) {
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = `<div><div class="toast-title"></div><div class="toast-msg"></div></div><button class="btn btn-ghost btn-sm" type="button">✕</button>`;
    el.querySelector(".toast-title").textContent = title;
    el.querySelector(".toast-msg").textContent = msg;
    el.querySelector("button").addEventListener("click", () => el.remove());
    $("toastStack").appendChild(el);
    setTimeout(() => el.isConnected && el.remove(), 3400);
  }

  function appendLog(src, msg, level = "info") {
    state.logs.unshift({ ts: nowTime(), src, msg, level });
    if (state.logs.length > 80) state.logs.pop();
    renderConsole();
  }

  /* ================================
     NAVIGATION & CUSTOM SECTIONS
     ================================ */
  function closeMobileSidebar() {
    $("sidebar").classList.remove("open");
    $("sidebarBackdrop").classList.remove("open");
  }

  function switchView(viewId, customId = null) {
    state.view = viewId;
    state.activeCustomId = customId;

    document.querySelectorAll(".nav-item").forEach((btn) => {
      const isCustom = btn.dataset.customId;
      const active = isCustom ? viewId === "custom" && isCustom === customId : btn.dataset.view === viewId;
      btn.classList.toggle("active", active);
    });

    document.querySelectorAll(".view").forEach((v) => {
      v.classList.toggle("active", v.id === `view-${viewId}`);
    });

    if (viewId === "custom" && customId) {
      const sec = state.customSections.find((s) => s.id === customId);
      if (sec) {
        $("crumbTitle").textContent = sec.name;
        $("crumbSub").textContent = sec.desc || "Пользовательский раздел";
        renderCustomSection();
      }
    } else if (VIEW_META[viewId]) {
      $("crumbTitle").textContent = VIEW_META[viewId].title;
      $("crumbSub").textContent = VIEW_META[viewId].sub;
    }

    closeMobileSidebar();
  }

  function renderCustomNav() {
    const list = $("customNavList");
    list.innerHTML = "";
    state.customSections.forEach((sec) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "nav-item" + (state.view === "custom" && state.activeCustomId === sec.id ? " active" : "");
      btn.dataset.customId = sec.id;
      btn.innerHTML = `
        <span class="nav-item-left">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="2"/><line x1="3" y1="10" x2="21" y2="10"/><line x1="9" y1="10" x2="9" y2="20"/></svg>
          <span class="nav-item-label">${escapeHtml(sec.name)}</span>
        </span>
        <span class="nav-badge num">${sec.rows.length}</span>
      `;
      btn.addEventListener("click", () => switchView("custom", sec.id));
      list.appendChild(btn);
    });
  }

  /* ================================
     OVERVIEW CHART & QUICK BOT TILES
     ================================ */
  function renderChart() {
    const data = PERIOD_DATA[state.period];
    $("heroPeriodLabel").textContent = data.kicker;
    $("heroRevenue").textContent = data.revenue;
    $("heroDeltaChip").textContent = data.delta;

    const maxRev = Math.max(...data.bars.map((b) => b.rev));
    const peakIdx = data.bars.findIndex((b) => b.rev === maxRev);

    const wrap = $("chartBars");
    wrap.classList.toggle("hourly", Boolean(data.hourly));
    wrap.innerHTML = data.bars
      .map((b, i) => {
        const pct = Math.max(10, Math.round((b.rev / maxRev) * 100));
        const showOnMobile = !data.hourly || i % 4 === 0 || i === data.bars.length - 1;
        const showOnDesktop = !data.hourly || i % 2 === 0 || i === data.bars.length - 1;
        const lblText = showOnDesktop ? b.label : "";
        return `
          <div class="bar-col ${i === peakIdx ? "active" : ""}" data-bar-idx="${i}">
            <div class="bar-stick" style="height:${pct}%;"></div>
            <span class="bar-lbl ${showOnMobile ? "" : "mobile-hide"}">${lblText}</span>
          </div>`;
      })
      .join("");

    function selectBar(idx) {
      const item = data.bars[idx];
      if (!item) return;
      wrap.querySelectorAll(".bar-col").forEach((c, i) => c.classList.toggle("active", i === idx));
      $("chartSelectedReadout").textContent = `${item.full || item.label} · ${item.rev.toLocaleString("ru-RU")} ₽ · ${item.ord} заказов`;
    }

    selectBar(peakIdx);
    wrap.querySelectorAll(".bar-col").forEach((col) => {
      col.addEventListener("mouseenter", () => selectBar(Number(col.dataset.barIdx)));
      col.addEventListener("click", () => selectBar(Number(col.dataset.barIdx)));
    });
  }

  function renderOverviewBotTiles() {
    const runningCount = state.bots.filter((b) => b.status === "running").length;
    const totalRam = 220 + state.bots.reduce((acc, b) => acc + (b.status === "running" ? b.ramMb : 0), 0);
    const ramPct = Math.round((totalRam / 4096) * 100);

    $("navBotsCount").textContent = `${runningCount}/${state.bots.length}`;
    $("heroLiveChip").textContent = `LIVE · ${runningCount}/${state.bots.length} БОТА`;
    $("ramRingPct").textContent = `${ramPct}%`;
    $("ramRingSub").textContent = `${totalRam} MB / 4.0 GB`;
    $("sidebarRam").textContent = `${totalRam}M/4G`;
    $("ramRingCircle").setAttribute("stroke-dashoffset", String(Math.round(276 * (1 - ramPct / 100))));

    const b0 = state.bots[0];
    const b1 = state.bots[1];

    if (b0) {
      const on = b0.status === "running";
      $("overviewBot0").innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px;">
          <div>
            <span class="chip">${b0.platform === "funpay" ? "FUNPAY CARDINAL" : "PLAYEROK"}</span>
            <h3 class="tile-title" style="font-size:15.5px; margin-top:11px;">${escapeHtml(b0.name)}</h3>
            <div class="mono muted" style="font-size:11px; margin-top:3px;">${on ? b0.ramMb + " MB" : "0 MB"} · TG-панель вкл. · Bridge OK</div>
          </div>
          <span class="chip ${on ? "chip-ok" : ""}"><span class="dot ${on ? "dot-ok" : "dot-muted"}"></span>${on ? "Онлайн" : "Пауза"}</span>
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-top:18px; gap:8px;">
          <span class="mono muted" style="font-size:12px;">Заказов за 24ч: <strong style="color:var(--ink);">${b0.orders24h}</strong></span>
          <button class="btn btn-subtle btn-sm" data-open-bot-log="${b0.logSrc}" type="button">Логи</button>
        </div>
      `;
    }

    if (b1) {
      const on = b1.status === "running";
      $("overviewBot1").innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px;">
          <div>
            <span class="chip">${b1.platform === "playerok" ? "PLAYEROK UNIVERSAL" : "FUNPAY"}</span>
            <h3 class="tile-title" style="font-size:15.5px; margin-top:11px;">${escapeHtml(b1.name)}</h3>
            <div class="mono muted" style="font-size:11px; margin-top:3px;">${on ? b1.ramMb + " MB" : "0 MB"} · EventListener · Bridge OK</div>
          </div>
          <span class="chip ${on ? "chip-ok" : ""}"><span class="dot ${on ? "dot-ok" : "dot-muted"}"></span>${on ? "Онлайн" : "Пауза"}</span>
        </div>
        <div style="border-top:1px solid var(--border); padding-top:13px; margin-top:16px; display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <div>
            <div class="tile-kicker">MCP-СЕРВЕР ДЛЯ ИИ</div>
            <div class="mono" style="font-size:12px; color:var(--accent); margin-top:2px;">/mcp · lgs_9aF2••• (operate)</div>
          </div>
          <button class="btn btn-subtle btn-sm" data-open-bot-log="${b1.logSrc}" type="button">Логи</button>
        </div>
      `;
    }

    document.querySelectorAll("[data-open-bot-log]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.consoleSource = btn.dataset.openBotLog;
        setConsoleOpen(true);
      });
    });
  }

  function toggleBot(botId) {
    const bot = state.bots.find((x) => x.id === botId);
    if (!bot) return;
    bot.status = bot.status === "running" ? "stopped" : "running";
    appendLog(
      bot.logSrc,
      bot.status === "running" ? `Процесс ${bot.name} запущен (Bridge подключён)` : `Процесс ${bot.name} поставлен на паузу`,
      bot.status === "running" ? "ok" : "info"
    );
    showToast(bot.name, bot.status === "running" ? "Бот запущен" : "Бот остановлен");
    renderOverviewBotTiles();
    renderBots();
  }

  /* ================================
     SHOPS VIEW
     ================================ */
  function renderBots() {
    const q = ($("shopSearch").value || "").trim().toLowerCase();
    const filtered = state.bots.filter((b) => {
      const okStatus = state.shopFilter === "all" || b.status === state.shopFilter;
      const hay = `${b.name} ${b.engine} ${b.account} ${b.platform}`.toLowerCase();
      return okStatus && (!q || hay.includes(q));
    });

    const grid = $("botsGrid");
    if (!filtered.length) {
      grid.innerHTML = `<div class="tile c-12"><div class="muted">Магазины не найдены.</div></div>`;
      return;
    }

    grid.innerHTML = filtered
      .map((b) => {
        const on = b.status === "running";
        return `
          <article class="tile c-6">
            <div>
              <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px;">
                <div>
                  <span class="chip ${on ? "chip-accent" : ""}">${b.platform === "funpay" ? "FUNPAY" : "PLAYEROK"}</span>
                  <h3 class="tile-title" style="font-size:15.5px; margin-top:9px;">${escapeHtml(b.name)}</h3>
                  <div class="mono dim" style="font-size:11px; margin-top:2px;">${escapeHtml(b.engine)} · ${escapeHtml(b.account)}</div>
                </div>
                <span class="chip ${on ? "chip-ok" : ""}"><span class="dot ${on ? "dot-ok" : "dot-muted"}"></span>${on ? "Онлайн" : "Пауза"}</span>
              </div>

              <div class="bot-stats">
                <div class="bot-stat-box"><div class="bot-stat-k">Заказы 24ч</div><div class="bot-stat-v num">${b.orders24h}</div></div>
                <div class="bot-stat-box"><div class="bot-stat-k">RAM</div><div class="bot-stat-v num">${on ? b.ramMb + " MB" : "0 MB"}</div></div>
                <div class="bot-stat-box"><div class="bot-stat-k">CPU</div><div class="bot-stat-v num">${on ? b.cpuPct + "%" : "0%"}</div></div>
                <div class="bot-stat-box"><div class="bot-stat-k">Аптайм</div><div class="bot-stat-v num">${on ? b.uptime : "—"}</div></div>
              </div>

              <div class="btn-group" style="margin-bottom:14px;">
                <span class="chip">Bridge: ${b.bridge && on ? "WS OK" : "OFF"}</span>
                <span class="chip">TG-панель: ${escapeHtml(b.tgPanel || "выкл")}</span>
                <span class="chip">Proxy: ${escapeHtml(b.proxy || "direct")}</span>
              </div>
            </div>

            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding-top:12px; border-top:1px solid var(--border); flex-wrap:wrap;">
              <button class="btn btn-subtle btn-sm" data-bot-logs="${b.logSrc}" type="button">Логи процесса</button>
              <div class="btn-group">
                <button class="btn btn-surface btn-sm" data-bot-restart="${b.id}" type="button">Рестарт</button>
                <button class="btn ${on ? "btn-surface" : "btn-accent"} btn-sm" data-bot-toggle="${b.id}" type="button">${on ? "Остановить" : "Запустить"}</button>
              </div>
            </div>
          </article>`;
      })
      .join("");

    grid.querySelectorAll("[data-bot-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => toggleBot(btn.dataset.botToggle));
    });
    grid.querySelectorAll("[data-bot-restart]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const bot = state.bots.find((x) => x.id === btn.dataset.botRestart);
        if (!bot) return;
        bot.status = "running";
        bot.uptime = "0ч 01м";
        appendLog(bot.logSrc, `Перезапуск ${bot.name} выполнен`, "ok");
        showToast("Перезапуск", `${bot.name} перезапущен`);
        renderOverviewBotTiles();
        renderBots();
      });
    });
    grid.querySelectorAll("[data-bot-logs]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.consoleSource = btn.dataset.botLogs;
        setConsoleOpen(true);
      });
    });
  }

  /* ================================
     DELIVERY & STOCK
     ================================ */
  function renderDelivery() {
    $("navStockCount").textContent = String(state.stocks.length);
    $("stockItemsCountChip").textContent = `${state.stocks.length} товара`;

    $("stockList").innerHTML = state.stocks
      .map((item) => {
        const active = item.id === state.selectedStockId;
        const low = item.lines.length <= 2;
        return `
          <div class="stock-item ${active ? "active" : ""}" data-stock-id="${item.id}">
            <div>
              <div style="font-weight:600; font-size:13px;">${escapeHtml(item.name)}</div>
              <div class="mono dim" style="font-size:11px; margin-top:2px;">Лотов: ${item.linkedLots.length} · ${item.price}</div>
            </div>
            <span class="chip ${low ? "chip-err" : "chip-ok"} num">${item.lines.length} шт.</span>
          </div>`;
      })
      .join("");

    $("stockList").querySelectorAll(".stock-item").forEach((el) => {
      el.addEventListener("click", () => {
        state.selectedStockId = el.dataset.stockId;
        renderDelivery();
      });
    });

    const cur = state.stocks.find((s) => s.id === state.selectedStockId) || state.stocks[0];
    if (!cur) return;

    $("stockDetailPane").innerHTML = `
      <div class="tile-head">
        <div>
          <h3 class="tile-title">${escapeHtml(cur.name)}</h3>
          <p class="tile-sub">Атомарное списание — FunPay и Playerok используют одну очередь</p>
        </div>
        <span class="chip chip-accent num">${cur.price}</span>
      </div>

      <div class="tile-kicker" style="margin-bottom:8px;">ПРИВЯЗАННЫЕ ЛОТЫ</div>
      <div style="display:flex; flex-direction:column; gap:7px; margin-bottom:16px;">
        ${cur.linkedLots
          .map(
            (l) => `
          <div class="switch-row" style="padding:9px 12px;">
            <div style="display:flex; align-items:center; gap:9px;">
              <span class="chip">${l.platform}</span>
              <div>
                <div style="font-size:12.5px; font-weight:600;">${escapeHtml(l.lot)}</div>
                <div class="dim" style="font-size:11px;">${escapeHtml(l.shop)} · родная автовыдача выключена</div>
              </div>
            </div>
            <span class="chip chip-ok">Связан</span>
          </div>`
          )
          .join("")}
      </div>

      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
        <span class="tile-kicker">ОЧЕРЕДЬ КЛЮЧЕЙ (${cur.lines.length} ШТ.)</span>
        <button class="btn btn-surface btn-sm" id="simulateDeliveryBtn" type="button">Тест выдачи -1</button>
      </div>
      <div class="lines-well">
        ${cur.lines.length ? cur.lines.map((ln, i) => `<div><span class="dim">#${i + 1}</span> ${escapeHtml(ln)}</div>`).join("") : '<span class="dim">Склад пуст</span>'}
      </div>
    `;

    $("simulateDeliveryBtn").addEventListener("click", () => {
      if (!cur.lines.length) {
        showToast("Склад пуст", "Добавьте новые строки через «+ Пополнить склад»");
        return;
      }
      const issued = cur.lines.shift();
      appendLog("CORE", `Тест автовыдачи [${cur.name}]: выдано ${issued.slice(0, 9)}•••• (осталось ${cur.lines.length})`, "ok");
      showToast("Автовыдача (тест)", `Выдана 1 ед. Остаток: ${cur.lines.length}`);
      renderDelivery();
    });
  }

  /* ================================
     PLUGINS
     ================================ */
  function renderPlugins() {
    const q = ($("pluginSearch").value || "").trim().toLowerCase();
    const list = state.plugins.filter((p) => {
      const okTier = state.pluginTier === "all" || p.tier === state.pluginTier;
      const hay = `${p.name} ${p.target} ${p.desc}`.toLowerCase();
      return okTier && (!q || hay.includes(q));
    });

    $("pluginsGrid").innerHTML = list
      .map(
        (p) => `
      <article class="tile" style="padding:18px;">
        <div>
          <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px;">
            <div>
              <div style="font-weight:700; font-size:13.5px;">${escapeHtml(p.name)}</div>
              <div style="margin-top:5px;"><span class="chip ${p.tier === "core" ? "chip-accent" : ""}">${p.tier === "core" ? "Ядро" : escapeHtml(p.target)}</span></div>
            </div>
            <label class="hw-switch">
              <input type="checkbox" ${p.enabled ? "checked" : ""} data-plugin-id="${p.id}" />
              <span class="hw-track"></span>
            </label>
          </div>
          <p class="tile-sub" style="margin-top:10px;">${escapeHtml(p.desc)}</p>
        </div>
        <div style="display:flex; justify-content:space-between; margin-top:14px; padding-top:10px; border-top:1px solid var(--border); font-family:var(--font-mono); font-size:11px; color:var(--ink-3);">
          <span>v${p.ver}</span>
          <span>${p.enabled ? "Активен" : "Отключён"}</span>
        </div>
      </article>`
      )
      .join("");

    $("pluginsGrid").querySelectorAll("[data-plugin-id]").forEach((inp) => {
      inp.addEventListener("change", () => {
        const pl = state.plugins.find((x) => x.id === inp.dataset.pluginId);
        if (!pl) return;
        pl.enabled = inp.checked;
        appendLog("CORE", `Плагин «${pl.name}» ${pl.enabled ? "включён" : "отключён"}`, "info");
        showToast("Плагин", `${pl.name}: ${pl.enabled ? "включён" : "отключён"}`);
        renderPlugins();
      });
    });
  }

  /* ================================
     CUSTOM SECTIONS
     ================================ */
  function renderCustomSection() {
    const sec = state.customSections.find((s) => s.id === state.activeCustomId);
    const wrap = $("customSectionContent");
    if (!sec) return;

    const q = ($("customSearch").value || "").trim().toLowerCase();
    const rows = sec.rows.map((r, idx) => ({ r, idx })).filter(({ r }) => !q || r.join(" ").toLowerCase().includes(q));

    if (state.customLayout === "cards") {
      wrap.innerHTML = rows.length
        ? `<div class="cards-3">${rows
            .map(
              ({ r, idx }) => `
            <article class="tile" style="padding:18px; gap:8px; justify-content:flex-start;">
              <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
                <div style="font-weight:700; font-size:14px;">${escapeHtml(r[0] || "Без названия")}</div>
                <button class="btn btn-ghost btn-sm" data-del-row="${idx}" type="button">✕</button>
              </div>
              ${sec.columns
                .slice(1)
                .map(
                  (col, cIdx) => `
                <div style="font-size:12px;">
                  <span class="mono dim" style="font-size:10.5px;">${escapeHtml(col)}:</span>
                  <span style="margin-left:5px;">${escapeHtml(r[cIdx + 1] || "—")}</span>
                </div>`
                )
                .join("")}
            </article>`
            )
            .join("")}</div>`
        : `<div class="tile"><div class="muted">Записей пока нет.</div></div>`;
    } else {
      wrap.innerHTML = `
        <div class="tile" style="padding:14px 18px;">
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  ${sec.columns.map((c) => `<th>${escapeHtml(c)}</th>`).join("")}
                  <th style="width:82px;"></th>
                </tr>
              </thead>
              <tbody>
                ${
                  rows.length
                    ? rows
                        .map(
                          ({ r, idx }) => `
                    <tr>
                      ${sec.columns
                        .map((_, cIdx) => {
                          const val = r[cIdx] || "—";
                          if (cIdx === 0) return `<td><strong>${escapeHtml(val)}</strong></td>`;
                          if (val === "Проверен") return `<td><span class="chip chip-ok">${escapeHtml(val)}</span></td>`;
                          if (val === "Тест") return `<td><span class="chip chip-accent">${escapeHtml(val)}</span></td>`;
                          return `<td>${escapeHtml(val)}</td>`;
                        })
                        .join("")}
                      <td><button class="btn btn-ghost btn-sm" data-del-row="${idx}" type="button">Удалить</button></td>
                    </tr>`
                        )
                        .join("")
                    : `<tr><td colspan="${sec.columns.length + 1}" class="muted">Записей пока нет.</td></tr>`
                }
              </tbody>
            </table>
          </div>
        </div>`;
    }

    wrap.querySelectorAll("[data-del-row]").forEach((btn) => {
      btn.addEventListener("click", () => {
        sec.rows.splice(Number(btn.dataset.delRow), 1);
        saveSections();
        renderCustomNav();
        renderCustomSection();
      });
    });
  }

  /* ================================
     ACCESS & MCP
     ================================ */
  function renderAccess() {
    $("invitesTbody").innerHTML = state.invites
      .map(
        (inv) => `
      <tr>
        <td class="mono">${escapeHtml(inv.code)}</td>
        <td>${escapeHtml(inv.label)}</td>
        <td class="mono">${inv.role}</td>
        <td><span class="chip ${inv.status === "active" ? "chip-ok" : ""}">${inv.status === "active" ? "Активен" : inv.status === "used" ? "Использован" : "Отозван"}</span></td>
        <td>${inv.status === "active" ? `<button class="btn btn-ghost btn-sm" data-revoke-inv="${inv.id}" type="button">Отозвать</button>` : ""}</td>
      </tr>`
      )
      .join("");

    $("invitesTbody").querySelectorAll("[data-revoke-inv]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const inv = state.invites.find((x) => x.id === Number(btn.dataset.revokeInv));
        if (inv) {
          inv.status = "revoked";
          showToast("Инвайт отозван", inv.code);
          renderAccess();
        }
      });
    });

    $("mcpTokensTbody").innerHTML = state.mcpTokens
      .map(
        (t) => `
      <tr>
        <td><div style="font-weight:600;">${escapeHtml(t.label)}</div><div class="mono dim" style="font-size:11px;">${escapeHtml(t.prefix)}</div></td>
        <td><span class="chip ${t.scope === "admin" ? "chip-accent" : ""}">${t.scope}</span></td>
        <td class="mono">${t.confirm ? "Да" : "Нет"}</td>
        <td><button class="btn btn-ghost btn-sm" data-del-mcp="${t.id}" type="button">Удалить</button></td>
      </tr>`
      )
      .join("");

    $("mcpTokensTbody").querySelectorAll("[data-del-mcp]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.mcpTokens = state.mcpTokens.filter((x) => x.id !== Number(btn.dataset.delMcp));
        showToast("MCP-токен удалён", "Доступ агента отозван");
        renderAccess();
      });
    });
  }

  /* ================================
     BOTTOM CONSOLE
     ================================ */
  function setConsoleOpen(open) {
    state.consoleOpen = open;
    $("appRoot").classList.toggle("console-open", open);
    renderConsole();
  }

  function renderConsole() {
    $("consoleTabs").querySelectorAll(".console-tab").forEach((t) => {
      t.classList.toggle("active", t.dataset.src === state.consoleSource);
    });
    const lines = state.logs.filter((l) => state.consoleSource === "all" || l.src === state.consoleSource);
    $("consoleBody").innerHTML = lines
      .map(
        (l) => `
      <div class="log-line">
        <span class="log-ts">${l.ts}</span>
        <span class="log-src">[${escapeHtml(l.src)}]</span>
        <span class="${l.level === "ok" ? "log-ok" : l.level === "err" ? "log-err" : ""}">${escapeHtml(l.msg)}</span>
      </div>`
      )
      .join("");
  }

  /* ================================
     COMMAND PALETTE
     ================================ */
  function getCommands() {
    return [
      { label: "Перейти: Обзор", hint: "Tab", run: () => switchView("overview") },
      { label: "Перейти: Магазины и боты", hint: "Tab", run: () => switchView("shops") },
      { label: "Перейти: Склад и автовыдача", hint: "Tab", run: () => switchView("delivery") },
      { label: "Перейти: Плагины", hint: "Tab", run: () => switchView("plugins") },
      { label: "Перейти: Доступ и AI / MCP", hint: "Tab", run: () => switchView("access") },
      { label: "Перейти: Хост и Telegram", hint: "Tab", run: () => switchView("settings") },
      ...state.customSections.map((s) => ({ label: `Мой раздел: ${s.name}`, hint: "MY", run: () => switchView("custom", s.id) })),
      { label: "Дизайн: Открыть редактор цветов", hint: "Тема", run: () => setThemeDrawer(true) },
      { label: "Действие: Создать свой раздел", hint: "+", run: () => openModal("newSectionModal") },
      { label: "Действие: Подключить магазин", hint: "+ Бот", run: () => openModal("addShopModal") },
      { label: "Действие: Открыть / скрыть консоль", hint: "Logs", run: () => setConsoleOpen(!state.consoleOpen) },
    ];
  }

  function renderCmdList() {
    const q = ($("cmdInput").value || "").trim().toLowerCase();
    const cmds = getCommands().filter((c) => !q || c.label.toLowerCase().includes(q));
    const list = $("cmdList");
    list.innerHTML = cmds.length
      ? cmds
          .map(
            (c, i) => `
          <button class="cmd-item ${i === 0 ? "active" : ""}" data-cmd-idx="${i}" type="button">
            <span>${escapeHtml(c.label)}</span>
            <span class="kbd">${escapeHtml(c.hint)}</span>
          </button>`
          )
          .join("")
      : `<div style="padding:12px;" class="dim">Ничего не найдено</div>`;

    list.querySelectorAll(".cmd-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        closeModal("cmdModal");
        cmds[Number(btn.dataset.cmdIdx)].run();
      });
    });
  }

  /* ================================
     EVENTS & MODALS
     ================================ */
  function openModal(id) { $(id).classList.remove("hidden"); }
  function closeModal(id) { $(id).classList.add("hidden"); }
  function setThemeDrawer(open) { $("themeDrawer").classList.toggle("open", open); }

  document.querySelectorAll("[data-close-modal]").forEach((b) => b.addEventListener("click", () => closeModal(b.dataset.closeModal)));
  document.querySelectorAll(".overlay").forEach((ov) => ov.addEventListener("click", (e) => { if (e.target === ov) ov.classList.add("hidden"); }));
  document.querySelectorAll(".nav-item[data-view]").forEach((b) => b.addEventListener("click", () => switchView(b.dataset.view)));
  document.querySelectorAll("[data-jump]").forEach((b) => b.addEventListener("click", () => switchView(b.dataset.jump)));

  $("mobileMenuBtn").addEventListener("click", () => {
    $("sidebar").classList.toggle("open");
    $("sidebarBackdrop").classList.toggle("open");
  });
  $("sidebarBackdrop").addEventListener("click", closeMobileSidebar);

  // Theme drawer wiring
  ["openThemeTopBtn", "openThemeSidebarBtn", "openThemeSettingsBtn"].forEach((id) => {
    $(id).addEventListener("click", () => setThemeDrawer(true));
  });
  ["closeThemeBtn", "doneThemeBtn"].forEach((id) => {
    $(id).addEventListener("click", () => setThemeDrawer(false));
  });

  function bindColor(inputId, key) {
    $(inputId).addEventListener("input", (e) => {
      state.theme.id = "custom";
      state.theme[key] = e.target.value;
      saveTheme();
      applyTheme();
    });
  }
  bindColor("pickAccent", "accent");
  bindColor("pickBg", "bg");
  bindColor("pickTile", "tile");
  bindColor("pickBorder", "border");

  $("pickRadius").addEventListener("input", (e) => {
    state.theme.id = "custom";
    state.theme.radius = Number(e.target.value);
    saveTheme();
    applyTheme();
  });
  $("pickBtnRadius").addEventListener("input", (e) => {
    state.theme.id = "custom";
    state.theme.btnRadius = Number(e.target.value);
    saveTheme();
    applyTheme();
  });
  $("resetThemeBtn").addEventListener("click", () => {
    state.theme = { ...THEME_PRESETS[0] };
    saveTheme();
    applyTheme();
    showToast("Тема сброшена", "Восстановлен стандартный Acid Lime");
  });

  // Period
  $("periodSeg").querySelectorAll(".seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.period = btn.dataset.period;
      $("periodSeg").querySelectorAll(".seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
      renderChart();
    });
  });

  // Shops
  $("shopSearch").addEventListener("input", renderBots);
  $("shopFilterSeg").querySelectorAll(".seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.shopFilter = btn.dataset.filter;
      $("shopFilterSeg").querySelectorAll(".seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
      renderBots();
    });
  });
  $("openAddShopBtn").addEventListener("click", () => openModal("addShopModal"));
  $("newShopPlatform").addEventListener("change", (e) => {
    const fp = e.target.value === "funpay";
    $("fpKeyField").classList.toggle("hidden", !fp);
    $("poCookieField").classList.toggle("hidden", fp);
  });
  $("addShopForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("newShopName").value.trim();
    const platform = $("newShopPlatform").value;
    const autostart = $("newShopAutostart").checked;
    state.bots.push({
      id: "bot-" + Date.now(),
      name,
      platform,
      engine: platform === "funpay" ? "FunPay Cardinal v0.1.16" : "Playerok Universal v1.4",
      account: name.replace(/\s+/g, "_"),
      status: autostart ? "running" : "stopped",
      ramMb: 182,
      cpuPct: 2.5,
      uptime: autostart ? "0ч 01м" : "—",
      orders24h: 0,
      bridge: true,
      tgPanel: $("newShopTgToken").value.trim() ? "подключена" : "выкл",
      proxy: $("newShopProxy").value.trim() || "direct",
      logSrc: platform === "funpay" ? "FP-CARDINAL" : "PO-UNIVERSAL",
    });
    closeModal("addShopModal");
    $("addShopForm").reset();
    appendLog("CORE", `Создан экземпляр «${name}» (${platform})`, "ok");
    showToast("Магазин подключён", name);
    renderOverviewBotTiles();
    renderBots();
  });

  // Stock
  $("openAddStockBtn").addEventListener("click", () => {
    $("stockTargetSelect").innerHTML = state.stocks
      .map((s) => `<option value="${s.id}" ${s.id === state.selectedStockId ? "selected" : ""}>${escapeHtml(s.name)}</option>`)
      .join("");
    openModal("addStockModal");
  });
  $("addStockForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const target = state.stocks.find((s) => s.id === $("stockTargetSelect").value);
    const lines = $("stockLinesInput").value.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
    if (target && lines.length) {
      target.lines.push(...lines);
      state.selectedStockId = target.id;
      appendLog("CORE", `Склад «${target.name}» пополнен на +${lines.length}`, "ok");
      showToast("Склад пополнен", `+${lines.length} ед.`);
      renderDelivery();
    }
    $("stockLinesInput").value = "";
    closeModal("addStockModal");
  });

  // Plugins
  $("pluginSearch").addEventListener("input", renderPlugins);
  $("pluginTierSeg").querySelectorAll(".seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.pluginTier = btn.dataset.tier;
      $("pluginTierSeg").querySelectorAll(".seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
      renderPlugins();
    });
  });
  $("uploadPluginBtn").addEventListener("click", () => showToast("Загрузка плагина", "Сюда загружается .py бота или пакет ядра с manifest.json."));

  // Custom sections
  $("openNewSectionBtn").addEventListener("click", () => openModal("newSectionModal"));
  $("newSectionForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("secNameInput").value.trim();
    const desc = $("secDescInput").value.trim();
    const columns = $("secColsInput").value.split(",").map((s) => s.trim()).filter(Boolean);
    if (!name || !columns.length) return;
    const sec = { id: "sec-" + Date.now(), name, desc, columns, rows: [] };
    state.customSections.push(sec);
    saveSections();
    renderCustomNav();
    closeModal("newSectionModal");
    $("newSectionForm").reset();
    switchView("custom", sec.id);
    showToast("Раздел создан", `«${name}» добавлен в сайдбар`);
  });
  $("customSearch").addEventListener("input", renderCustomSection);
  $("customLayoutSeg").querySelectorAll(".seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.customLayout = btn.dataset.layout;
      $("customLayoutSeg").querySelectorAll(".seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
      renderCustomSection();
    });
  });
  $("openAddRecordBtn").addEventListener("click", () => {
    const sec = state.customSections.find((s) => s.id === state.activeCustomId);
    if (!sec) return;
    $("addRecordTitle").textContent = `Новая запись — ${sec.name}`;
    $("addRecordFields").innerHTML = sec.columns
      .map(
        (col, idx) => `
      <div class="field ${idx === sec.columns.length - 1 ? "full" : ""}">
        <label>${escapeHtml(col)}</label>
        <input class="input" data-col-idx="${idx}" ${idx === 0 ? "required" : ""} />
      </div>`
      )
      .join("");
    openModal("addRecordModal");
  });
  $("addRecordForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const sec = state.customSections.find((s) => s.id === state.activeCustomId);
    if (!sec) return;
    const row = sec.columns.map((_, idx) => {
      const inp = $("addRecordFields").querySelector(`[data-col-idx="${idx}"]`);
      return inp ? inp.value.trim() : "";
    });
    sec.rows.unshift(row);
    saveSections();
    closeModal("addRecordModal");
    renderCustomNav();
    renderCustomSection();
    showToast("Запись добавлена", sec.name);
  });
  $("deleteCustomSectionBtn").addEventListener("click", () => {
    if (state.customSections.length <= 1) {
      showToast("Нельзя удалить", "Оставьте хотя бы один раздел");
      return;
    }
    const sec = state.customSections.find((s) => s.id === state.activeCustomId);
    state.customSections = state.customSections.filter((s) => s.id !== state.activeCustomId);
    saveSections();
    renderCustomNav();
    switchView("overview");
    if (sec) showToast("Раздел удалён", sec.name);
  });

  // Invites & MCP
  function rand4() { return Math.random().toString(36).slice(2, 6).toUpperCase(); }
  $("createInviteBtn").addEventListener("click", () => {
    const code = `LG-${rand4()}-${rand4()}-${rand4()}`;
    state.invites.unshift({ id: Date.now(), code, label: "Новый доступ", role: "viewer", status: "active" });
    renderAccess();
    appendLog("CORE", `Создан инвайт-ключ ${code.slice(0, 7)}•••`, "info");
    showToast("Инвайт создан", code);
  });
  $("createMcpTokenBtn").addEventListener("click", () => {
    const prefix = `lgs_${rand4()}•••`;
    state.mcpTokens.unshift({ id: Date.now(), prefix, label: "Новый AI-агент", scope: "read", confirm: true });
    renderAccess();
    appendLog("MCP", `Выпущен токен ${prefix} (scope: read)`, "ok");
    showToast("MCP-токен создан", prefix);
  });

  // Console
  $("toggleConsoleBtn").addEventListener("click", () => setConsoleOpen(!state.consoleOpen));
  $("openConsoleFromOverview").addEventListener("click", () => setConsoleOpen(true));
  $("consoleCloseBtn").addEventListener("click", () => setConsoleOpen(false));
  $("consoleClearBtn").addEventListener("click", () => { state.logs = []; renderConsole(); });
  $("consolePauseBtn").addEventListener("click", () => {
    state.consolePaused = !state.consolePaused;
    $("consolePauseBtn").textContent = state.consolePaused ? "Продолжить" : "Пауза";
  });
  $("consoleTabs").querySelectorAll(".console-tab").forEach((t) => {
    t.addEventListener("click", () => { state.consoleSource = t.dataset.src; renderConsole(); });
  });

  // Command palette
  $("openCmdBtn").addEventListener("click", () => {
    openModal("cmdModal");
    $("cmdInput").value = "";
    renderCmdList();
    setTimeout(() => $("cmdInput").focus(), 20);
  });
  $("cmdInput").addEventListener("input", renderCmdList);
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openModal("cmdModal");
      $("cmdInput").value = "";
      renderCmdList();
      setTimeout(() => $("cmdInput").focus(), 20);
    } else if (e.key === "Escape") {
      document.querySelectorAll(".overlay").forEach((ov) => ov.classList.add("hidden"));
      setThemeDrawer(false);
    }
  });

  // Auth preview
  $("openAuthPreviewBtn").addEventListener("click", () => openModal("authModal"));
  $("authModeSeg").querySelectorAll(".seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.auth;
      $("authModeSeg").querySelectorAll(".seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
      const extra = $("authExtraField");
      if (mode === "login") extra.classList.add("hidden");
      else {
        extra.classList.remove("hidden");
        $("authExtraLabel").textContent = mode === "register" ? "Одноразовый инвайт-код" : "Setup-токен из data/setup_token.txt";
        $("authExtraInput").placeholder = mode === "register" ? "LG-XXXX-XXXX-XXXX" : "LGS-SETUP-...";
      }
    });
  });
  $("authPreviewForm").addEventListener("submit", (e) => {
    e.preventDefault();
    closeModal("authModal");
    showToast("Авторизация", "Вход подтверждён (прототип)");
  });

  // Misc settings
  $("backupNowBtn").addEventListener("click", () => {
    appendLog("CORE", "Создан архив data/backups/lgshops-2026-12-16.zip (4.2 MB)", "ok");
    showToast("Бэкап создан", "SQLite и конфиги ботов сохранены");
  });
  $("restartAllBotsBtn").addEventListener("click", () => {
    state.bots.forEach((b) => { b.status = "running"; b.uptime = "0ч 01м"; });
    appendLog("CORE", "Выполнен рестарт всех экземпляров ботов", "ok");
    showToast("Рестарт всех", "Боты перезапущены");
    renderOverviewBotTiles();
    renderBots();
  });
  document.querySelectorAll("[data-toast-toggle]").forEach((inp) => {
    inp.addEventListener("change", () => showToast(inp.dataset.toastToggle, inp.checked ? "Включено" : "Отключено"));
  });

  // Live heartbeat when console is open
  const sampleEvents = [
    ["FP-CARDINAL", "Heartbeat OK · очередь чатов: 0 · задержка FunPay 114 ms", "info"],
    ["PO-UNIVERSAL", "EventListener poll OK · активных сделок: 2", "info"],
    ["CORE", "Bridge sync: остатки склада проверены", "ok"],
  ];
  let sIdx = 0;
  setInterval(() => {
    if (!state.consoleOpen || state.consolePaused) return;
    const [src, msg, lvl] = sampleEvents[sIdx++ % sampleEvents.length];
    appendLog(src, msg, lvl);
  }, 9000);

  // Init
  renderThemePresets();
  applyTheme();
  renderCustomNav();
  renderChart();
  renderOverviewBotTiles();
  renderBots();
  renderDelivery();
  renderPlugins();
  renderAccess();
  renderConsole();
})();
