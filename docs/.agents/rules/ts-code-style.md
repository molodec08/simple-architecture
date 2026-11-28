---
description: "Соглашения для TypeScript и TSX"
globs: "src/**/*.{ts,tsx}"
alwaysApply: false
---

# TypeScript и TSX

## Типы и импорты

- Для импортов, используемых только как типы, применяем `import type`. Если из одного модуля нужны значения и типы, ставим `type` у соответствующих имён, например `import { createSlice, type PayloadAction } from '@reduxjs/toolkit'`.
- Если обращаемся к члену `enum` в выполняемом коде, импортируем перечисление как значение. При использовании перечисления только в аннотации типа подходит `import type`.
- Для импорта внутри `src` используем алиас `@/`. Внутри папки компонента используем относительные импорты. Из других компонентов импортируем View через папку компонента с публичным `index.ts`.
- Именуем типы и интерфейсы пропсов по шаблону `<ИмяКомпонента>Props`, например `PlanStatusProps`. Публичные типы компонента реэкспортируем явно через `export type { … } from '…'`, когда они нужны потребителям.
- Соблюдаем строгую проверку TypeScript. Сужаем типы проверками, прежде чем использовать значения с `null` или `undefined`. Если тип входных данных неизвестен, используем `unknown` и проверяем его перед обращением к полям.

```ts
import { AppRoutes } from '@/components/App/providers/AppRouter/const/routerConst';
import type { StateSchema } from '@/store/config/StateSchema';

export const defaultRoute = AppRoutes.PLANS;
export const selectAppConfig = (state: StateSchema) => state.appConfig;
```

## Форматирование и проверки

- Соблюдаем настройки [ESLint](../../../eslint.config.js) и [Prettier](../../../.prettierrc.json). В TypeScript используем отступ в два пробела, одинарные кавычки и точки с запятой. В строковых атрибутах JSX используем двойные кавычки.
- Сохраняем существующие комментарии `TODO:`, включая добавленные ранее при помощи ИИ. Если задача закрывает такой пункт, комментарий можно убрать.
- Команды выполняем из `client`. `npm run lint:ts` проверяет TS и TSX, `npm run lint:ts:fix` применяет исправления ESLint, `npm run prettier:fix` форматирует файлы, `npm run build` запускает проверку TypeScript и сборку.
