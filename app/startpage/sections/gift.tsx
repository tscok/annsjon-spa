import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import { alpha } from '@mui/material/styles'
import Typography from '@mui/material/Typography'
import { useDictionary } from 'app/i18n/use-dictionary'
import { useLanguage } from 'app/i18n/use-language'
import { PageSection } from 'app/ui/layout/page-section'
import { serif } from 'app/ui/theme/fonts'

const swishLink = `swish://payment?data=${encodeURIComponent(
  JSON.stringify({
    version: 1,
    payee: { value: '1235631122', editable: false },
    message: { value: 'Gåva', editable: false },
  }),
)}`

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
  const { language } = useLanguage()

  // Swish and plusgiro only work from Sweden, so English visitors don't get the section
  if (language.locale !== 'sv') return null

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
              <Button
                href={swishLink}
                startIcon={
                  <Box
                    alt=""
                    component="img"
                    src="/images/swish-icon.svg"
                    sx={{ display: 'block', height: 24, width: 24 }}
                  />
                }
                sx={{
                  '&:hover': {
                    bgcolor: 'grey.50',
                    borderColor: (theme) =>
                      alpha(theme.palette.text.primary, 0.5),
                  },
                  bgcolor: 'background.paper',
                  borderColor: (theme) =>
                    alpha(theme.palette.text.primary, 0.23),
                  color: 'text.primary',
                  display: { md: 'none' },
                  fontWeight: 600,
                  mt: 1.5,
                  pl: 1,
                }}
                variant="outlined"
              >
                {t('gift.swish-open')}
              </Button>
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
