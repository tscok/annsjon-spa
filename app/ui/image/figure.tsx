import { PropsWithChildren } from 'react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

export const Figure = ({
  caption,
  children,
  disableMargin = false,
}: PropsWithChildren<{ caption: string; disableMargin?: boolean }>) => (
  <Box component="figure" sx={{ my: disableMargin ? 0 : 3, mx: 0 }}>
    {children}
    <Typography component="figcaption" variant="caption">
      {caption}
    </Typography>
  </Box>
)
