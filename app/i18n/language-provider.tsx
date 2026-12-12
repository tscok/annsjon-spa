import {
  PropsWithChildren,
  useCallback,
  useEffect,
  useSyncExternalStore,
} from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router'
import { Language, Locale } from 'app/types'
import { setAlternateLinks } from './alternate-links'
import { LanguageContext } from './language-context'
import { getLocale, localizePath, stripLocale } from './locale-path'

const languages: Record<Locale, Language> = {
  en: { dateLocale: 'en-GB', locale: 'en', name: 'English' },
  sv: { dateLocale: 'sv-SE', locale: 'sv', name: 'Svenska' },
}

const listeners = new Set<() => void>()

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

const getLocalStorageLocale = () =>
  window.localStorage.getItem('locale') as Locale | null

// Pre-rendered pages can't know what the visitor has stored, and hydration
// has to render the same, so the stored locale is unknown until then.
const getUnknownLocale = () => undefined

function setLocalStorageLocale(newLocale: Locale) {
  window.localStorage.setItem('locale', newLocale)
  listeners.forEach((listener) => listener())
}

export const LanguageProvider = ({ children }: PropsWithChildren) => {
  const location = useLocation()
  const navigate = useNavigate()
  const storedLocale = useSyncExternalStore(
    subscribe,
    getLocalStorageLocale,
    getUnknownLocale,
  )
  const cookiesEnabled = storedLocale === undefined ? undefined : !!storedLocale

  const locale = getLocale(location.pathname)
  const pathname = stripLocale(location.pathname)
  const language = languages[locale]
  const nextLanguage = locale === 'sv' ? languages.en : languages.sv

  const enableCookies = useCallback(() => {
    setLocalStorageLocale(locale)
  }, [locale])

  const changeLanguage = useCallback(() => {
    if (cookiesEnabled) {
      setLocalStorageLocale(nextLanguage.locale)
    }
    const { search, hash } = location
    navigate(localizePath(pathname, nextLanguage.locale) + search + hash)
  }, [cookiesEnabled, location, navigate, nextLanguage, pathname])

  const localize = useCallback(
    (path: string) => localizePath(path, locale),
    [locale],
  )

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  useEffect(() => {
    setAlternateLinks(pathname)
  }, [pathname])

  // location.key is 'default' only on the initial load, so this redirects once.
  const redirectToPreferred =
    location.key === 'default' &&
    location.pathname === '/' &&
    storedLocale === 'en'

  if (redirectToPreferred) {
    return <Navigate replace to={localizePath('/', 'en')} />
  }

  const value = {
    changeLanguage,
    cookiesEnabled,
    enableCookies,
    language,
    localizePath: localize,
    nextLanguage,
    pathname,
  }

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}
