import { Locale } from 'app/types'
import { localizePath } from './locale-path'

const hreflangs: Record<string, Locale> = {
  sv: 'sv',
  en: 'en',
  'x-default': 'sv',
}

export function setAlternateLinks(path: string) {
  for (const [hreflang, locale] of Object.entries(hreflangs)) {
    let link = document.head.querySelector<HTMLLinkElement>(
      `link[rel="alternate"][hreflang="${hreflang}"]`,
    )
    if (!link) {
      link = document.createElement('link')
      link.rel = 'alternate'
      link.hreflang = hreflang
      document.head.append(link)
    }
    link.href = window.location.origin + localizePath(path, locale)
  }
}
