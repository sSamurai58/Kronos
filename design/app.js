const screens = {
  auth: "Авторизация",
  home: "Главная",
  finance: "Финансы",
  habits: "Привычки",
  sport: "Спорт",
  settings: "Настройки",
};

const periods = ["День", "Неделя", "Месяц", "Год", "Всё время"];
const themes = [
  "Как в системе",
  "Светлая",
  "Тёмная",
  "Neural Network",
  "Неоновый спектр",
  "Синий сигнал",
  "Малиновый импульс",
  "Изумруд",
  "Фиолетовый разряд",
  "Янтарь",
  "Голубой циан",
  "Оранжевый",
  "Песочный",
  "Алый",
  "Графит",
  "ALONE",
  "Красная дюна",
  "Тихий Хром",
];

const palettes = {
  "Neural Network": { bg: "#0F172A", card: "#162033", raised: "#1C2940", text: "#FFFFFF", secondary: "#C7D2FE", muted: "#94A3B8", accent: "#6366F1", accentText: "#FFFFFF", scheme: "dark" },
  "Неоновый спектр": { bg: "#0B070A", card: "#161016", raised: "#221820", text: "#F5F7FF", secondary: "#AEB6C2", muted: "#8B93A0", accent: "#3D5AFE", accentText: "#FFFFFF", scheme: "dark" },
  "Синий сигнал": { bg: "#FFFFFF", card: "#FFFFFF", raised: "#E8ECEF", text: "#000000", secondary: "#001B4A", muted: "#4B5563", accent: "#0067F4", accentText: "#FFFFFF", scheme: "light" },
  "Малиновый импульс": { bg: "#FAFAFA", card: "#FFFFFF", raised: "#E4E4E4", text: "#000000", secondary: "#141414", muted: "#525252", accent: "#FF2C5F", accentText: "#FFFFFF", scheme: "light" },
  "Изумруд": { bg: "#FFFFFF", card: "#FFFFFF", raised: "#E7F6F1", text: "#171717", secondary: "#4E525B", muted: "#5C616A", accent: "#02BC73", accentText: "#042F2E", scheme: "light" },
  "Фиолетовый разряд": { bg: "#FFFFFF", card: "#FFFFFF", raised: "#EFF0F5", text: "#000000", secondary: "#120C26", muted: "#525252", accent: "#6027FF", accentText: "#FFFFFF", scheme: "light" },
  "Янтарь": { bg: "#FFFFFF", card: "#FFFFFF", raised: "#F4F4F4", text: "#141414", secondary: "#3F3F46", muted: "#6B6B6B", accent: "#FFC90F", accentText: "#141414", scheme: "light" },
  "Голубой циан": { bg: "#FFFFFF", card: "#FFFFFF", raised: "#EBF0F3", text: "#003F54", secondary: "#0F4C63", muted: "#4B6B78", accent: "#00D0FF", accentText: "#003040", scheme: "light" },
  "Оранжевый": { bg: "#FFFFFF", card: "#FFFFFF", raised: "#F6F1F4", text: "#35202F", secondary: "#5C4252", muted: "#6F5A66", accent: "#FF5910", accentText: "#FFFFFF", scheme: "light" },
  "Песочный": { bg: "#FFFFFF", card: "#FFFFFF", raised: "#F6F1EA", text: "#161616", secondary: "#515151", muted: "#6B6B6B", accent: "#ECCEAA", accentText: "#161616", scheme: "light" },
  "Алый": { bg: "#FFFFFF", card: "#FFFFFF", raised: "#F4F4F4", text: "#141414", secondary: "#3F3F46", muted: "#6B6B6B", accent: "#FE2C2B", accentText: "#FFFFFF", scheme: "light" },
  "Графит": { bg: "#FFFFFF", card: "#FFFFFF", raised: "#F2F2F2", text: "#000000", secondary: "#313131", muted: "#5C5C5C", accent: "#313131", accentText: "#FFFFFF", scheme: "light" },
  "ALONE": { bg: "#0E2931", card: "#12484C", raised: "#2B7574", text: "#E2E2E0", secondary: "#D5D5D2", muted: "#B7C4C3", accent: "#861211", accentText: "#FFFFFF", scheme: "dark" },
  "Красная дюна": { bg: "#ECE7D5", card: "#F4F0E4", raised: "#E2DCC8", text: "#30292A", secondary: "#806055", muted: "#837D75", accent: "#A33633", accentText: "#FFFFFF", scheme: "light" },
};

