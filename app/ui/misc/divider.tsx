import MuiDivider from '@mui/material/Divider'
import Typography from '@mui/material/Typography'
import { PropsWithChildren } from 'react'

export const Divider = ({ children }: PropsWithChildren) => (
  <Hr>
    {children && (
      <Typography
        variant="caption"
        sx={{ color: 'GrayText', letterSpacing: '0.08em' }}
      >
        {children}
      </Typography>
    )}
  </Hr>
)

export const Hr = (props: PropsWithChildren) => (
  <MuiDivider {...props} sx={{ my: 4 }} />
)
