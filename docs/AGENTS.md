# AGENTS.md

## Стек

- React 19 и TypeScript.
- Redux Toolkit для состояния приложения, TanStack Query 5 для серверных данных, Axios для HTTP-запросов.
- React Router для маршрутизации, Keycloak для аутентификации.
- Tailwind CSS 4, SCSS и Radix UI для интерфейса.
- React Hook Form и Zod для форм, TanStack Table для таблиц.
- Vite и npm для разработки и сборки, ESLint и Prettier для проверки и форматирования кода, Vitest и Testing Library для тестов.

Общие правила для TS и TSX описаны в [ts-code-style.md](.agents/rules/ts-code-style.md).

## Архитектура

### VIPER модули

| Понятие | Краткое описание |
| ------- | ---------------- |
| **View** | JSX-компонент без логики |
| **Interactor** | Логика приложения (tasks) |
| **Presenter** | Мост View и Entity или между View и Interactor (usePresenter) |
| **Entity** | Redux Toolkit store и кэш TanStack Query |
| **Router** | Маршрутизация через React Router |

```
        usePresenter            useStore   ┌────────┐
      ┌───────────────┐     ┌───────────── │ Entity │
      ▼               │     ▼              └────────┘         
   ┌──────┐  click  ┌───────────┐               ▲
   │ View │ ──────► │ Presenter │               │ set
   └──────┘         └───────────┘   ┌───────────┴──┐
                           └──────► │  Interactor  │
                            load    └──────────────┘ 
```

Presenter передаёт во View состояние из Redux Toolkit и серверные данные из TanStack Query.
Пользователь взаимодействует с View, вызывается обработчик в Presenter, запускаются задачи в Interactor, который обновляет данные в Entity.
И снова по кругу.

---

#### View = JSX

JSX-компонент без логики. Получает данные и колбэки из usePresenter или через props.

**Ответственность:** отображение данных и вызов переданных колбэков.

**Можно:**
- использовать hook usePresenter,
- получать данные из props,
- conditional rendering.

**Нельзя**:
- использовать hooks, кроме usePresenter и useRef,
- подключаться к store,
- сожержать какую-либо логику.

Примеры кода и подробное описание смотри в `.agents/rules/view-code-style.md`.

---

#### Interactor = task

Задача — обычная функция с глаголом в имени. Она напрямую работает со сторами через их публичный API и независима от React и других библиотек. Запросы к API выполняются через TanStack Query.

Задачу размещаем в `logic/tasks/` компонента, который её использует, или ближайшего общего родителя всех потребителей. Например, задача нескольких компонентов страницы настроек лежит в `PlanSettingsPage/logic/tasks/`. В `src/tasks/` размещаем задачи, переиспользуемые на уровне приложения.

Подробности см. в [interactor-code-style.md](.agents/rules/interactor-code-style.md).

---

#### Presenter = usePresenter hook

Presenter связывает View с данными и действиями приложения. Хук `logic/usePresenter.ts` читает Redux через селекторы, получает серверные данные и флаги через хуки TanStack Query, подготавливает значения для отображения и передаёт View обработчики.

Сценарии приложения выполняют задачи. Presenter вызывает их в ответ на события и управляет состоянием интерфейса и навигацией. Разметка и стили остаются во View.

Подробности см. в [presenter-code-style.md](.agents/rules/presenter-code-style.md).

---

#### Entity

Redux Toolkit хранит минимальный набор состояния приложения, например фильтры и пагинацию. Вычисляемые значения получаем через селекторы. Серверные данные и состояние запросов берём из TanStack Query.

Slice определяет структуру состояния и операции обновления. Presenter читает данные через селекторы, а задачи работают со стором через его публичный API.

Примеры и подробности см. в [store-code-style.md](.agents/rules/store-code-style.md).

---

#### Router

Маршруты приложения настраиваются в `src/components/App/providers/AppRouter/config/routerConfig.tsx`.

---

### Структура директорий

```
src/
├── components/                         # UI Kit = Переиспользуемые UI-компоненты
│   └── ComponentName/                  # Пример компонента без логики. Название компонента = ComponentName
│   │   ├── index.ts                    # Публичный API компонента
│   │   └── ComponentName.tsx          # View
│   │
│   └── ComponentName/                  # Пример компонента с логикой. Название компонента = ComponentName
│       ├── index.ts                    # Публичный API компонента
│       ├── ComponentName.tsx          # View
│       └── logic                       # Логика компонента
│       │   ├── tasks                   # Interactor
│       │   |   └── selectSetting.ts        # Пример Interactor-а
│       │   └── usePresenter.ts         # Presenter
│       └── types.ts                    # ComponentNameProps и другие типы компонента
│
│
├── pages/                              # Компоненты страниц
│   └── PageName/                       # Пример крупноблочного компонента приложения - страницы. Название компонента = PageName
│       │                               # Правила оформления аналогичны компоненту из UI Kit-а
│       ├── index.ts                    # Публичный API компонента
│       ├── PageName.tsx               # View
│       └── logic                       # Логика компонента
│       │   ├── tasks                   # Interactor
│       │   |   └── selectSetting.ts        # Пример Interactor-а
│       │   └── usePresenter.ts         # Presenter
│       └── types.ts                    # PageNameProps и другие типы страницы
│       ├── components/                 # Переиспользуемые компоненты, которые используются в нескольких дочерних компонентах. Например StarIcon
│       └── ChildComponent/             # Дочерний компонент PageName. Используется только в PageName
│                                       # Правила оформления аналогичны компоненту из UI Kit-а
│                                       # Может содержать сколько угодно уровней вложенных компонентов
│                                       # Может содержать папку components/
│
│
├── store/                              # Состояние приложения в Redux Toolkit
│   └── someStore.ts                    # Пример модуля состояния
│
│
├── tasks/                              # Задачи уровня приложения
│   └── initializeApp.ts               # Пример task. Название - это всегда глагол
│
│
├── hooks/                              # Общие хуки
│   └── queries/                        # Хуки для получения и изменения серверных данных
├── utils/                              # Общие утилиты (TODO: придумать нужное место)
└── types/                              # Общие типы
```

