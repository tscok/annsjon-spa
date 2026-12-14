import { PropsWithChildren } from 'react'
import Box from '@mui/material/Box'

export const PageContainer = ({ children }: PropsWithChildren) => (
  <Box
    sx={{
      display: { xs: 'block', md: 'grid' },
      columnGap: 6,
      gridTemplateColumns: {
        md: '200px minmax(0, 640px)',
        lg: 'minmax(0, 1fr) 640px minmax(0, 1fr)',
      },
      maxWidth: 'lg',
      mx: 'auto',
      width: 1,
      px: { xs: 2, sm: 3 },
      pt: 6,
      pb: 12,
    }}
  >
    {children}
  </Box>
)
