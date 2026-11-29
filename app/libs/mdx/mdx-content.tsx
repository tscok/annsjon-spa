import { Suspense } from 'react'
import { useLanguage } from 'app/i18n/use-language'
import { MdxComponents } from './components'
import { LazyMdx } from './lazy-mdx'

type Props = {
  /** Lazy MDX components keyed by glob path, from `lazyMdx`. */
  files: LazyMdx
  /** Glob path without the locale suffix, e.g. `./mdx/intro`. */
  path: string
  /** Path to render when `path` has no file for the current locale. */
  fallback?: string
}

export const MdxContent = ({ files, path, fallback }: Props) => {
  const { language } = useLanguage()
  const fileName = (path: string) => `${path}-${language.locale}.mdx`

  const Content =
    files[fileName(path)] ?? (fallback ? files[fileName(fallback)] : undefined)

  if (!Content) return null

  return (
    <Suspense>
      <Content components={MdxComponents} />
    </Suspense>
  )
}
