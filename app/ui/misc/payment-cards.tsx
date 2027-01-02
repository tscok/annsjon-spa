import { ReactNode, useEffect, useState } from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import Tooltip from '@mui/material/Tooltip'
import Typography from '@mui/material/Typography'
import { alpha } from '@mui/material/styles'
import CopyAllIcon from '@mui/icons-material/CopyAll'
import LaunchIcon from '@mui/icons-material/Launch'
import { useDictionary } from 'app/i18n/use-dictionary'
import { serif } from 'app/ui/theme/fonts'
import { swishLink } from './swish-button'

const swishNumber = '123\u2011563\u00a011\u00a022'
const plusgiroNumber = '85\u00a045\u00a051\u20119'

const numberSx = {
  fontFamily: serif,
  fontSize: '1.5rem',
  fontWeight: 400,
  lineHeight: 1.25,
  whiteSpace: 'nowrap',
} as const

const numberButtonSx = {
  ...numberSx,
  minWidth: 0,
  mx: -1,
  px: 1,
  py: 0,
} as const

const Card = ({
  children,
  grow,
  label,
  qr,
}: {
  children: ReactNode
  grow?: boolean
  label: string
  qr?: ReactNode
}) => (
  <Stack
    direction="row"
    spacing={2.5}
    sx={{
      alignItems: 'center',
      bgcolor: (theme) => alpha(theme.palette.primary.main, 0.05),
      borderRadius: 2,
      flex: { md: grow ? '1 1 auto' : 'none' },
      px: { xs: 2, md: 2.5 },
      py: { xs: 1.5, md: 2 },
    }}
    useFlexGap
  >
    {qr}
    <Box>
      <Typography sx={{ color: 'text.secondary', fontSize: '0.9375rem' }}>
        {label}
      </Typography>
      {children}
    </Box>
  </Stack>
)

const CopyNumber = () => {
  const t = useDictionary('site')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 1500)
    return () => clearTimeout(timer)
  }, [copied])

  const copy = () =>
    navigator.clipboard
      .writeText('8545519')
      .then(() => setCopied(true))
      .catch(() => {})

  return (
    <Tooltip
      disableFocusListener
      disableHoverListener
      disableTouchListener
      open={copied}
      placement="top"
      title={t('payment.copied')}
    >
      <Button
        aria-label={`${t('payment.copy')} ${plusgiroNumber}`}
        endIcon={<CopyAllIcon />}
        onClick={copy}
        sx={numberButtonSx}
      >
        {plusgiroNumber}
      </Button>
    </Tooltip>
  )
}

export const PaymentCards = () => {
  const t = useDictionary('site')

  return (
    <Stack
      direction={{ xs: 'column', md: 'row' }}
      spacing={{ xs: 1.5, md: 2 }}
      sx={{ mb: '1rem' }}
      useFlexGap
    >
      <Card
        label={t('payment.swish')}
        qr={
          <Box
            alt={t('swish.alt')}
            component="img"
            src="/images/swish-qr-open.png"
            sx={{
              aspectRatio: '1',
              display: { xs: 'none', md: 'block' },
              flexShrink: 0,
              width: 96,
            }}
          />
        }
      >
        <Button
          endIcon={<LaunchIcon />}
          href={swishLink()}
          sx={{ ...numberButtonSx, display: { md: 'none' } }}
        >
          {swishNumber}
        </Button>
        <Typography sx={{ ...numberSx, display: { xs: 'none', md: 'block' } }}>
          {swishNumber}
        </Typography>
      </Card>
      <Card grow label={t('payment.plusgiro')}>
        <CopyNumber />
      </Card>
    </Stack>
  )
}
