import { useState } from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Fade from '@mui/material/Fade'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import TrapFocus from '@mui/material/Unstable_TrapFocus'
import Typography from '@mui/material/Typography'
import { useLanguage } from 'app/i18n/use-language'
import { useDictionary } from 'app/i18n/use-dictionary'
import { A } from 'app/ui/text/a'

export const CookieBanner = () => {
  const t = useDictionary('cookieDialog')
  const { cookiesEnabled, enableCookies } = useLanguage()
  const [declined, setDeclined] = useState(false)
  const open = cookiesEnabled === false && !declined

  const handleDecline = () => {
    setDeclined(true)
  }

  const handleAccept = () => {
    enableCookies()
  }

  return (
    <TrapFocus open disableAutoFocus disableEnforceFocus>
      <Fade appear={false} in={open} mountOnEnter unmountOnExit>
        <Paper
          role="dialog"
          aria-modal="false"
          aria-label="Cookie banner"
          elevation={24}
          square
          tabIndex={-1}
          sx={{
            position: 'fixed',
            bottom: 0,
            left: 0,
            right: 0,
            zIndex: (theme) => theme.zIndex.modal,
          }}
        >
          <Container disableGutters maxWidth="lg">
            <Stack
              direction="row"
              spacing={2}
              sx={{
                alignItems: 'center',
                justifyContent: 'space-between',
                px: { xs: 2, sm: 3, lg: 6 },
                py: 1.5,
              }}
            >
              <Typography variant="body2">
                {t('body')}{' '}
                <Box component="span" sx={{ whiteSpace: 'nowrap' }}>
                  <A href="/cookies">{t('readMore')}</A>
                </Box>
              </Typography>
              <Stack direction="row" spacing={1} sx={{ flexShrink: 0 }}>
                <Button onClick={handleDecline} variant="outlined">
                  {t('reject')}
                </Button>
                <Button onClick={handleAccept} variant="contained">
                  {t('allow')}
                </Button>
              </Stack>
            </Stack>
          </Container>
        </Paper>
      </Fade>
    </TrapFocus>
  )
}
