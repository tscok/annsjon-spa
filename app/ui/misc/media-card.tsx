import { LocaleLink } from 'app/i18n/locale-link'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardMedia from '@mui/material/CardMedia'
import Typography from '@mui/material/Typography'
import { MediaCardType } from 'app/types'

export function MediaCard<T extends string>({
  body,
  id,
  media,
  title,
  to,
}: MediaCardType<T>) {
  return (
    <Card
      aria-labelledby={id}
      component={LocaleLink}
      elevation={0}
      square
      sx={{
        flex: 1,
        textDecoration: 'none',
        '@media (hover: hover)': {
          '&:hover h3': { textDecoration: 'underline' },
        },
      }}
      to={to}
    >
      <CardMedia
        component="div"
        image={media.src}
        sx={{
          backgroundPosition: media.position,
          height: media.height ?? 150,
        }}
      />
      <CardContent sx={{ px: 0 }}>
        <Typography component="h3" id={id} variant="h5">
          {title}
        </Typography>
        <Typography component="p" sx={{ mt: 2 }}>
          {body}
        </Typography>
      </CardContent>
    </Card>
  )
}
