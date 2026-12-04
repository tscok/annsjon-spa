import { PropsWithChildren } from 'react'
import { LocaleLink } from 'app/i18n/locale-link'
import { useLanguage } from 'app/i18n/use-language'
import Avatar from '@mui/material/Avatar'
import Link from '@mui/material/Link'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { Image } from '../image/image'
import { brand } from '../theme/fonts'

import logotype from 'app/assets/faf_logo.svg'

const size = { sm: 40, lg: 56 }

export const SiteTitle = ({ children }: PropsWithChildren) => {
  const { pathname } = useLanguage()

  // The start page has no page title of its own, so the site name is its h1.
  return (
    <Link
      aria-label="homepage link"
      aria-labelledby="site-title"
      component={LocaleLink}
      to="/"
      underline="none"
    >
      <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
        <Avatar
          sx={{ backgroundColor: 'transparent', width: size, height: size }}
        >
          <Image alt="FÅF logotype" src={logotype} />
        </Avatar>
        <Typography
          component={pathname === '/' ? 'h1' : 'span'}
          id="site-title"
          sx={{
            color: 'common.black',
            fontFamily: brand,
            fontSize: { xs: '1rem', sm: '1.2rem', lg: '1.5rem' },
            fontWeight: 400,
            letterSpacing: '-0.01562em',
            lineHeight: 1.167,
            userSelect: 'none',
          }}
        >
          {children}
        </Typography>
      </Stack>
    </Link>
  )
}
