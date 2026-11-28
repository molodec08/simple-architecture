---
description: "Соглашения для Presenter (usePresenter)"
globs: "src/**/logic/usePresenter.ts"
alwaysApply: false
---

# Presenter

Presenter подготавливает данные для View и связывает события интерфейса с действиями приложения. Он может форматировать данные, вычислять признаки для отображения, управлять локальным состоянием интерфейса и навигацией. Сценарии приложения выносим в [задачи](./interactor-code-style.md).

## Файл и контракт

- Хук размещаем рядом с View в `logic/usePresenter.ts` и экспортируем по имени через `export function usePresenter`. View импортирует его напрямую из `./logic/usePresenter`.
- Передаём аргументы, необходимые Presenter. Для входных пропсов используем тип с именем компонента и суффиксом `Props`, например `SettingDetailsProps`.
- Возвращаем данные, флаги и обработчики, нужные View. Если View уже получает значение из props, оно может использовать его напрямую. Объект удобен для нескольких значений, простой Presenter может вернуть один обработчик, как в [ReturnButton](../../../src/components/UI/ReturnButton/logic/usePresenter.ts).
- Имена обработчиков отражают действие, например `openDetails` или `changeStatus`. Для пропсов-обработчиков используем префикс `on`, например `onEdit`.
- Разметку, CSS-классы и `aria-*`-атрибуты задаём во View. Presenter передаёт смысловые значения, например `canEdit` или `isSelected`. В публичном `index.ts` компонента экспортируем View и необходимые потребителям типы.

## Состояние и запросы

- Состояние Redux читаем через `useTypedSelector` и селекторы нужного модуля. Сценарии обновления сторов вызываем через задачи. Для состояния, которое живёт только в интерфейсе, используем локальные React-хуки.
- Для получения и изменения серверных данных используем хуки из `src/hooks/queries`. Из хука запроса берём `isLoading` для первой загрузки и `isFetching` для активного запроса, включая обновление. Из хука мутации берём `isPending` на время отправки. Эти флаги передаём во View из TanStack Query без дублирования в Redux или локальном состоянии.
- `useMemo` и `useCallback` используем, когда нужно избежать повторного вычисления или сохранить ссылку для потребителя. Подготовку данных, которую сложнее читать внутри хука, выносим в отдельную функцию.

Например, Presenter списка планов может передать во View данные и состояние запроса из `useSortPlansData`.

```ts
import { useSortPlansData } from '@/hooks/queries/plan';

export function usePresenter() {
  const { data, isLoading, isFetching, refetch } = useSortPlansData();

  return {
    plans: data?.plans,
    isLoading,
    isFetching,
    refreshPlans: refetch,
  };
}
```
