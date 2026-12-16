import { PropsWithChildren, ReactNode } from 'react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { plusgiro, swish } from 'app/data/payment'

const accounts = [
  { label: 'Swish', number: swish },
  { label: 'Plusgiro', number: plusgiro },
]

// Fills the empty column beside the text: (lg width − padding − text − gaps) / 2
// for the column, plus the gap before it.
const breakout = { lg: 'calc((1200px - 48px - 36rem - 96px) / -2 - 48px)' }

const padding = { xs: 3, sm: 4 }

export const PaymentPanel = ({ children }: PropsWithChildren) => (
  <Box
    sx={{
      border: 1,
      borderColor: 'divider',
      borderRadius: 2,
      mr: breakout,
      my: 4,
      overflow: 'hidden',
    }}
  >
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { sm: 'repeat(2, minmax(0, 1fr))' },
      }}
    >
      {children}
    </Box>
    <Box
      component="dl"
      sx={{
        display: 'grid',
        gridTemplateColumns: { sm: 'repeat(2, minmax(0, 1fr))' },
        m: 0,
        px: padding,
        py: 3,
        rowGap: 2,
        columnGap: 8,
      }}
    >
      {accounts.map(({ label, number }) => (
        <div key={label}>
          <Typography
            component="dt"
            sx={{ color: 'text.secondary' }}
            variant="body2"
          >
            {label}
          </Typography>
          <Typography
            component="dd"
            sx={{ color: 'primary.main', m: 0, whiteSpace: 'nowrap' }}
            variant="h2"
          >
            {number}
          </Typography>
        </div>
      ))}
    </Box>
  </Box>
)

export const PaymentOption = ({
  children,
  dark = false,
  footer,
}: PropsWithChildren<{ dark?: boolean; footer: ReactNode }>) => (
  <Box
    sx={{
      bgcolor: dark ? 'info.main' : 'sand.main',
      color: dark ? 'common.white' : 'text.primary',
      display: 'flex',
      flexDirection: 'column',
      p: padding,
    }}
  >
    <Box sx={{ flexGrow: 1 }}>{children}</Box>
    <Typography
      sx={{
        borderTop: 1,
        borderColor: dark ? 'rgba(255, 255, 255, 0.25)' : 'sand.dark',
        minHeight: { sm: 'calc(3.1em + 17px)' },
        mt: 2,
        pt: 2,
      }}
      variant="body2"
    >
      {footer}
    </Typography>
  </Box>
)

export const Fees = ({
  fees,
}: {
  fees: { amount: string; label: string }[]
}) => (
  <Box component="dl" sx={{ m: 0 }}>
    {fees.map(({ amount, label }) => (
      <Box
        key={label}
        sx={{
          alignItems: 'baseline',
          display: 'flex',
          justifyContent: 'space-between',
          py: 0.75,
        }}
      >
        <Typography component="dt">{label}</Typography>
        <Typography
          component="dd"
          sx={{ m: 0, whiteSpace: 'nowrap' }}
          variant="h1"
        >
          {amount}
        </Typography>
      </Box>
    ))}
  </Box>
)

// Hidden on phones, which can't scan their own screen.
export const SwishCode = ({ alt, label }: { alt: string; label: string }) => (
  <Box
    sx={{
      alignItems: { sm: 'flex-start', lg: 'center' },
      display: { xs: 'none', sm: 'flex' },
      flexDirection: { sm: 'column', lg: 'row' },
      gap: { sm: 1.5, lg: 2 },
    }}
  >
    <Box
      alt={alt}
      component="img"
      height={128}
      src="/images/swish-qr.png"
      sx={{ borderRadius: 1, display: 'block', flexShrink: 0 }}
      width={128}
    />
    <Typography variant="body2">{label}</Typography>
  </Box>
)

export const MerchPanel = ({
  alt,
  children,
}: PropsWithChildren<{ alt: string }>) => (
  <Box
    sx={{
      alignItems: 'center',
      bgcolor: 'sand.main',
      borderRadius: 2,
      display: 'grid',
      gridTemplateColumns: { lg: '31rem minmax(0, 1fr)' },
      mr: breakout,
      my: 4,
      overflow: 'hidden',
    }}
  >
    {/* The photo cuts off the top of one cap, so it sits flush with the edge. */}
    <Box
      alt={alt}
      component="img"
      height={954}
      src="/images/merch.webp"
      sx={{
        alignSelf: 'start',
        display: 'block',
        height: 'auto',
        pl: { lg: 2 },
        px: { xs: 1, sm: 4, lg: 0 },
        width: 1,
      }}
      width={1300}
    />
    <Box sx={{ p: padding, pt: { xs: 1, lg: 4 } }}>{children}</Box>
  </Box>
)
