import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import { alpha, SxProps, Theme } from '@mui/material/styles'
import { useDictionary } from 'app/i18n/use-dictionary'

type SwishButtonProps = {
  message?: string
  sx?: SxProps<Theme>
}

const swishLink = (message?: string) =>
  `swish://payment?data=${encodeURIComponent(
    JSON.stringify({
      version: 1,
      payee: { value: '1235631122', editable: false },
      ...(message && { message: { value: message, editable: false } }),
    }),
  )}`

export const SwishButton = ({ message, sx = [] }: SwishButtonProps) => {
  const t = useDictionary('site')

  return (
    <Button
      href={swishLink(message)}
      startIcon={
        <Box
          alt=""
          component="img"
          src="/images/swish-icon.svg"
          sx={{ display: 'block', height: 24, width: 24 }}
        />
      }
      sx={[
        {
          '&:hover': {
            bgcolor: 'grey.50',
            borderColor: (theme) => alpha(theme.palette.text.primary, 0.5),
          },
          bgcolor: 'background.paper',
          borderColor: (theme) => alpha(theme.palette.text.primary, 0.23),
          color: 'text.primary',
          // Phones only: a computer can't open the Swish app
          display: { md: 'none' },
          fontWeight: 600,
          pl: 1,
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
      variant="outlined"
    >
      {t('swish.open')}
    </Button>
  )
}