const demoProfile = { name: "Алексей", letter: "А", level: 5, exp: 40 };

const demoFinance = {
  День: { spend: 1840, income: 0, rows: [["Продукты", "Расход", -1500], ["Кофе", "Расход", -280], ["Проезд", "Расход", -60]] },
  Неделя: { spend: 9620, income: 0, rows: [["Продукты", "Расход", -4200], ["Транспорт", "Расход", -980], ["Кафе", "Расход", -1440], ["Дом", "Расход", -3000]] },
  Месяц: { spend: 38400, income: 72000, rows: [["Зарплата", "Доход", 72000], ["Продукты", "Расход", -16800], ["Жильё", "Расход", -15000], ["Транспорт", "Расход", -6600]] },
  Год: { spend: 412000, income: 864000, rows: [["Доход за год", "Доход", 864000], ["Расход за год", "Расход", -412000]] },
  "Всё время": { spend: 690000, income: 1410000, rows: [["Доход", "Доход", 1410000], ["Расход", "Расход", -690000]] },
};

const demoHabits = [
  ["water", "want", "Выпить воду", true],
  ["warmup", "want", "Зарядка", false],
  ["read", "want", "Чтение", true],
  ["sweet", "avoid", "Сладкое вечером", false],
];

const demoHabitStats = { Неделя: "71%", Месяц: "64%", Год: "58%", "Всё время": "61%" };
const demoSportStats = { День: "1", Неделя: "4", Месяц: "16", Год: "140", "Всё время": "210" };

const state = {
  screen: "auth",
  period: "День",
  theme: "Как в системе",
  logout: false,
  selected: null,
  openTo: "",
  checks: Object.fromEntries(demoHabits.map(([id, , , on]) => [id, on])),
  comments: loadComments(),
};

const startScreen = new URLSearchParams(location.search).get("screen");
if (screens[startScreen]) state.screen = startScreen;

const viewport = document.getElementById("viewport");
const logoutLayer = document.getElementById("logout-layer");
const sheet = document.getElementById("sheet");
const blockName = document.getElementById("block-name");
const commentInput = document.getElementById("comment");
const openBlock = document.getElementById("open-block");
const savedComment = document.getElementById("saved-comment");
const root = document.documentElement;

function loadComments() {
  try {
    const raw = localStorage.getItem("kronos-design-comments");
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  } catch (error) {
    console.error(error);
    return {};
  }
}

function saveComments() {
  try {
    localStorage.setItem("kronos-design-comments", JSON.stringify(state.comments));
  } catch (error) {
    console.error(error);
  }
}

function block(id, title, html, open) {
  const target = open ? ` data-open="${open}"` : "";
  return `<section class="block" data-block="${id}" data-title="${title}"${target}>${html}</section>`;
}

const icons = {
  user: '<circle cx="12" cy="8" r="3.2"/><path d="M5.5 19c1.4-3 3.6-4.5 6.5-4.5S17.1 16 18.5 19"/>',
  wallet: '<rect x="3.5" y="7" width="17" height="12" rx="2"/><path d="M3.5 10h17"/><path d="M16 14.5h2.5"/>',
  sport: '<path d="M7 9v6M17 9v6M4.5 10.5v3M19.5 10.5v3M7 12h10"/>',
  habits: '<path d="M8 7h11M8 12h11M8 17h11"/><path d="M4.5 7.2l1 1 2-2M4.5 12.2l1 1 2-2M4.5 17.2l1 1 2-2"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6 6l1.6 1.6M16.4 16.4L18 18M18 6l-1.6 1.6M7.6 16.4L6 18"/>',
  level: '<path d="M12 4.5l2.1 4.3 4.7.7-3.4 3.3.8 4.7L12 15.8 7.8 17.5l.8-4.7L5.2 9.5l4.7-.7z"/>',
  exp: '<path d="M12 20V9"/><path d="M7.5 13.5L12 9l4.5 4.5"/>',
};

