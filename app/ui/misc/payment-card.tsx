import { ReactNode, useEffect, useState } from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import Tooltip from '@mui/material/Tooltip'
import Typography from '@mui/material/Typography'
import { alpha } from '@mui/material/styles'
import CopyAllIcon from '@mui/icons-material/CopyAll'
import { useDictionary } from 'app/i18n/use-dictionary'
import { serif } from 'app/ui/theme/fonts'

type PaymentCardProps = {
  action?: ReactNode
  grow?: boolean
  message?: string
  method: 'plusgiro' | 'swish'
  paper?: boolean
  qr?: { alt: string; src: string }
}

const swishNumber = '123\u2011563\u00a011\u00a022'
const plusgiroNumber = '85\u00a045\u00a051\u20119'

const numberSx = {
  fontFamily: serif,
  fontSize: '1.5rem',
  fontWeight: 400,
  lineHeight: 1.25,
  whiteSpace: 'nowrap',
} as const

const secondarySx = { color: 'text.secondary', fontSize: '0.9375rem' }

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
        sx={{ ...numberSx, minWidth: 0, mx: -1, px: 1, py: 0 }}
      >
        {plusgiroNumber}
      </Button>
    </Tooltip>
  )
}

export const PaymentCard = ({
  action,
  grow,
  message,
  method,
  paper,
  qr,
}: PaymentCardProps) => {
  const t = useDictionary('site')

  return (
    <Stack
      direction="row"
      spacing={2}
      sx={{
        alignItems: { xs: 'flex-end', md: 'center' },
        bgcolor: (theme) =>
          paper
            ? theme.palette.background.paper
            : alpha(theme.palette.primary.main, 0.05),
        borderRadius: 2,
        flex: { md: grow ? '1 1 auto' : 'none' },
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        pl: { xs: 1.5, md: qr ? 1 : 2.5 },
        pr: { xs: 2, md: 2.5 },
        py: 1,
      }}
      useFlexGap
    >
      {qr && (
        <Box
          alt={qr.alt}
          component="img"
          src={qr.src}
          sx={{
            aspectRatio: '1',
            display: { xs: 'none', md: 'block' },
            flexShrink: 0,
            width: 96,
          }}
        />
      )}
      <Box>
        <Typography sx={secondarySx}>{t(`payment.${method}`)}</Typography>
        {method === 'swish' ? (
          <Typography sx={numberSx}>{swishNumber}</Typography>
        ) : (
          <CopyNumber />
        )}
        {message && <Typography sx={secondarySx}>{message}</Typography>}
      </Box>
      {action}
    </Stack>
  )
}
