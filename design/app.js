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

const state = {
  screen: "auth",
  review: true,
  period: "День",
  theme: "Как в системе",
  logout: false,
  selected: null,
  comments: loadComments(),
};

const viewport = document.getElementById("viewport");
const reviewForm = document.getElementById("review-form");
const reviewHint = document.getElementById("review-hint");
const blockName = document.getElementById("block-name");
const commentInput = document.getElementById("comment");
const openBlock = document.getElementById("open-block");
const commentList = document.getElementById("comment-list");

function loadComments() {
  try {
    const raw = localStorage.getItem("kronos-design-comments");
    return raw ? JSON.parse(raw) : [];
  } catch (error) {
    console.error(error);
    return [];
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

function nav(active) {
  const items = [
    ["home", "Главная"],
    ["finance", "Финансы"],
    ["sport", "Спорт"],
    ["habits", "Привычки"],
    ["settings", "Настройки"],
  ];
  return `<nav class="nav block" data-block="nav" data-title="Нижнее меню">${items
    .map(([id, label]) => `<button type="button" class="nav-item${id === active ? " is-active" : ""}" data-go="${id}">${label}</button>`)
    .join("")}</nav>`;
}

function periodBar() {
  return `<div class="period">${periods
    .map((period) => `<button type="button" data-period="${period}" class="${period === state.period ? "is-active" : ""}">${period}</button>`)
    .join("")}</div>`;
}

function renderAuth() {
  return `<div class="screen">
    ${block("auth-brand", "Название", `<div class="brand"><p class="caption">Учёт дня</p><h2>Kronos</h2><p class="meta">Финансы, тренировки и привычки</p></div>`)}
    ${block("auth-main", "Основные способы входа", `<div class="stack">
      <button type="button" class="auth-btn" data-go="home">Войти через Apple</button>
      <button type="button" class="auth-btn" data-go="home">Войти через Google</button>
      <button type="button" class="auth-btn" data-go="home">Войти через VK</button>
      <button type="button" class="auth-btn" data-go="home">Войти через Telegram</button>
    </div>`)}
    ${block("auth-reserve", "Резервный вход", `<div class="stack">
      <button type="button" class="auth-btn">Email</button>
      <button type="button" class="auth-btn">Номер телефона</button>
    </div>`)}
    ${block("auth-note", "Условие входа", `<p class="meta">Вход доступен при наличии интернета</p>`)}
  </div>`;
}

function renderHome() {
  return `<div class="screen">
    ${block("home-profile", "Профиль", `<div class="profile">
      <div class="avatar">А</div>
      <div class="grow">
        <strong>Алексей</strong>
        <p class="meta">Уровень 1 · 0 exp</p>
        <div class="level-rule" aria-hidden="true"><span></span></div>
      </div>
    </div>`)}
    ${block("home-finance", "Плашка Финансы", `<button type="button" class="plate" data-go="finance"><strong>Финансы</strong><span>Расходы и доходы</span></button>`, "finance")}
    ${block("home-sport", "Плашка Спорт", `<button type="button" class="plate" data-go="sport"><strong>Спорт</strong><span>Тренировки и уровень</span></button>`, "sport")}
    ${block("home-habits", "Плашка Привычки", `<button type="button" class="plate" data-go="habits"><strong>Привычки</strong><span>Чек-лист дня</span></button>`, "habits")}
    ${block("home-settings", "Настройки", `<button type="button" class="settings-link" data-go="settings">Настройки</button>`, "settings")}
  </div>`;
}

function renderFinance() {
  return `<div class="screen">
    ${block("finance-title", "Заголовок финансов", `<h2 class="section-title">Финансы</h2>`)}
    ${block("finance-period", "Период статистики", periodBar())}
    ${block("finance-stats", "Статистика финансов", `<div class="card"><p class="meta">Итог за период</p><p class="stat">—</p><p class="meta">Расходы, доходы и категории</p></div>`)}
    ${block("finance-list", "Список операций", `<div class="card list">
      <div class="row"><span class="dot"></span><span class="grow">Операций пока нет</span></div>
    </div>`)}
  </div>`;
}

function renderHabits() {
  return `<div class="screen">
    ${block("habits-title", "Заголовок привычек", `<h2 class="section-title">Привычки</h2>`)}
    ${block("habits-want", "Хочу", `<div class="card">
      <p class="meta">Хочу</p>
      <button type="button" class="check" data-check><span class="box"></span><span>Привычка не добавлена</span></button>
    </div>`)}
    ${block("habits-avoid", "Не хочу", `<div class="card">
      <p class="meta">Не хочу</p>
      <button type="button" class="check" data-check><span class="box"></span><span>Привычка не добавлена</span></button>
    </div>`)}
    ${block("habits-period", "Период статистики", periodBar())}
    ${block("habits-stats", "Статистика привычек", `<div class="card"><p class="meta">Выполнение за период</p><p class="stat">—</p></div>`)}
  </div>`;
}

function renderSport() {
  return `<div class="screen">
    ${block("sport-title", "Заголовок спорта", `<h2 class="section-title">Спорт</h2>`)}
    ${block("sport-level", "Уровень и exp", `<div class="card"><p class="meta">Уровень 1</p><p class="stat">0 exp</p><div class="level-rule" aria-hidden="true"><span></span></div></div>`)}
    ${block("sport-workout", "Ежедневная тренировка", `<div class="card"><p class="meta">Сегодня</p><p>Тренировка не отмечена</p></div>`)}
    ${block("sport-manual", "Отметка вне приложения", `<div class="card"><p class="meta">Вне приложения</p><p>Упражнение, подходы, повторения</p></div>`)}
    ${block("sport-period", "Период статистики", periodBar())}
    ${block("sport-stats", "Статистика спорта", `<div class="card"><p class="meta">За период</p><p class="stat">—</p></div>`)}
    ${block("sport-community", "Сообщества и рейтинг", `<div class="card"><p class="meta">Сообщества</p><p>Создание с уровня 5</p><p class="meta">Рейтинг сообщества и общий рейтинг</p></div>`)}
  </div>`;
}

function renderSettings() {
  const logout = state.logout
    ? `<div class="sheet block" data-block="settings-logout-confirm" data-title="Подтверждение выхода">
        <p>Выйти из аккаунта?</p>
        <div class="stack" style="margin-top:12px">
          <button type="button" class="danger" data-go="auth">Выйти</button>
          <button type="button" class="ghost" data-logout-cancel>Отмена</button>
        </div>
      </div>`
    : "";
  return `<div class="screen">
    ${block("settings-title", "Заголовок настроек", `<h2 class="section-title">Настройки</h2>`)}
    ${block("settings-theme", "Выбор темы", `<div class="theme-list">${themes
      .map((theme) => `<button type="button" class="theme${theme === state.theme ? " is-active" : ""}" data-theme-choice="${theme}"><span>${theme}</span><span class="meta">${theme === state.theme ? "Выбрана" : ""}</span></button>`)
      .join("")}</div>`)}
    ${block("settings-logout", "Выход", `<button type="button" class="danger" data-logout>Выйти</button>`)}
    ${logout}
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
  document.querySelectorAll(".screen-link").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.screen === state.screen);
  });
  document.body.classList.toggle("review", state.review);
  renderComments();
  if (state.selected) {
    const selected = viewport.querySelector(`[data-block="${state.selected}"]`);
    if (selected) selected.classList.add("is-selected");
  }
  if (state.logout) {
    const cancel = viewport.querySelector("[data-logout-cancel]");
    if (cancel) cancel.scrollIntoView({ block: "center" });
  }
}

function renderComments() {
  if (!state.comments.length) {
    commentList.innerHTML = `<li>Правок пока нет</li>`;
    return;
  }
  commentList.innerHTML = state.comments
    .map((item) => `<li><strong>${escapeHtml(item.title)}</strong>${escapeHtml(item.text)}</li>`)
    .join("");
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function selectBlock(node) {
  state.selected = node.dataset.block;
  viewport.querySelectorAll(".block").forEach((item) => item.classList.toggle("is-selected", item === node));
  reviewForm.hidden = false;
  reviewHint.hidden = true;
  blockName.textContent = node.dataset.title;
  commentInput.value = "";
  commentInput.focus();
  const open = node.dataset.open;
  openBlock.hidden = !open;
  openBlock.dataset.go = open || "";
}

function go(screen) {
  if (!screens[screen]) return;
  state.screen = screen;
  state.logout = false;
  state.selected = null;
  reviewForm.hidden = true;
  reviewHint.hidden = false;
  render();
}

document.querySelectorAll(".screen-link").forEach((button) => {
  button.addEventListener("click", () => go(button.dataset.screen));
});

document.getElementById("review-toggle").addEventListener("click", (event) => {
  state.review = !state.review;
  event.currentTarget.setAttribute("aria-pressed", String(state.review));
  event.currentTarget.textContent = state.review ? "Правки" : "Просмотр";
  render();
});

document.getElementById("theme-toggle").addEventListener("click", (event) => {
  const dark = document.documentElement.dataset.theme !== "dark";
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  event.currentTarget.textContent = dark ? "Светлая" : "Тёмная";
});

document.getElementById("save-comment").addEventListener("click", () => {
  const text = commentInput.value.trim();
  if (!state.selected || !text) return;
  state.comments.unshift({
    screen: screens[state.screen],
    title: blockName.textContent,
    text,
  });
  saveComments();
  commentInput.value = "";
  renderComments();
});

openBlock.addEventListener("click", () => {
  if (openBlock.dataset.go) go(openBlock.dataset.go);
});

document.getElementById("phone").addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof Element)) return;

  if (state.review) {
    const node = target.closest(".block");
    if (node) {
      event.preventDefault();
      selectBlock(node);
    }
    return;
  }

  const goTarget = target.closest("[data-go]");
  if (goTarget) {
    go(goTarget.dataset.go);
    return;
  }
  const period = target.closest("[data-period]");
  if (period) {
    state.period = period.dataset.period;
    render();
    return;
  }
  const theme = target.closest("[data-theme-choice]");
  if (theme) {
    state.theme = theme.dataset.themeChoice;
    render();
    return;
  }
  const check = target.closest("[data-check]");
  if (check) {
    check.classList.toggle("is-on");
    return;
  }
  if (target.closest("[data-logout]")) {
    state.logout = true;
    render();
    return;
  }
  if (target.closest("[data-logout-cancel]")) {
    state.logout = false;
    render();
  }
});

if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
  document.documentElement.dataset.theme = "dark";
  document.getElementById("theme-toggle").textContent = "Светлая";
}

render();
