import { PropsWithChildren } from 'react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { useDictionary } from 'app/i18n/use-dictionary'

// The colours of Swish's own QR card (swish-QR-small.png). White text needs
// the green end: on the yellow it is unreadable, so on desktop the yellow
// sits behind the QR code and on tablets, without it, only the green is used.
const gradient = {
  xs: 'linear-gradient(135deg, #06a03c, #008a34)',
  md: 'linear-gradient(90deg, #c3d302, #45b128 35%, #06a03c 60%, #008a34)',
}

export const SwishBanner = ({
  children,
  number,
}: PropsWithChildren<{ number: string }>) => {
  const t = useDictionary('site')

  return (
    <Box
      sx={{
        alignItems: 'center',
        background: gradient,
        borderRadius: 2,
        color: 'common.white',
        display: { xs: 'none', sm: 'flex' },
        gap: 4,
        my: 4,
        p: { xs: 3, sm: 4, md: 1.5 },
      }}
    >
      <Box
        alt={t('swish.alt')}
        component="img"
        src="/images/swish-qr-open.png"
        sx={{
          bgcolor: 'common.white',
          borderRadius: 2,
          display: { xs: 'none', md: 'block' },
          flexShrink: 0,
          width: 160,
        }}
      />
      <Typography
        component="p"
        sx={{ fontSize: '1.375rem', fontWeight: 700, lineHeight: 1.3 }}
      >
        {children}{' '}
        <Box
          component="span"
          sx={{ display: { md: 'block' }, whiteSpace: 'nowrap' }}
        >
          {number}
        </Box>
      </Typography>
    </Box>
  )
}
