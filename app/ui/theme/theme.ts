import type { Theme } from '@mui/material'
import { createTheme, PaletteOptions } from '@mui/material/styles'
import { sans, serif } from './fonts'

const defaultTheme = createTheme()

const mobile = defaultTheme.breakpoints.down('sm')

// Not spread from defaultTheme.typography: its variants each name Roboto, which
// isn't loaded, so buttons and other variants not listed here fell back to it.
const typography: Partial<Theme['typography']> = {
  fontFamily: sans,
  h1: {
    ...defaultTheme.typography.h1,
    fontFamily: serif,
    fontSize: '2.5rem',
    fontWeight: 500,
    letterSpacing: 0,
    lineHeight: 1.15,
    [mobile]: { fontSize: '2rem' },
  },
  h2: {
    ...defaultTheme.typography.h2,
    fontFamily: serif,
    fontSize: '1.75rem',
    fontWeight: 500,
    letterSpacing: 0,
    lineHeight: 1.25,
    [mobile]: { fontSize: '1.5rem' },
  },
  h3: {
    ...defaultTheme.typography.h3,
    fontFamily: serif,
    fontSize: '1.375rem',
    fontWeight: 700,
    letterSpacing: 0,
    lineHeight: 1.3,
    [mobile]: { fontSize: '1.25rem' },
  },
  h4: {
    ...defaultTheme.typography.h4,
    fontFamily: sans,
    fontSize: '1.125rem',
    fontWeight: 700,
    letterSpacing: 0,
    lineHeight: 1.4,
  },
  h5: {
    ...defaultTheme.typography.h5,
    fontFamily: sans,
    fontSize: '1.25rem',
    fontWeight: 700,
  },
  h6: {
    ...defaultTheme.typography.h6,
    fontFamily: sans,
    fontSize: '1.0625rem',
    fontWeight: 300,
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
  },
  body1: {
    ...defaultTheme.typography.body1,
    fontFamily: sans,
    fontSize: '1.125rem',
    fontWeight: 400,
    letterSpacing: 0,
    lineHeight: 1.6,
  },
  body2: {
    ...defaultTheme.typography.body2,
    fontFamily: sans,
    fontSize: '1rem',
    fontWeight: 400,
    letterSpacing: 0,
    lineHeight: 1.55,
  },
  button: {
    ...defaultTheme.typography.button,
    fontFamily: sans,
    fontSize: '0.9375rem',
    letterSpacing: 0,
    textTransform: 'none',
  },
  caption: {
    ...defaultTheme.typography.caption,
    fontFamily: sans,
    fontSize: '0.8125rem',
    fontWeight: 400,
    lineHeight: 2,
  },
}

declare module '@mui/material/styles' {
  interface Palette {
    amber: Palette['primary']
    sand: Palette['primary']
  }
  interface PaletteOptions {
    amber?: PaletteOptions['primary']
    sand?: PaletteOptions['primary']
  }
}

const sand = { main: '#F1EBDF', dark: '#E0D6C3' }

const palette: PaletteOptions = {
  ...defaultTheme.palette,
  mode: 'light',
  primary: { main: '#1D5A73' },
  secondary: { main: '#B4532A' },
  info: { main: '#17384A' },
  // Only on navy (info.main): 5.57:1 there, too light on white or sand
  amber: { main: '#E0A33A' },
  sand: { ...sand, light: '#F7F3EC', contrastText: 'rgb(30, 42, 48)' },
  text: {
    primary: 'rgb(30, 42, 48)',
    secondary: 'rgba(30, 42, 48, 0.7)',
    disabled: 'rgba(30, 42, 48, 0.38)',
  },
  background: {
    ...defaultTheme.palette.background,
    default: sand.main,
    paper: 'rgb(255, 255, 255)',
  },
}

export const theme = createTheme({
  mixins: defaultTheme.mixins,
  palette,
  typography,
})
