import { useDictionary } from 'app/i18n/use-dictionary'
import { guides, GuideName } from 'app/data/guides'
import { MediaCardType } from 'app/types'

export function useGuides(excludeName?: GuideName): MediaCardType<GuideName>[] {
  const t = useDictionary('startpage')

  return guides
    .filter(({ name }) => name !== excludeName)
    .map((guide) => ({
      ...guide,
      body: t(guide.body as keyof typeof t),
      cta: t('guide.cta'),
      subtitle: guide.subtitle && t(guide.subtitle as keyof typeof t),
    }))
}
