import MuiDivider from '@mui/material/Divider'
import { PropsWithChildren } from 'react'

export const Hr = (props: PropsWithChildren) => (
  <MuiDivider {...props} sx={{ my: 4 }} />
)
