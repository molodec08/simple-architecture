---
description: "Соглашения для View-компонентов"
globs: "src/**/*.tsx"
alwaysApply: false
---

# View-компоненты

## Ответственность View

View получает данные и обработчики из props или `usePresenter`. Компонент определяет разметку, стили и `aria-*`-атрибуты, отображает списки и состояния загрузки, вызывает переданные обработчики. Для доступа к DOM используется `useRef`.

Работа с Redux и серверными данными проходит через Presenter. Подготовку данных и логику обработки событий выносим из View в Presenter и задачи.

## Именование и публичный API

| Элемент | Соглашение | Пример |
| ------- | ---------- | ------ |
| Папка компонента | PascalCase | `PlanStatus/` |
| Файл View | Имя компонента с расширением `.tsx` | `PlanStatus.tsx` |
| Интерфейс или тип пропсов | Имя компонента с суффиксом `Props` | `PlanStatusProps` |
| Хук Presenter | `logic/usePresenter.ts` | `PlanStatus/logic/usePresenter.ts` |
| Публичный API | `index.ts` с явным реэкспортом View | `export { PlanStatus } from './PlanStatus';` |

Пропсы считаем неизменяемыми. Имена пропсов-обработчиков начинаем с `on`, например `onChange`, `onClick` и `onSave`. Пропсы объявляем рядом с компонентом или в его `types.ts`. Реэкспортируем тип через `index.ts`, если он нужен потребителям компонента.

```tsx
// PlanStatus/PlanStatus.tsx
interface PlanStatusProps {
  label: string;
  isLoading: boolean;
}

export function PlanStatus({ label, isLoading }: PlanStatusProps) {
  return <span className="text-sm text-muted-foreground">{isLoading ? 'Загрузка…' : label}</span>;
}
```

Снаружи импортируем View через путь к папке компонента. Структуру папок и порядок создания компонента см. в [AGENTS.md](../../AGENTS.md).

## Стили и форматирование

Задаём стили классами Tailwind CSS в `className`. Базовые, условные и переданные классы объединяем через `cn` из `@/lib/utils.ts`. Примеры см. в [css-code-style.md](./css-code-style.md).

При форматировании TSX соблюдаем настройки ESLint и Prettier в `client`.
