import { MDXComponents } from 'mdx/types'
import { A } from 'app/ui/text/a'
import { Blockquote } from 'app/ui/text/blockquote'
import { H1, H2, H3, H4 } from 'app/ui/text/heading'
import { Li, Ol, Ul } from 'app/ui/text/list'
import { P } from 'app/ui/text/p'
import { Hr } from 'app/ui/misc/divider'

export const MdxComponents: MDXComponents = {
  h1: H1,
  h2: H2,
  h3: H3,
  h4: H4,
  hr: Hr,
  p: P,
  a: A,
  blockquote: Blockquote,
  ul: Ul,
  ol: Ol,
  li: Li,
}
