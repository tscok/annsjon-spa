import { PropsWithChildren } from 'react'
import { LocaleLink } from 'app/i18n/locale-link'
import Avatar from '@mui/material/Avatar'
import Link from '@mui/material/Link'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { Image } from '../image/image'

import logotype from 'app/assets/faf_logo.svg'

const size = { sm: 40, lg: 56 }

export const SiteTitle = ({ children }: PropsWithChildren) => (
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
        id="site-title"
        sx={{
          color: 'common.black',
          userSelect: 'none',
          fontSize: { xs: '1rem', sm: '1.2rem', lg: '1.5rem' },
        }}
        variant="h1"
      >
        {children}
      </Typography>
    </Stack>
  </Link>
)
