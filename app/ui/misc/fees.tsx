import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

type Fee = { amount: string; label: string }

export const Fees = ({ fees }: { fees: Fee[] }) => (
  <Box
    component="dl"
    sx={{
      display: 'grid',
      gap: 2,
      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
      my: 3,
    }}
  >
    {fees.map(({ amount, label }) => (
      <Box
        key={label}
        sx={{
          borderTop: 3,
          borderTopColor: 'primary.main',
          display: 'flex',
          flexDirection: 'column',
          pt: 1.5,
        }}
      >
        <Typography
          component="dt"
          sx={{ color: 'text.secondary' }}
          variant="body2"
        >
          {label}
        </Typography>
        <Typography
          component="dd"
          sx={{ fontSize: { xs: '2rem', sm: '2.5rem' }, m: 0 }}
          variant="h1"
        >
          {amount}
        </Typography>
      </Box>
    ))}
  </Box>
)
