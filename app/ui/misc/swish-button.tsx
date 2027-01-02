import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import { useDictionary } from 'app/i18n/use-dictionary'

type SwishButtonProps = {
  message?: string
}

export const swishLink = (message?: string) =>
  `swish://payment?data=${encodeURIComponent(
    JSON.stringify({
      version: 1,
      payee: { value: '1235631122', editable: false },
      ...(message && { message: { value: message, editable: false } }),
    }),
  )}`

export const SwishButton = ({ message }: SwishButtonProps) => {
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
      sx={{
        bgcolor: 'background.paper',
        color: 'text.primary',
        display: { md: 'none' },
      }}
      variant="outlined"
    >
      {t('swish.open')}
    </Button>
  )
}