Стили View задаём классами Tailwind CSS. Подробности в [правилах стилей](.agents/rules/css-code-style.md).

## Хуки для работы с серверными данными

Используем хуки из `client/src/hooks/queries` в `usePresenter` и передаём во View данные, обработчики и состояние запроса. Например, `useSortPlansData` загружает список планов, а `usePlanUpdate` сохраняет изменения плана.

- `isLoading` берём из хука запроса для индикатора первой загрузки.
- `isFetching` берём из того же хука для индикации выполняющегося запроса, в том числе при фоновом обновлении.
- `isPending` берём из хука мутации для индикации отправки изменений.

Показываем индикаторы загрузки по состоянию TanStack Query. Флаги запроса и мутации в Redux и локальном состоянии не дублируем.

```tsx
import { usePlanUpdate, useSortPlansData } from '@/hooks/queries/plan';

function usePresenter() {
  const { data, isLoading, isFetching } = useSortPlansData();
  const { mutate: updatePlan, isPending: isUpdating } = usePlanUpdate();

  return { data, isLoading, isFetching, updatePlan, isUpdating };
}
```

## Команды

Выполняем из каталога `client`.

| Команда | Описание |
| ------- | -------- |
| `npm ci` | Установка зависимостей по `package-lock.json` |
| `npm run dev` | Запуск сервера Vite в режиме `planner-web` |
| `npm run build` | Проверка TypeScript и production-сборка Vite для `/planner-web` |
| `npm run preview` | Локальный просмотр production-сборки |
| `npm run lint:ts` | Проверка файлов TS и TSX в `src` через ESLint |
| `npm run lint:ts:fix` | Исправление файлов TS и TSX через ESLint |
| `npm run prettier:fix` | Форматирование файлов TS и TSX через Prettier |
| `npm test` | Запуск Vitest в режиме наблюдения при локальной разработке |
| `npm run test:ci` | Однократный запуск тестов Vitest |
| `npm run test:coverage` | Однократный запуск тестов Vitest с отчётом о покрытии |

## Алгоритм создания нового компонента

### 1. Определяем место расположения компонента

Все компоненты для UI-kit уходят в папку `src/components`.
Сюда односятся компоненты, которые не зависят от контекста их вызова.
Они ничего не знают про страницу, на которой их вызвали. Не подключаются к store страницы.
Хорошие примеры: Button, Input, Pagination.
Неправильный пример: ShowsFilter. Этот компонент относится к старице списка тв-шоу. Он может существовать только в контексте этой страницы.

Остальные компоненты создаются внутри `src/pages`. Компонент должен быть непосредвенный ребёнком того компонента, где он используется. Может быть сколько угодно уровней вложенности.

В любом компоненте может быть папка `components`. Туда складываются все переиспользуемые компоненты модуля. Если компонент переиспользуется несколько раз, но ты не уверен, нужен ли он тебе в UI Kit `src/components`, то стоит положить такой компонент в папку `components`, где он переиспользуется. При удалении всего модуля, не прийдётся чистить UI Kit от таких компонентов.
Хороший пример: StarIcon.

### 2. Определяем тип компонента

У нас есть 2 типа компонентов:
- `view`,
- `presenter` (по умолчанию, можно не указывать).

`view` - это простейший компонент без логики. Он отображает данные из Presenter или props.

`presenter` - это компонент с какой-либо логикой.

### 3. Создаём файлы компонента

Создаём папку компонента вручную. Для View добавляем JSX-компонент, а для компонента с Presenter добавляем `logic/usePresenter.ts`. Если нужны задачи компонента, размещаем их в `logic/tasks/`.

### 4. Экспортируем View через публичный API

В папке каждого компонента создаём `index.ts` и явно реэкспортируем из него View. Публичные типы добавляем туда по необходимости. Presenter, задачи и другие внутренние модули остаются внутри папки компонента.

```ts
// Button/index.ts
export { Button } from './button';

// Импорт из другого компонента
import { Button } from '@/components/UI-common/Button';
```

Снаружи импортируем компонент через путь к его папке. Внутри компонента используем прямые относительные импорты, чтобы избежать циклических зависимостей.
