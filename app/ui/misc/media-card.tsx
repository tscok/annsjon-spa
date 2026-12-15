import { LocaleLink } from 'app/i18n/locale-link'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardActions from '@mui/material/CardActions'
import CardContent from '@mui/material/CardContent'
import CardMedia from '@mui/material/CardMedia'
import Typography from '@mui/material/Typography'
import { MediaCardType, TextSize } from 'app/types'

type MediaCardProps = Omit<MediaCardType<string>, 'name'> & {
  textSize?: TextSize
}

export function MediaCard({
  body,
  cta,
  id,
  media,
  subtitle,
  textSize = 'small',
  title,
  to,
}: MediaCardProps) {
  const bodyVariant = textSize === 'small' ? 'body2' : 'body1'
  const subtitleVariant = textSize === 'small' ? 'caption' : 'body2'
  return (
    <Card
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
          <Typography
            component="p"
            variant={subtitleVariant}
            sx={{ color: 'text.secondary', mt: 0.5 }}
          >
            {subtitle}
          </Typography>
        )}
        <Typography component="p" variant={bodyVariant} sx={{ mt: 2 }}>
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
