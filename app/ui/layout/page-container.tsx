import { PropsWithChildren } from 'react'
import Box from '@mui/material/Box'

const textWidth = '36rem'

export const PageContainer = ({ children }: PropsWithChildren) => (
  <Box
    sx={{
      display: { xs: 'block', md: 'grid' },
      columnGap: 6,
      gridTemplateColumns: {
        md: '200px minmax(0, 1fr)',
        lg: `minmax(0, 1fr) ${textWidth} minmax(0, 1fr)`,
      },
      maxWidth: 'lg',
      mx: 'auto',
      width: 1,
      px: { xs: 2, sm: 3 },
      pt: 6,
      pb: 12,
      '& > article': { gridColumn: { md: '2', lg: '2 / 4' } },
      '& > article > :not([data-wide])': { maxWidth: textWidth },
      '& > article > :has(+ [data-wide])': { maxWidth: 'none' },
    }}
  >
    {children}
  </Box>
)
