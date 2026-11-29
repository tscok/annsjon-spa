import { Language } from 'app/types'
import { createContext } from 'react'

export type LanguageContextProps = {
  changeLanguage: () => void
  cookiesEnabled: boolean
  enableCookies: () => void
  language: Language
  localizePath: (path: string) => string
  nextLanguage: Language
  pathname: string
}

export const LanguageContext = createContext<LanguageContextProps | null>(null)
