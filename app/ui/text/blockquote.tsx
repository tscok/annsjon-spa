import { PropsWithChildren } from 'react'
import Typography from '@mui/material/Typography'
import { serif } from '../theme/fonts'

export const Blockquote = ({ children }: PropsWithChildren) => (
  <Typography
    component="blockquote"
    sx={{
      borderLeftColor: 'action.disabled',
      borderLeftStyle: 'solid',
      borderLeftWidth: 6,
      fontFamily: serif,
      fontSize: { xs: '1.25rem', sm: '1.375rem' },
      lineHeight: 1.45,
      mx: 0,
      my: '2rem',
      pl: { xs: 2, sm: 3 },
      pr: { xs: 0, sm: 6 },
      // MDX wraps the quote's text in P, which would otherwise set its own size
      '& p': { font: 'inherit', mb: '0.75rem' },
      '& p:last-child': { mb: 0 },
    }}
  >
    {children}
  </Typography>
)
