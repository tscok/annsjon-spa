import { PropsWithChildren } from 'react'
import Typography from '@mui/material/Typography'

const listStyles = { mt: 0, mb: '1rem', pl: '1.5rem' }

export const Ul = ({ children }: PropsWithChildren) => (
  <Typography component="ul" variant="body1" sx={listStyles}>
    {children}
  </Typography>
)

export const Ol = ({ children }: PropsWithChildren) => (
  <Typography component="ol" variant="body1" sx={listStyles}>
    {children}
  </Typography>
)

export const Li = ({ children }: PropsWithChildren) => (
  <Typography
    component="li"
    variant="body1"
    sx={{ lineHeight: 1.5, mb: '0.25rem' }}
  >
    {children}
  </Typography>
)
