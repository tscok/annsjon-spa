import { PropsWithChildren } from 'react'
import Typography, { TypographyProps } from '@mui/material/Typography'
import { useDictionary } from 'app/i18n/use-dictionary'

const Heading = ({
  mt,
  mb,
  ...props
}: TypographyProps & { mt: string; mb: string }) => (
  <Typography {...props} sx={{ mt, mb, '&:first-child': { mt: 0 } }} />
)

// <title> only takes a single string, so headings can't have inline markup.
// The smoke test catches MDX headings, which aren't typechecked.
export const H1 = (props: { children: string }) => {
  const t = useDictionary('site')
  return (
    <>
      <title>{`${props.children} · ${t('title')}`}</title>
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
