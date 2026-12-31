# Архитектура

Kronos — кроссплатформенное приложение для учёта финансов, тренировок и привычек: iOS, Android, macOS. Приоритет — iOS.

## 1. Общая схема (флоу)

[Пользователь] → React Native → локальная работа без интернета и в фоне → при наличии интернета подгрузка данных → Supabase API / Edge Functions → Supabase (PostgreSQL)

Авторизация только при наличии интернета. Без интернета приложение продолжает работать. Работа без сети в интерфейсе не отображается. На экране входа нет строки «Вход доступен при наличии интернета». Шапка входа стоит сверху, весь блок кнопок — по центру экрана. Синхронизация выполняется в фоне. HTML-референс показывает свою демку на каждом экране. Поля правки блока нет. В референсе кнопка «Войти по почте или номеру телефона» сразу открывает главный экран. Авторизацию в референсе добьют позже.

## 2. Стек технологий

| | |
|---|---|
| Фронтенд | React Native — JavaScript / TypeScript + React |
| Стили | Tailwind CSS |
| Бэкенд | Supabase API и Edge Functions |
| База данных | Supabase (PostgreSQL) |
| Деплой | [стек] |

## 3. Структура папок

```
kronos/
├── .cursor/skills/unslop/  скилл вёрстки unslop
├── .cursor/open-ui/        указатель справочника Open UI
├── design/                 HTML-референс дизайна для правок. Блоки, шрифт и размеры записаны в DESIGN
├── docs/                   документы проекта
├── AGENTS.md               инструкции для агентов
└── README.md               описание репозитория
```

Скилл Frontend Design берётся из `https://github.com/AkyRayy/Frontend-Design-SKILLS-for-AI`. Скиллы движения и телефона берутся из `https://github.com/emilkowalski/skills`, `https://github.com/rshankras/claude-code-apple-skills`, `https://github.com/wondelai/skills/tree/main/hooked-ux` и `https://github.com/VoltAgent/awesome-design-md`. В репозиторий они не копируются. Для вёрстки действуют только правила из DESIGN.
