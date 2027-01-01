import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { useDictionary } from 'app/i18n/use-dictionary'
import { PageSection } from 'app/ui/layout/page-section'
import { SwishButton } from 'app/ui/misc/swish-button'
import { serif } from 'app/ui/theme/fonts'

const cardSx = {
  bgcolor: 'background.paper',
  borderRadius: 2,
  flex: { sm: '1 1 0', lg: 'none' },
  px: { xs: 2, sm: 2.5 },
  py: { xs: 1.5, sm: 2 },
} as const

const Payment = ({
  label,
  message,
  number,
}: {
  label: string
  message: string
  number: string
}) => (
  <Box>
    <Typography sx={{ color: 'text.secondary', fontSize: '0.9375rem' }}>
      {label}
    </Typography>
    <Typography
      sx={{
        fontFamily: serif,
        fontSize: '1.75rem',
        lineHeight: 1.2,
        whiteSpace: 'nowrap',
      }}
    >
      {number}
    </Typography>
    <Typography sx={{ color: 'text.secondary', fontSize: '0.9375rem' }}>
      {message}
    </Typography>
  </Box>
)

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
          direction={{ xs: 'column', sm: 'row' }}
          spacing={{ xs: 1.5, sm: 2 }}
          sx={{ alignItems: { sm: 'stretch' } }}
          useFlexGap
        >
          <Stack
            direction="row"
            spacing={2.5}
            sx={{ ...cardSx, alignItems: 'center' }}
            useFlexGap
          >
            <Box
              alt={t('gift.qr-alt')}
              component="img"
              src="/images/swish-qr-gift.png"
              sx={{
                aspectRatio: '1',
                display: { xs: 'none', md: 'block' },
                flexShrink: 0,
                width: 96,
              }}
            />
            <Box>
              <Payment
                label={t('gift.swish')}
                message={t('gift.swish-message')}
                number={t('gift.swish-number')}
              />
              <SwishButton
                message="Gåva"
                sx={{ display: { md: 'none' }, mt: 1.5 }}
              />
            </Box>
          </Stack>
          <Box sx={{ ...cardSx, alignItems: 'center', display: 'flex' }}>
            <Payment
              label={t('gift.plusgiro')}
              message={t('gift.plusgiro-message')}
              number={t('gift.plusgiro-number')}
            />
          </Box>
        </Stack>
      </Stack>
    </PageSection>
  )
}
