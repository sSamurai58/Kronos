# Архитектура

Kronos — кроссплатформенное приложение для учёта финансов, тренировок и привычек: iOS, Android, macOS. Приоритет — iOS.

## 1. Общая схема (флоу)

[Пользователь] → React Native → Supabase API / Edge Functions → Supabase (PostgreSQL)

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
├── docs/                   документы проекта
├── AGENTS.md               инструкции для агентов
└── README.md               описание репозитория
```