function icon(name) {
  return `<span class="icon-tile" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg></span>`;
}

function chevron() {
  return `<span class="chevron" aria-hidden="true"></span>`;
}

function rowCard(iconName, title, subtitle, go) {
  return `<button type="button" class="row-card" data-go="${go}">${icon(iconName)}<span class="grow"><strong>${title}</strong><span>${subtitle}</span></span>${chevron()}</button>`;
}

function nav(active) {
  const items = [
    ["home", "Главная"],
    ["finance", "Финансы"],
    ["sport", "Спорт"],
    ["habits", "Привычки"],
    ["settings", "Настройки"],
  ];
  return `<nav class="nav block" data-block="nav" data-title="Нижнее меню" aria-label="Разделы">${items
    .map(([id, label]) => `<button type="button" class="nav-item${id === active ? " is-active" : ""}" data-go="${id}"${id === active ? ' aria-current="page"' : ""}>${label}</button>`)
    .join("")}</nav>`;
}

function periodBar() {
  return `<div class="period" role="group" aria-label="Период статистики">${periods
    .map((period) => `<button type="button" data-period="${period}" class="${period === state.period ? "is-active" : ""}" aria-pressed="${period === state.period}">${period}</button>`)
    .join("")}</div>`;
}

function renderAuth() {
  return `<div class="screen screen-auth">
    ${block("auth-brand", "Название", `<div class="brand"><h1>Kronos</h1><p class="brand-line">Финансы, тренировки и привычки</p></div>`)}
    <div class="auth-actions">
      ${block("auth-main", "Основные способы входа", `<div class="stack">
        <button type="button" class="auth-btn auth-apple" data-go="home">Войти через Apple</button>
        <button type="button" class="auth-btn auth-google" data-go="home">Войти через Google</button>
        <button type="button" class="auth-btn auth-vk" data-go="home">Войти через VK</button>
        <button type="button" class="auth-btn auth-telegram" data-go="home">Войти через Telegram</button>
      </div>`)}
      ${block("auth-reserve", "Резервный вход", `<button type="button" class="auth-btn auth-reserve">Войти по почте или номеру телефона</button>`)}
    </div>
  </div>`;
}

function money(value) {
  const sign = value > 0 ? "+" : value < 0 ? "−" : "";
  return `${sign}${Math.abs(value).toLocaleString("ru-RU")} ₽`;
}

function habitDone() {
  return demoHabits.filter(([id]) => state.checks[id]).length;
}

function habitChecks(group) {
  return demoHabits
    .filter(([, kind]) => kind === group)
    .map(([id, , label]) => `<button type="button" class="check${state.checks[id] ? " is-on" : ""}" data-check="${id}" aria-pressed="${Boolean(state.checks[id])}"><span class="box" aria-hidden="true"></span><span>${label}</span></button>`)
    .join("");
}

function renderHome() {
  const day = demoFinance["День"];
  return `<div class="screen">
    ${block("home-profile", "Профиль", `<div class="profile">
      <div class="grow">
        <strong>${demoProfile.name}</strong>
        <p class="meta">Уровень ${demoProfile.level} · ${demoProfile.exp} exp</p>
      </div>
      <div class="avatar" aria-hidden="true">${demoProfile.letter}</div>
    </div>`)}
    ${block("home-stats", "Уровень и exp", `<div class="stat-grid">
      <div class="stat-tile">${icon("level")}<strong>${demoProfile.level}</strong><span>Уровень</span></div>
      <div class="stat-tile">${icon("exp")}<strong>${demoProfile.exp}</strong><span>exp</span></div>
    </div>`)}
    ${block("home-finance", "Плашка Финансы", rowCard("wallet", "Финансы", `Расход за день ${money(-day.spend)}`, "finance"), "finance")}
    ${block("home-sport", "Плашка Спорт", rowCard("sport", "Спорт", "Сегодня отмечено", "sport"), "sport")}
    ${block("home-habits", "Плашка Привычки", rowCard("habits", "Привычки", `${habitDone()} из ${demoHabits.length} сегодня`, "habits"), "habits")}
    ${block("home-settings", "Настройки", `<button type="button" class="settings-link" data-go="settings">Настройки</button>`, "settings")}
  </div>`;
}

