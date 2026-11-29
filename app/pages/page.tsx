import { useLanguage } from 'app/i18n/use-language'
import { MdxContent, MdxGlob, lazyMdx } from 'app/libs/mdx'

const mdx = lazyMdx(import.meta.glob('./mdx/**/*.mdx') as MdxGlob)

export const Page = () => {
  const { pathname } = useLanguage()

  return (
    <MdxContent
      files={mdx}
      path={`./mdx${pathname}`}
      fallback="./mdx/not-found"
    />
  )
}
