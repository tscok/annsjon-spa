import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ThemeProvider } from './ui/theme/theme-provider'
import { Router } from './router'

// The description in index.html is for clients that don't run JavaScript.
// React adds each page's own description next to it instead of replacing it.
document.querySelector('meta[name="description"]')?.remove()

const domNode = document.getElementById('root')
const root = createRoot(domNode as HTMLElement)

root.render(
  <StrictMode>
    <ThemeProvider>
      <Router />
    </ThemeProvider>
  </StrictMode>,
)
