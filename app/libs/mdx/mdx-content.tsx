import { Suspense, use } from 'react'
import { useLanguage } from 'app/i18n/use-language'
import { MdxComponents } from './components'
import { LazyMdx, MdxPromise } from './lazy-mdx'

type Props = {
  files: LazyMdx
  path: string
  fallback?: string
}

const Content = ({ load }: { load: () => MdxPromise }) => {
  const { default: Mdx } = use(load())
  return <Mdx components={MdxComponents} />
}

export const MdxContent = ({ files, path, fallback }: Props) => {
  const { language } = useLanguage()
  const fileName = (path: string) => `${path}-${language.locale}.mdx`

  const load =
    files[fileName(path)] ?? (fallback ? files[fileName(fallback)] : undefined)

  if (!load) return null

  return (
    <Suspense>
      <Content load={load} />
    </Suspense>
  )
}
