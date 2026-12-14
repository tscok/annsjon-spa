import Grid from '@mui/material/Grid'
import { MediaCard } from './media-card'
import { ProjectName } from 'app/data/projects'
import { useProjects } from 'app/hooks/use-projects'

export const ProjectsGrid = ({
  columns = 2,
  exclude,
  layout = 'page',
}: {
  columns?: number
  exclude?: ProjectName
  layout?: 'page' | 'section'
}) => {
  const projects = useProjects(exclude)
  const inPage = layout === 'page'
  const size = 12 / columns

  return (
    <Grid
      container
      columnSpacing={4}
      data-wide={inPage || undefined}
      rowSpacing={3}
    >
      {projects.map((project) => (
        <Grid
          key={project.id}
          size={inPage ? { sm: size, md: 12, lg: size } : { sm: size }}
        >
          <MediaCard {...project} horizontal={inPage ? 'md' : undefined} />
        </Grid>
      ))}
    </Grid>
  )
}
