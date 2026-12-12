import { PropsWithChildren } from 'react'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import { alpha, Theme } from '@mui/material/styles'
import Typography from '@mui/material/Typography'

export const PageSection = ({
  bgColor,
  children,
  dense = false,
  description,
  id,
  title,
}: PropsWithChildren<{
  bgColor?: 'dark' | 'light' | 'sand'
  dense?: boolean
  description?: string
  id?: string
  title?: string
}>) => {
  const backgroundColor = (theme: Theme) => {
    if (bgColor === 'light') return alpha(theme.palette.primary.main, 0.05)
    if (bgColor === 'dark') return 'info.main'
    if (bgColor === 'sand') return theme.palette.sand.main
    return 'transparent'
  }

  return (
    <Box
      id={id}
      sx={{
        backgroundColor,
        color: bgColor === 'dark' ? 'common.white' : undefined,
        py: dense ? 0 : title ? { xs: 5, md: 8 } : 4,
        scrollMarginTop: 64,
      }}
    >
      <Container disableGutters maxWidth="lg">
        {title && (
          <Typography
            sx={{ fontSize: { md: '2.25rem' }, mb: 3, px: 3 }}
            variant="h2"
          >
            {title}
          </Typography>
        )}
        {description && (
          <Typography
            sx={{
              color: 'text.secondary',
              maxWidth: '65ch',
              mb: 4,
              mt: -1,
              px: 3,
            }}
          >
            {description}
          </Typography>
        )}
        <Box sx={{ px: 3 }}>{children}</Box>
      </Container>
    </Box>
  )
}
