import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { defaultLanguage, i18n } from '@/shared/i18n'
import { getTheme, subscribeTheme } from '@/shared/lib/theme'
import './styles/index.css'
import { App } from './app'
import { applyTheme } from './apply-theme'

const syncHtmlLang = (language: string) => {
  document.documentElement.lang = language
}

syncHtmlLang(i18n.resolvedLanguage ?? defaultLanguage)
i18n.on('languageChanged', syncHtmlLang)
subscribeTheme(() => applyTheme(getTheme()))

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
