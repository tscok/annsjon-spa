import { PropsWithChildren } from 'react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { plusgiro, swish } from 'app/data/payment'

const accounts = [
  { label: 'Swish', number: swish },
  { label: 'Plusgiro', number: plusgiro },
]

type PaymentDetailsProps = PropsWithChildren<{
  qr?: { alt: string; caption: string }
}>

export const PaymentDetails = ({ children, qr }: PaymentDetailsProps) => (
  <Box
    sx={{
      alignItems: 'center',
      bgcolor: 'sand.light',
      border: 1,
      borderColor: 'sand.dark',
      borderRadius: 1,
      display: 'flex',
      gap: 4,
      justifyContent: 'space-between',
      my: 3,
      p: { xs: 2, sm: 3 },
    }}
  >
    <div>
      <Box
        component="dl"
        sx={{
          columnGap: 5,
          display: 'flex',
          flexWrap: 'wrap',
          m: 0,
          rowGap: 2,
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
              sx={{ m: 0, whiteSpace: 'nowrap' }}
              variant="h5"
            >
              {number}
            </Typography>
          </div>
        ))}
      </Box>
      <Typography component="div" sx={{ mt: 2, '& p': { m: 0 } }}>
        {children}
      </Typography>
    </div>
    {/* Hidden on phones, which can't scan their own screen. */}
    {qr && (
      <Box
        sx={{
          display: { xs: 'none', sm: 'block' },
          flexShrink: 0,
          textAlign: 'center',
          width: 160,
        }}
      >
        <Box
          alt={qr.alt}
          component="img"
          height={160}
          loading="lazy"
          src="/images/swish-qr.png"
          sx={{ display: 'block' }}
          width={160}
        />
        <Typography
          component="p"
          sx={{ lineHeight: 1.4, mt: 1 }}
          variant="caption"
        >
          {qr.caption}
        </Typography>
      </Box>
    )}
  </Box>
)
