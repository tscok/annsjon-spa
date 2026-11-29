import { Locale } from 'app/types'

const enPrefix = '/en'

export const getLocale = (pathname: string): Locale =>
  pathname === enPrefix || pathname.startsWith(`${enPrefix}/`) ? 'en' : 'sv'

export const stripLocale = (pathname: string) =>
  getLocale(pathname) === 'en'
    ? pathname.slice(enPrefix.length) || '/'
    : pathname

export const localizePath = (path: string, locale: Locale) => {
  if (locale === 'sv' || !path.startsWith('/')) return path
  return path === '/' ? enPrefix : `${enPrefix}${path}`
}
