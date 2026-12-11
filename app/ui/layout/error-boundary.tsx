import { isRouteErrorResponse, useRouteError } from 'react-router'
import Box from '@mui/material/Box'
import { useDictionary } from 'app/i18n/use-dictionary'
import { interpolate } from 'app/utils/interpolate'
import { PageContainer } from './page-container'
import { SiteLayout } from './site-layout'
import { H1, H2 } from '../text/heading'
import { P } from '../text/p'
import { A } from '../text/a'

export const ErrorBoundary = () => {
  const error = useRouteError()
  const t = useDictionary('errorBoundary')

  return (
    <SiteLayout>
      <PageContainer>
        <Box component="article" sx={{ gridColumnStart: 2 }}>
          <H1>
            {isRouteErrorResponse(error) ? String(error.status) : t('status')}
          </H1>
          <H2>{t('title')}</H2>
          <P>
            {interpolate(t('body'), {
              $1: <A href="mailto:webmaster@annsjon.org" />,
            })}
          </P>
          <A href="/">{t('link')}</A>
        </Box>
      </PageContainer>
    </SiteLayout>
  )
}