function renderFinance() {
  const demo = demoFinance[state.period];
  return `<div class="screen">
    ${block("finance-title", "Заголовок финансов", `<h2 class="section-title">Финансы</h2>`)}
    ${block("finance-period", "Период статистики", periodBar())}
    ${block("finance-stats", "Статистика финансов", `<div class="card feature"><p class="card-kicker">Итог за период</p><p class="stat">${money(demo.income - demo.spend)}</p><p class="meta">Расход ${money(-demo.spend)} · доход ${money(demo.income)}</p></div>`)}
    ${block("finance-list", "Список операций", `<div class="card list">${demo.rows
      .map(([name, kind, sum]) => `<div class="row"><span class="grow"><strong>${name}</strong><span class="meta">${kind}</span></span><span class="sum${sum > 0 ? " is-in" : ""}">${money(sum)}</span></div>`)
      .join("")}</div>`)}
  </div>`;
}

function renderHabits() {
  const percent = state.period === "День" ? `${Math.round((habitDone() / demoHabits.length) * 100)}%` : demoHabitStats[state.period];
  return `<div class="screen">
    ${block("habits-title", "Заголовок привычек", `<h2 class="section-title">Привычки</h2>`)}
    ${block("habits-want", "Хочу", `<div class="card"><p class="card-kicker">Хочу</p>${habitChecks("want")}</div>`)}
    ${block("habits-avoid", "Не хочу", `<div class="card"><p class="card-kicker">Не хочу</p>${habitChecks("avoid")}</div>`)}
    ${block("habits-period", "Период статистики", periodBar())}
    ${block("habits-stats", "Статистика привычек", `<div class="card feature"><p class="card-kicker">Выполнение за период</p><p class="stat">${percent}</p></div>`)}
  </div>`;
}

function renderSport() {
  return `<div class="screen">
    ${block("sport-title", "Заголовок спорта", `<h2 class="section-title">Спорт</h2>`)}
    ${block("sport-level", "Уровень и exp", `<div class="card feature"><p class="card-kicker">Уровень</p><p class="stat">${demoProfile.level}</p><p class="meta">${demoProfile.exp} exp</p><div class="level-rule" aria-hidden="true"><span></span></div></div>`)}
    ${block("sport-workout", "Ежедневная тренировка", `<div class="card list"><p class="card-kicker">Сегодня</p>
      <div class="row"><span class="grow"><strong>Приседания</strong><span class="meta">3 подхода · 12 повторений</span></span></div>
      <div class="row"><span class="grow"><strong>Отжимания</strong><span class="meta">3 подхода · 10 повторений</span></span></div>
    </div>`)}
    ${block("sport-manual", "Отметка вне приложения", `<div class="card"><p class="card-kicker">Вне приложения</p><p>Подтягивания</p><p class="meta">3 подхода · 8 повторений</p></div>`)}
    ${block("sport-period", "Период статистики", periodBar())}
    ${block("sport-stats", "Статистика спорта", `<div class="card feature"><p class="card-kicker">Тренировки за период</p><p class="stat">${demoSportStats[state.period]}</p></div>`)}
    ${block("sport-community", "Сообщества и рейтинг", `<div class="card list"><p class="card-kicker">Сообщество Утро</p>
      <div class="row"><span class="grow"><strong>Алексей</strong><span class="meta">Открытое сообщество</span></span><span>1</span></div>
      <div class="row"><span class="grow"><strong>Марина</strong><span class="meta">Рейтинг сообщества</span></span><span>2</span></div>
      <div class="row"><span class="grow"><strong>Общий рейтинг</strong><span class="meta">Все пользователи</span></span><span>4</span></div>
    </div>`)}
  </div>`;
}

