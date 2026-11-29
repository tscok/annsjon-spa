import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { I18nProvider, LanguageProvider } from './i18n'
import { ThemeProvider } from './ui/theme/theme-provider'
import { Router } from './router'

const domNode = document.getElementById('root')
const root = createRoot(domNode as HTMLElement)

root.render(
  <StrictMode>
    <LanguageProvider>
      <I18nProvider>
        <ThemeProvider>
          <Router />
        </ThemeProvider>
      </I18nProvider>
    </LanguageProvider>
  </StrictMode>
)
