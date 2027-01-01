import { PropsWithChildren } from 'react'
import Box from '@mui/material/Box'
import { alpha, Breakpoint, Theme } from '@mui/material/styles'

export type CreditProps = {
  content: string
  placement?: 'left' | 'right'
  variant?: 'dark' | 'light'
}

export const creditStyle = (
  theme: Theme,
  variant: CreditProps['variant'] = 'dark',
) => {
  const bgColor = variant === 'dark' ? 'black' : 'white'
  const color = variant === 'dark' ? 'white' : 'black'
  return {
    px: 1,
    py: 0.5,
    fontSize: '0.625rem',
    letterSpacing: 'normal',
    lineHeight: 1.6,
    backgroundColor: alpha(theme.palette.common[bgColor], 0.35),
    color: theme.palette.common[color],
  }
}

const getCreditStyle = (
  { content, placement = 'left', variant }: CreditProps,
  theme: Theme,
) => ({
  '&:after': {
    content: `"${content}"`,
    display: 'block',
    position: 'absolute',
    bottom: 0,
    left: placement === 'left' && 0,
    right: placement === 'right' && 0,
    ...creditStyle(theme, variant),
  },
})

export const BackgroundImage = ({
  children,
  creditProps,
  height,
  margin,
  position = '50%',
  size = 'cover',
  src,
}: PropsWithChildren<{
  creditProps?: CreditProps
  height?: number | Partial<Record<Breakpoint, number>>
  margin?: string | number
  position?: string | Partial<Record<Breakpoint, string>>
  size?: string
  src: string
}>) => {
  return (
    <Box
      sx={(theme) => ({
        backgroundImage: `url("${src}")`,
        backgroundPosition: position,
        backgroundRepeat: 'no-repeat',
        backgroundSize: size,
        height,
        margin,
        position: 'relative',
        width: '100%',
        ...(creditProps && getCreditStyle(creditProps, theme)),
      })}
    >
      {children}
    </Box>
  )
}