function renderSettings() {
  return `<div class="screen">
    ${block("settings-title", "Заголовок настроек", `<h2 class="section-title">Настройки</h2>`)}
    ${block("settings-profile", "Профиль в настройках", `<div class="card profile"><div class="avatar" aria-hidden="true">${demoProfile.letter}</div><div class="grow"><strong>${demoProfile.name}</strong><p class="meta">Уровень ${demoProfile.level} · ${demoProfile.exp} exp</p></div></div>`)}
    ${block("settings-theme", "Выбор темы", `<div class="theme-list">${themes
      .map((theme) => `<button type="button" class="theme${theme === state.theme ? " is-active" : ""}" data-theme-choice="${theme}" aria-pressed="${theme === state.theme}"><span>${theme}</span><span class="meta">${theme === state.theme ? "Выбрана" : ""}</span></button>`)
      .join("")}</div>`)}
    ${block("settings-logout", "Выход", `<button type="button" class="danger" data-logout>Выйти</button>`)}
  </div>`;
}

const renderers = {
  auth: renderAuth,
  home: renderHome,
  finance: renderFinance,
  habits: renderHabits,
  sport: renderSport,
  settings: renderSettings,
};

function clearPalette() {
  ["--bg", "--card", "--raised", "--text", "--secondary", "--muted", "--line", "--accent", "--accent-text", "--focus", "--stage", "--tile"].forEach((name) => {
    root.style.removeProperty(name);
  });
  root.style.colorScheme = "";
}

function followScheme(scheme) {
  root.dataset.theme = scheme;
  root.style.colorScheme = scheme;
}

