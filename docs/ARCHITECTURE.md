# Архитектура

[продукт] — кроссплатформенное приложение: iOS, Android, macOS. Приоритет — iOS.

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
├── [папка]/       [назначение]
├── [папка]/       [назначение]
├── [папка]/       [назначение]
└── docs/          документы проекта
```
