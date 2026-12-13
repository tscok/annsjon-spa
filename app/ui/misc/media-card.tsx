import { LocaleLink } from 'app/i18n/locale-link'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardMedia from '@mui/material/CardMedia'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import ArrowIcon from '@mui/icons-material/ArrowForwardSharp'
import MonthIcon from '@mui/icons-material/CalendarMonthSharp'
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
      aria-labelledby={id}
      component={LocaleLink}
      elevation={0}
      square
      sx={{
        display: 'flex',
        flex: 1,
        flexDirection: 'column',
        height: '100%',
        textDecoration: 'none',
        '@media (hover: hover)': {
          '&:hover h3': { textDecoration: 'underline' },
          '&:hover .media-card-arrow': { transform: 'translateX(4px)' },
        },
      }}
      to={to}
    >
      <CardMedia
        component="div"
        image={media.src}
        sx={{
          backgroundPosition: media.position,
          height: media.height ?? 200,
        }}
      />
      <CardContent
        sx={{ display: 'flex', flexDirection: 'column', flexGrow: 1, px: 0 }}
      >
        <Typography component="h3" id={id} variant="h5">
          {title}
        </Typography>
        {subtitle && (
          <Stack direction="row" spacing={0.5} sx={{ mt: 0.5 }}>
            <MonthIcon sx={{ fontSize: 22, color: 'text.secondary' }} />
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              {subtitle}
            </Typography>
          </Stack>
        )}
        <Typography component="p" sx={{ mt: 2 }}>
          {body}
        </Typography>
        {cta && (
          <Typography
            component="span"
            variant="button"
            sx={{
              alignItems: 'center',
              color: 'primary.main',
              display: 'flex',
              gap: 0.5,
              mt: 'auto',
              pt: 2,
            }}
          >
            {cta}
            <ArrowIcon
              className="media-card-arrow"
              fontSize="small"
              sx={{ transition: 'transform 150ms' }}
            />
          </Typography>
        )}
      </CardContent>
    </Card>
  )
}
