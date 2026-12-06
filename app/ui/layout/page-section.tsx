import { PropsWithChildren } from 'react'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import { alpha, Theme } from '@mui/material/styles'
import Typography from '@mui/material/Typography'

export const PageSection = ({
  bgColor,
  children,
  dense = false,
  id,
  title,
}: PropsWithChildren<{
  bgColor?: 'dark' | 'light'
  dense?: boolean
  id?: string
  title?: string
}>) => {
  const backgroundColor = (theme: Theme) => {
    if (bgColor === 'light') return alpha(theme.palette.primary.main, 0.05)
    if (bgColor === 'dark') return 'info.main'
    return 'transparent'
  }

  return (
    <Box
      id={id}
      sx={{ backgroundColor, py: dense ? 0 : 4, scrollMarginTop: 64 }}
    >
      <Container disableGutters maxWidth="lg">
        {title && (
          <Typography
            component="h2"
            sx={{ mb: 4, textAlign: 'center' }}
            variant="h6"
          >
            {title}
          </Typography>
        )}
        <Box sx={{ px: 3 }}>{children}</Box>
      </Container>
    </Box>
  )
}