function applyTheme() {
  clearPalette();
  const palette = palettes[state.theme];
  if (palette) {
    followScheme(palette.scheme);
    root.style.setProperty("--bg", palette.bg);
    root.style.setProperty("--card", palette.card);
    root.style.setProperty("--raised", palette.raised);
    root.style.setProperty("--text", palette.text);
    root.style.setProperty("--secondary", palette.secondary);
    root.style.setProperty("--muted", palette.muted);
    root.style.setProperty("--line", `color-mix(in srgb, ${palette.accent} 55%, transparent)`);
    root.style.setProperty("--accent", palette.accent);
    root.style.setProperty("--accent-text", palette.accentText);
    root.style.setProperty("--tile", `color-mix(in srgb, ${palette.accent} 16%, transparent)`);
    root.style.setProperty("--focus", palette.accent);
    root.style.setProperty("--stage", palette.scheme === "dark" ? "#0a0a0a" : "#111111");
    return;
  }
  if (state.theme === "Светлая") {
    followScheme("light");
    return;
  }
  if (state.theme === "Тёмная") {
    followScheme("dark");
    return;
  }
  followScheme(window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
}

function syncThemeColor() {
  const themeColor = document.querySelector('meta[name="theme-color"]');
  if (themeColor) themeColor.setAttribute("content", getComputedStyle(root).getPropertyValue("--bg").trim());
}

function render() {
  viewport.scrollTop = 0;
  viewport.innerHTML = renderers[state.screen]();
  const tabbar = document.getElementById("tabbar");
  const sectionScreens = ["finance", "habits", "sport", "settings"];
  if (sectionScreens.includes(state.screen)) {
    tabbar.hidden = false;
    tabbar.innerHTML = nav(state.screen);
  } else {
    tabbar.hidden = true;
    tabbar.innerHTML = "";
  }
  applyTheme();
  syncThemeColor();
  if (state.logout && state.screen === "settings") {
    logoutLayer.hidden = false;
    logoutLayer.innerHTML = `<div class="sheet block" data-block="settings-logout-confirm" data-title="Подтверждение выхода" role="dialog" aria-modal="true" aria-labelledby="logout-title">
      <p id="logout-title">Выйти из аккаунта?</p>
      <div class="stack" style="margin-top:12px">
        <button type="button" class="primary" data-go="auth">Выйти</button>
        <button type="button" class="ghost" data-logout-cancel>Отмена</button>
      </div>
    </div>`;
  } else {
    logoutLayer.hidden = true;
    logoutLayer.innerHTML = "";
  }
  if (state.selected) {
    const selected = document.querySelector(`[data-block="${state.selected}"]`);
    if (selected) selected.classList.add("is-selected");
  }
}

function commentKey(blockId) {
  return `${state.screen}:${blockId}`;
}

function showSaved(blockId) {
  const text = state.comments[commentKey(blockId)];
  if (!text) {
    savedComment.hidden = true;
    savedComment.textContent = "";
    return;
  }
  savedComment.hidden = false;
  savedComment.textContent = text;
}

function selectBlock(node, openTo) {
  state.selected = node.dataset.block;
  state.openTo = openTo || node.dataset.open || "";
  document.querySelectorAll(".block").forEach((item) => item.classList.toggle("is-selected", item === node));
  sheet.hidden = false;
  blockName.textContent = node.dataset.title;
  commentInput.value = "";
  openBlock.hidden = !state.openTo;
  openBlock.textContent = state.openTo ? `Открыть: ${screens[state.openTo]}` : "Открыть";
  showSaved(state.selected);
  commentInput.focus();
}

function closeSheet() {
  state.selected = null;
  state.openTo = "";
  sheet.hidden = true;
  document.querySelectorAll(".block").forEach((item) => item.classList.remove("is-selected"));
}

function go(screen) {
  if (!screens[screen]) return;
  state.screen = screen;
  state.logout = false;
  closeSheet();
  render();
}

document.getElementById("save-comment").addEventListener("click", () => {
  const text = commentInput.value.trim();
  if (!state.selected || !text) return;
  state.comments[commentKey(state.selected)] = text;
  saveComments();
  commentInput.value = "";
  showSaved(state.selected);
});

openBlock.addEventListener("click", () => {
  if (state.openTo) go(state.openTo);
});

document.getElementById("close-sheet").addEventListener("click", closeSheet);

sheet.addEventListener("click", (event) => {
  if (event.target === sheet) closeSheet();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !sheet.hidden) closeSheet();
});

document.getElementById("phone").addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof Element)) return;
  if (target.closest("#sheet")) return;

  const node = target.closest(".block");
  if (!node) return;

  event.preventDefault();
  const goTarget = target.closest("[data-go]");
  const period = target.closest("[data-period]");
  const theme = target.closest("[data-theme-choice]");
  const check = target.closest("[data-check]");

  if (period) state.period = period.dataset.period;
  if (theme) state.theme = theme.dataset.themeChoice;
  if (check) {
    const key = check.dataset.check;
    state.checks[key] = !state.checks[key];
  }
  if (target.closest("[data-logout]") || target.closest("[data-logout-cancel]")) {
    state.logout = Boolean(target.closest("[data-logout]"));
    render();
    const logoutBlock = document.querySelector('[data-block="settings-logout"]');
    if (state.logout) closeSheet();
    else if (logoutBlock) selectBlock(logoutBlock, "");
    return;
  }
  if (node.dataset.block === "settings-logout-confirm") {
    if (goTarget && goTarget.dataset.go === "auth") go("auth");
    return;
  }

  const openTo = goTarget ? goTarget.dataset.go : node.dataset.open || "";
  if (period || theme || check) {
    const selectedId = node.dataset.block;
    const title = node.dataset.title;
    render();
    const refreshed = document.querySelector(`[data-block="${selectedId}"]`);
    if (refreshed) {
      refreshed.dataset.title = title;
      selectBlock(refreshed, openTo);
    }
    return;
  }

  selectBlock(node, openTo);
});

window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
  if (state.theme === "Как в системе" || state.theme === "Тихий Хром") {
    applyTheme();
    syncThemeColor();
  }
});

applyTheme();
render();
