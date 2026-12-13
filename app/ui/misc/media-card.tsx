import { LocaleLink } from 'app/i18n/locale-link'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardActions from '@mui/material/CardActions'
import CardContent from '@mui/material/CardContent'
import CardMedia from '@mui/material/CardMedia'
import Typography from '@mui/material/Typography'
import { MediaCardType } from 'app/types'

export function MediaCard({
  body,
  cta,
  id,
  media,
  subtitle,
  title,
  to,
}: Omit<MediaCardType<string>, 'name'>) {
  return (
    <Card
      square
      variant="outlined"
      sx={{
        display: 'flex',
        flex: 1,
        flexDirection: 'column',
        height: '100%',
      }}
    >
      <CardMedia
        component="div"
        image={media.src}
        sx={{
          backgroundPosition: media.position,
          height: media.height ?? 200,
        }}
      />
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography component="h3" id={id} variant="h5">
          {title}
        </Typography>
        {subtitle && (
          <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
            {subtitle}
          </Typography>
        )}
        <Typography component="p" sx={{ mt: 2 }}>
          {body}
        </Typography>
      </CardContent>
      {cta && (
        <CardActions sx={{ px: 1, pb: 1, pt: 0 }}>
          <Button aria-describedby={id} component={LocaleLink} to={to}>
            {cta}
          </Button>
        </CardActions>
      )}
    </Card>
  )
}
