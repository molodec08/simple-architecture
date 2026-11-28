import type { Theme } from '@/shared/lib/theme'

export const applyTheme = (theme: Theme) => {
  const style = document.createElement('style')
  style.textContent = '*, *::before, *::after { transition: none !important; }'
  document.head.append(style)

  const root = document.documentElement
  root.classList.toggle('dark', theme === 'dark')
  root.style.colorScheme = theme

  // Применяем новые стили, пока плавные переходы отключены.
  void window.getComputedStyle(document.body).opacity
  style.remove()
}
