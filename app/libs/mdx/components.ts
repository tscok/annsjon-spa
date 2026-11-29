import { MDXComponents } from 'mdx/types'
import { A } from 'app/ui/text/a'
import { Blockquote } from 'app/ui/text/blockquote'
import { H2, H3, H4, H5 } from 'app/ui/text/heading'
import { P } from 'app/ui/text/p'
import { Hr } from 'app/ui/misc/divider'

export const MdxComponents: MDXComponents = {
  h2: H2,
  h3: H3,
  h4: H4,
  h5: H5,
  hr: Hr,
  p: P,
  a: A,
  blockquote: Blockquote,
}
