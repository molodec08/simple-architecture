export type Theme = 'light' | 'dark'

/** Тот же ключ читает инлайн-скрипт в index.html, чтобы тема применилась до первого рендера. */
const STORAGE_KEY = 'theme'

const readTheme = (): Theme => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    // localStorage недоступен (приватный режим и т. п.) — берём системную тему
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

let currentTheme = readTheme()
const listeners = new Set<() => void>()

export const subscribeTheme = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export const setTheme = (theme: Theme) => {
  currentTheme = theme
  try {
    localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    // Не сохранилось — тема всё равно действует до перезагрузки
  }
  for (const listener of listeners) listener()
}

/** Текущая тема вне React (для тасок). */
export const getTheme = () => currentTheme
