import { useLocation } from 'react-router-dom'
import { MdxContent, MdxGlob, lazyMdx } from 'app/libs/mdx'

const mdx = lazyMdx(import.meta.glob('./mdx/**/*.mdx') as MdxGlob)

export const Page = () => {
  const { pathname } = useLocation()

  return (
    <MdxContent
      files={mdx}
      path={`./mdx${pathname}`}
      fallback="./mdx/not-found"
    />
  )
}
