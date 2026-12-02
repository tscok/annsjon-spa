import { PropsWithChildren, useCallback, useEffect, useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router'
import { Language, Locale } from 'app/types'
import { setAlternateLinks } from './alternate-links'
import { LanguageContext } from './language-context'
import { getLocale, localizePath, stripLocale } from './locale-path'

const languages: Record<Locale, Language> = {
  en: { dateLocale: 'en-GB', emoji: '🇬🇧', locale: 'en', name: 'English' },
  sv: { dateLocale: 'sv-SE', emoji: '🇸🇪', locale: 'sv', name: 'Svenska' },
}

function getLocalStorageLocale() {
  return window.localStorage.getItem('locale') as Locale | null
}

function setLocalStorageLocale(newLocale: Locale) {
  window.localStorage.setItem('locale', newLocale)
}

export const LanguageProvider = ({ children }: PropsWithChildren) => {
  const location = useLocation()
  const navigate = useNavigate()
  const [cookiesEnabled, setCookiesEnabled] = useState(
    () => !!getLocalStorageLocale(),
  )

  const locale = getLocale(location.pathname)
  const pathname = stripLocale(location.pathname)
  const language = languages[locale]
  const nextLanguage = locale === 'sv' ? languages.en : languages.sv

  const enableCookies = useCallback(() => {
    setLocalStorageLocale(locale)
    setCookiesEnabled(true)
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
    getLocalStorageLocale() === 'en'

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
