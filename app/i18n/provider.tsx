import { PropsWithChildren, useMemo } from 'react'
import { Locale } from 'app/types'
import { I18nContext } from './context'
import { Dictionary } from './types'
import { useLanguage } from './use-language'
import en from './dicts/en.json'
import sv from './dicts/sv.json'

const dictionaries: Record<Locale, Dictionary> = { en, sv }

export const I18nProvider = ({ children }: PropsWithChildren) => {
  const { language } = useLanguage()

  const value = useMemo(
    () => ({ dictionary: dictionaries[language.locale] }),
    [language.locale],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}
