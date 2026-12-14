import { LocaleLink } from 'app/i18n/locale-link'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardActions from '@mui/material/CardActions'
import CardContent from '@mui/material/CardContent'
import CardMedia from '@mui/material/CardMedia'
import { Breakpoint, Theme } from '@mui/material/styles'
import Typography from '@mui/material/Typography'
import { MediaCardType } from 'app/types'

export function MediaCard({
  body,
  cta,
  horizontal,
  id,
  media,
  subtitle,
  title,
  to,
}: Omit<MediaCardType<string>, 'name'> & { horizontal?: Breakpoint }) {
  const whenHorizontal = (styles: object) => (theme: Theme) =>
    horizontal ? { [theme.breakpoints.only(horizontal)]: styles } : {}

  return (
    <Card
      variant="outlined"
      sx={[
        {
          display: 'flex',
          flex: 1,
          flexDirection: 'column',
          height: '100%',
        },
        whenHorizontal({ flexDirection: 'row' }),
      ]}
    >
      <CardMedia
        component="div"
        image={media.src}
        sx={[
          {
            backgroundPosition: media.position,
            height: media.height ?? 200,
          },
          whenHorizontal({ flexShrink: 0, height: 'auto', width: 220 }),
        ]}
      />
      <Box sx={{ display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
        <CardContent sx={{ flexGrow: 1 }}>
          <Box
            sx={{
              alignItems: 'baseline',
              columnGap: 2,
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              rowGap: 0.5,
            }}
          >
            <Typography component="h3" id={id} variant="h5">
              {title}
            </Typography>
            {subtitle && (
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                {subtitle}
              </Typography>
            )}
          </Box>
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
      </Box>
    </Card>
  )
}
