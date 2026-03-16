# L_Shop

Монорепозиторий для лабораторной: **SPA (React + TypeScript)** + **API (Express + TypeScript)**.

## Структура

- `frontend/` — React SPA, рендер только на клиенте
- `backend/` — Express API, файловое хранилище JSON

## Быстрый старт

Установка зависимостей из корня:

```bash
npm install
```

Запуск фронта:

```bash
npm run dev:frontend
```

Запуск бэка:

```bash
npm run dev:backend
```

## Командная работа

- Работа только через feature-ветки + PR в `main`
- Ветка `review` создаётся пустой, в конце делается PR `main` → `review` и **не закрывается**