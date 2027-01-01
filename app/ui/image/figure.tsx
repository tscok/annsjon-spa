import { PropsWithChildren } from 'react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { creditStyle } from 'app/ui/image/background-image'

export const Figure = ({
  caption,
  children,
  disableMargin = false,
  overlayCaption = false,
}: PropsWithChildren<{
  caption: string
  disableMargin?: boolean
  overlayCaption?: boolean
}>) => (
  <Box
    component="figure"
    sx={{
      my: disableMargin ? 0 : 3,
      mx: 0,
      position: overlayCaption ? 'relative' : undefined,
    }}
  >
    {children}
    <Typography
      component="figcaption"
      sx={
        overlayCaption
          ? (theme) => ({
              position: 'absolute',
              bottom: 0,
              left: 0,
              ...creditStyle(theme),
            })
          : undefined
      }
      variant="caption"
    >
      {caption}
    </Typography>
  </Box>
)
