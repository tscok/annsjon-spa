import { ReactNode } from 'react'
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardActions from '@mui/material/CardActions'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import { alpha } from '@mui/material/styles'
import { VolunteerButton } from './volunteer-button'

type VolunteerCardProps = {
  children?: ReactNode
  title: string
}

export const VolunteerCard = ({ children, title }: VolunteerCardProps) => {
  return (
    <Box sx={{ my: 3 }}>
      <Card
        sx={{
          bgcolor: (theme) => alpha(theme.palette.primary.main, 0.1),
        }}
      >
        <CardContent
          sx={{ p: 2, pb: 0, '& p': (theme) => theme.typography.body1 }}
        >
          <Typography component="h2" variant="h5" sx={{ mb: 1 }}>
            {title}
          </Typography>
          {children}
        </CardContent>
        <CardActions sx={{ p: 2, pt: 1 }}>
          <VolunteerButton variant="contained" />
        </CardActions>
      </Card>
    </Box>
  )
}
