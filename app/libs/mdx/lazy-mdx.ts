import { lazy, LazyExoticComponent } from 'react'
import type { MDXContent } from 'mdx/types'

type MdxModule = { default: MDXContent }

export type MdxGlob = Record<string, () => Promise<MdxModule>>

export type LazyMdx = Record<string, LazyExoticComponent<MDXContent>>

// Wrap each glob entry in `lazy` once, at module level. Calling `lazy` during
// render creates a new component type every time, which remounts the content.
export const lazyMdx = (glob: MdxGlob): LazyMdx =>
  Object.fromEntries(
    Object.entries(glob).map(([key, load]) => [key, lazy(load)]),
  )
