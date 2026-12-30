# Архитектура

Kronos — кроссплатформенное приложение для учёта финансов, тренировок и привычек: iOS, Android, macOS. Приоритет — iOS.

## 1. Общая схема (флоу)

[Пользователь] → React Native → локальная работа без интернета и в фоне → при наличии интернета подгрузка данных → Supabase API / Edge Functions → Supabase (PostgreSQL)

Авторизация только при наличии интернета. Без интернета приложение продолжает работать.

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
├── docs/                   документы проекта
├── AGENTS.md               инструкции для агентов
└── README.md               описание репозитория
```
