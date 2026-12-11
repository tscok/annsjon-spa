import { Children, isValidElement, PropsWithChildren, ReactNode } from 'react'
import Typography, { TypographyProps } from '@mui/material/Typography'
import { useDictionary } from 'app/i18n/use-dictionary'

// <title> only takes a single string, so flatten headings with inline markup.
const toText = (node: ReactNode): string =>
  Children.toArray(node)
    .map((child) =>
      isValidElement<PropsWithChildren>(child)
        ? toText(child.props.children)
        : String(child),
    )
    .join('')

const Heading = ({
  mt,
  mb,
  ...props
}: TypographyProps & { mt: string; mb: string }) => (
  <Typography {...props} sx={{ mt, mb, '&:first-child': { mt: 0 } }} />
)

export const H1 = (props: PropsWithChildren) => {
  const t = useDictionary('site')
  return (
    <>
      <title>{`${toText(props.children)} · ${t('title')}`}</title>
      <Heading {...props} variant="h1" mt="0" mb="1.5rem" />
    </>
  )
}

export const H2 = (props: PropsWithChildren) => (
  <Heading {...props} variant="h2" mt="2.5rem" mb="0.75rem" />
)

export const H3 = (props: PropsWithChildren) => (
  <Heading {...props} variant="h3" mt="2rem" mb="0.5rem" />
)

export const H4 = (props: PropsWithChildren) => (
  <Heading {...props} variant="h4" mt="1.5rem" mb="0.5rem" />
)
