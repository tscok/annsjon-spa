import Grid from '@mui/material/Grid'
import { GuideName } from 'app/data/guides'
import { useGuides } from 'app/hooks/use-guides'
import { MediaCard } from './media-card'

export const GuidesGrid = ({
  exclude,
  layout = 'page',
}: {
  exclude?: GuideName
  layout?: 'page' | 'section'
}) => {
  const guides = useGuides(exclude)
  const inPage = layout === 'page'

  return (
    <Grid
      container
      columnSpacing={4}
      data-wide={inPage || undefined}
      rowSpacing={3}
    >
      {guides.map((guide) => (
        <Grid
          key={guide.id}
          size={inPage ? { sm: 6, md: 12, lg: 6 } : { sm: 6 }}
        >
          <MediaCard {...guide} horizontal={inPage ? 'md' : undefined} />
        </Grid>
      ))}
    </Grid>
  )
}
