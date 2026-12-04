import { PropsWithChildren } from 'react'
import Typography, { TypographyProps } from '@mui/material/Typography'

const Heading = ({
  mt,
  mb,
  ...props
}: TypographyProps & { mt: string; mb: string }) => (
  <Typography {...props} sx={{ mt, mb, '&:first-child': { mt: 0 } }} />
)

export const H1 = (props: PropsWithChildren) => (
  <Heading {...props} variant="h1" mt="0" mb="1.5rem" />
)

export const H2 = (props: PropsWithChildren) => (
  <Heading {...props} variant="h2" mt="2.5rem" mb="0.75rem" />
)

export const H3 = (props: PropsWithChildren) => (
  <Heading {...props} variant="h3" mt="2rem" mb="0.5rem" />
)

export const H4 = (props: PropsWithChildren) => (
  <Heading {...props} variant="h4" mt="1.5rem" mb="0.5rem" />
)
