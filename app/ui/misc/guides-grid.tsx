import Grid from '@mui/material/Grid'
import { GuideName } from 'app/data/guides'
import { useGuides } from 'app/hooks/use-guides'
import { MediaCard } from './media-card'
import { TextSize } from 'app/types'

export const GuidesGrid = ({
  exclude,
  textSize,
}: {
  exclude?: GuideName
  textSize?: TextSize
}) => {
  const guides = useGuides(exclude)

  return (
    <Grid container columnSpacing={4} rowSpacing={3}>
      {guides.map((guide) => (
        <Grid key={guide.id} size={{ sm: 6 }}>
          <MediaCard {...guide} textSize={textSize} />
        </Grid>
      ))}
    </Grid>
  )
}
