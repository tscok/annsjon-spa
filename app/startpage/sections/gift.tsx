import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { useDictionary } from 'app/i18n/use-dictionary'
import { PageSection } from 'app/ui/layout/page-section'
import { PaymentCard } from 'app/ui/misc/payment-card'
import { SwishButton } from 'app/ui/misc/swish-button'

export const Gift = () => {
  const t = useDictionary('startpage')

  return (
    <PageSection bgColor="light" dense>
      <Stack
        direction={{ xs: 'column', lg: 'row' }}
        spacing={{ xs: 3, lg: 6 }}
        sx={{ alignItems: { lg: 'center' }, py: { xs: 4, md: 5 } }}
        useFlexGap
      >
        <Box sx={{ flex: '1 1 0' }}>
          <Typography sx={{ fontSize: { md: '2.25rem' }, mb: 1 }} variant="h2">
            {t('gift.title')}
          </Typography>
          <Typography>{t('gift.body')}</Typography>
        </Box>
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={{ xs: 1.5, md: 2 }}
          useFlexGap
        >
          <PaymentCard
            action={<SwishButton message="Gåva" />}
            message={t('gift.swish-message')}
            method="swish"
            paper
            qr={{ alt: t('gift.qr-alt'), src: '/images/swish-qr-gift.png' }}
          />
          <PaymentCard
            grow
            message={t('gift.plusgiro-message')}
            method="plusgiro"
            paper
          />
        </Stack>
      </Stack>
    </PageSection>
  )
}
