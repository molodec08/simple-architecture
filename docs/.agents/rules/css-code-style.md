---
description: "Стили View, Tailwind CSS и глобальные SCSS-стили"
globs: "src/**/*.{tsx,css,scss}"
alwaysApply: false
---

# Стили интерфейса

## Стили компонентов

- Для новых компонентов и стилей используем классы Tailwind CSS 4 в `className` во View.
- Presenter передаёт данные и флаги состояния. View выбирает классы и визуальные варианты по этим значениям.
- Для объединения базовых, условных и переданных классов используем `cn` из `@/lib/utils.ts`. Классы из `className` передаём последними, чтобы вызывающий компонент мог задать размеры и положение.
- Для повторно используемых вариантов UI-компонента применяем `cva` из `class-variance-authority`, как в `src/components/UI-common/Button/button.tsx`. Варианты внешнего вида задаём через props компонента, например `variant` и `size`.
- Условные классы записываем целиком, чтобы Tailwind мог обнаружить их при сборке. Для состояний используем подходящие варианты, например `hover:`, `focus-visible:`, `disabled:` и `data-[state=open]:`. У интерактивных элементов сохраняем видимый фокус с клавиатуры.
- Для переходов указываем нужные свойства, например `transition-colors` для изменения цвета.

```tsx
import { cn } from '@/lib/utils.ts';

interface PlanStatusProps {
  label: string;
  isSelected: boolean;
  className?: string;
}

export function PlanStatus({ label, isSelected, className }: PlanStatusProps) {
  return (
    <span
      className={cn(
        'rounded-sm px-2 py-1 text-sm',
        isSelected ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground',
        className,
      )}
    >
      {label}
    </span>
  );
}
```

Новые CSS Modules не создаём. Импорты `*.module.scss` в существующих компонентах относятся к стилям этих компонентов.

## Тема и глобальные стили

- Используем готовые токены темы, например `bg-primary`, `text-muted-foreground` и `border-input`. Если подходящий токен уже есть, используем его вместо повторения цвета или размера.
- `src/index.css` подключает Tailwind CSS и содержит настройки темы. Директива `@theme inline` связывает переменные проекта с классами Tailwind. Базовые правила Tailwind размещаем в `@layer base`, а общие CSS-правила для компонентов — в `@layer components`.
- `src/styles/index.scss` подключает общие SCSS-стили. Сброс браузерных стилей находится в `src/styles/reset.scss`, шрифты — в `src/styles/fonts/_fonts.scss`, общие переменные — в `src/styles/variables/_variables.scss`.
- Глобальные селекторы используем для общих правил интерфейса. Стили отдельного компонента задаём во View, а родитель управляет его размещением через свою раскладку или `className`.
