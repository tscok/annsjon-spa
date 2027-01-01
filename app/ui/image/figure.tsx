import { PropsWithChildren } from 'react'
import Box from '@mui/material/Box'
import { SxProps, Theme } from '@mui/material/styles'
import Typography from '@mui/material/Typography'

export const Figure = ({
  caption,
  children,
  sx,
}: PropsWithChildren<{ caption: string; sx?: SxProps<Theme> }>) => (
  <Box
    component="figure"
    sx={[{ my: 3, mx: 0 }, ...(Array.isArray(sx) ? sx : [sx])]}
  >
    {children}
    <Typography component="figcaption" variant="caption">
      {caption}
    </Typography>
  </Box>
)
