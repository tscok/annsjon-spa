import Box from '@mui/material/Box'
import { useDictionary } from 'app/i18n/use-dictionary'

export const SwishCard = () => {
  const t = useDictionary('site')

  return (
    <Box
      alt={t('swish.alt')}
      component="img"
      src="/images/swish-QR-small.png"
      sx={{ display: 'block', maxWidth: 200, width: 1 }}
    />
  )
}
