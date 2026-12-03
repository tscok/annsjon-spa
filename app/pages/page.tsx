import { useLanguage } from 'app/i18n/use-language'
import { MdxContent, MdxGlob, lazyMdx } from 'app/libs/mdx'

const mdx = lazyMdx(import.meta.glob('./**/*.mdx') as MdxGlob)

const notFound = './not-found'

// '/volunteer' is volunteer/index-<locale>.mdx when that file exists.
// '/volunteer/index' itself is not a page, so each page has one URL.
const filePath = (pathname: string, locale: string) => {
  if (pathname.endsWith('/index')) return notFound
  const index = `.${pathname}/index`
  return mdx[`${index}-${locale}.mdx`] ? index : `.${pathname}`
}

export const Page = () => {
  const { language, pathname } = useLanguage()

  return (
    <MdxContent
      files={mdx}
      path={filePath(pathname, language.locale)}
      fallback={notFound}
    />
  )
}
