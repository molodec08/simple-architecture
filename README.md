# TV Shows · Simple Architecture

Учебный проект для отработки **простой модульной архитектуры фронтенда**.
В приложении есть каталог сериалов с пагинацией, поиск, карточка сериала с актёрским
составом и избранное. Данные из [TVmaze API](https://www.tvmaze.com/api) получает
отдельный backend на NestJS.

**Стек:** React 19 (React Compiler) · TypeScript · Vite · TanStack Router ·
TanStack Query · Tailwind CSS 4 · shadcn/ui · i18next (ru / en) · oxlint

## Быстрый старт

В соседнем репозитории `../simple-architecture-backend` запустите `npm run start:dev`.
Vite проксирует запросы `/api` на `http://localhost:3000`.

```bash
npm install
npm run dev        # http://localhost:5173
```

| Скрипт            | Что делает                                    |
| ----------------- | --------------------------------------------- |
| `npm run dev`     | dev-сервер (заодно генерирует дерево маршрутов) |
| `npm run build`   | проверка типов + production-сборка            |
| `npm run preview` | локальный просмотр production-сборки           |
| `npm run lint`    | линтер, в том числе проверка границ слоёв      |

Переменные окружения необязательны, см. [`.env.example`](.env.example).

## Структура в двух словах

```
src/
├── app/          маршруты, дерево экранов и провайдеры
├── components/   компоненты, используемые в нескольких ветках экранов
├── model/        общие доменные типы и мапперы
└── shared/       API-клиент, UI-kit, i18n, утилиты и конфигурация
```

Код экрана находится в `src/app/routes/` рядом с его маршрутом. Компонент
показывает данные во View, готовит пропсы в Presenter и вызывает операции через таски.
Public API компонентов и моделей находится в их `index.ts`.

## Документация

- Правила работы с репозиторием для Codex — [AGENTS.md](AGENTS.md).
- Слои, структура и граница frontend/backend — [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).
- Роутинг, загрузка данных, UI-kit, локализация и контракт API — [docs/TECH_STACK.md](docs/TECH_STACK.md).

## Идеи для практики

- Список эпизодов на странице сериала (`GET /shows/:id/episodes`).
- Страница актёра (`GET /people/:id`) с переходом из блока «В ролях».
- Бесконечная прокрутка каталога через `useInfiniteQuery`.
