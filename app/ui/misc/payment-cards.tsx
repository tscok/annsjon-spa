import Stack from '@mui/material/Stack'
import { useDictionary } from 'app/i18n/use-dictionary'
import { PaymentCard } from './payment-card'
import { SwishButton } from './swish-button'

export const PaymentCards = () => {
  const t = useDictionary('site')

  return (
    <Stack
      direction={{ xs: 'column', md: 'row' }}
      spacing={{ xs: 1.5, md: 2 }}
      sx={{ mb: '1rem' }}
      useFlexGap
    >
      <PaymentCard
        action={<SwishButton />}
        method="swish"
        qr={{ alt: t('swish.alt'), src: '/images/swish-qr-open.png' }}
      />
      <PaymentCard grow method="plusgiro" />
    </Stack>
  )
}
