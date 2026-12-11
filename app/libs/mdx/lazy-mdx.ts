import type { MDXContent } from 'mdx/types'

type MdxModule = { default: MDXContent }

export type MdxGlob = Record<string, () => Promise<MdxModule>>

export type MdxPromise = Promise<MdxModule>

export type LazyMdx = Record<string, () => MdxPromise>

// Each file loads once, and its promise records the result in the status and
// value fields that React's use() reads without suspending. A page loaded
// before rendering then renders without suspending, which pre-rendering and
// hydration need: a suspended part would be rendered again from scratch.
export const lazyMdx = (glob: MdxGlob): LazyMdx =>
  Object.fromEntries(
    Object.entries(glob).map(([key, load]) => {
      let promise: MdxPromise | undefined
      const get = () => {
        if (!promise) {
          const loading: MdxPromise = load()
          loading.then(
            (value) => Object.assign(loading, { status: 'fulfilled', value }),
            () => {},
          )
          promise = loading
        }
        return promise
      }
      return [key, get]
    }),
  )
