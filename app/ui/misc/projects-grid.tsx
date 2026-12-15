import Grid from '@mui/material/Grid'
import { MediaCard } from './media-card'
import { ProjectName } from 'app/data/projects'
import { useProjects } from 'app/hooks/use-projects'
import { TextSize } from 'app/types'

export const ProjectsGrid = ({
  columns = 2,
  exclude,
  textSize,
}: {
  columns?: number
  exclude?: ProjectName
  textSize?: TextSize
}) => {
  const projects = useProjects(exclude)

  return (
    <Grid container columnSpacing={4} rowSpacing={3}>
      {projects.map((project) => (
        <Grid key={project.id} size={{ sm: 12 / columns }}>
          <MediaCard {...project} textSize={textSize} />
        </Grid>
      ))}
    </Grid>
  )
}
