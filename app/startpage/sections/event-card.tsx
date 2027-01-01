import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import { alpha, Theme } from '@mui/material/styles'
import Typography from '@mui/material/Typography'
import { LocaleLink } from 'app/i18n/locale-link'
import { serif } from 'app/ui/theme/fonts'

type Variant = 'featured' | 'outlined' | 'link'

type Props = {
  action: { label: string; to: string }
  date?: string
  status?: { label: string; ongoing: boolean }
  text: string
  title: string
  variant: Variant
  withDate: boolean
}

const outline = (theme: Theme) => alpha(theme.palette.primary.main, 0.3)

// The dashed border is 1px wider than the others, so its padding is 1px less
// to keep every row at the same height across the cards.
const frames = {
  featured: {
    bgcolor: 'info.main',
    border: 1,
    borderColor: 'info.main',
    color: 'common.white',
    p: { xs: 3, md: 3.5 },
  },
  outlined: {
    bgcolor: 'background.paper',
    border: (theme: Theme) => `1px solid ${outline(theme)}`,
    p: { xs: 3, md: 3.5 },
  },
  link: {
    border: (theme: Theme) => `2px dashed ${outline(theme)}`,
    p: { xs: '23px', md: '27px' },
  },
}

const Action = ({
  label,
  to,
  variant,
}: Props['action'] & { variant: Variant }) =>
  variant === 'featured' ? (
    <Button
      component={LocaleLink}
      disableElevation
      to={to}
      variant="contained"
      sx={{
        bgcolor: 'common.white',
        color: 'info.main',
        fontWeight: 600,
        '&:hover': {
          bgcolor: (theme) => alpha(theme.palette.common.white, 0.85),
        },
      }}
    >
      {label}
    </Button>
  ) : (
    <Button
      component={LocaleLink}
      endIcon={<ArrowForwardIcon />}
      sx={{ fontWeight: 600, ml: -1 }}
      to={to}
    >
      {label}
    </Button>
  )

// Empty status and date rows keep the rows level with the cards beside it, so
// they only take space from sm up, where cards sit side by side.
export const EventCard = ({
  action,
  date,
  status,
  text,
  title,
  variant,
  withDate,
}: Props) => {
  const featured = variant === 'featured'
  const accent = featured ? 'amber.main' : 'text.secondary'

  return (
    <Box
      sx={{
        ...frames[variant],
        borderRadius: 1,
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
      }}
    >
      <Stack
        direction="row"
        spacing={1}
        sx={{
          alignItems: 'center',
          display: { xs: status ? 'flex' : 'none', sm: 'flex' },
          height: '1.25rem',
        }}
      >
        {status && (
          <>
            <Box
              aria-hidden
              sx={{
                bgcolor: status.ongoing ? accent : 'transparent',
                border: 2,
                borderColor: accent,
                borderRadius: '50%',
                height: 9,
                width: 9,
              }}
            />
            <Typography
              variant="caption"
              sx={{
                color: accent,
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}
            >
              {status.label}
            </Typography>
          </>
        )}
      </Stack>
      {withDate && (
        <Typography
          sx={{
            color: featured ? 'inherit' : 'primary.main',
            fontFamily: serif,
            fontSize: { xs: '1.75rem', md: '2rem' },
            fontWeight: 500,
            lineHeight: 1.2,
            display: { xs: date ? 'block' : 'none', sm: 'block' },
            minHeight: { xs: '2.1rem', md: '2.4rem' },
          }}
        >
          {date}
        </Typography>
      )}
      <Typography component="h3" variant="h5" sx={{ mb: 0.75, mt: 1.5 }}>
        {title}
      </Typography>
      <Typography
        sx={featured ? { opacity: 0.92 } : { color: 'text.secondary' }}
      >
        {text}
      </Typography>
      <Box sx={{ mt: 'auto', pt: 2.5 }}>
        <Action {...action} variant={variant} />
      </Box>
    </Box>
  )
}
