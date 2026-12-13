import { useDictionary } from 'app/i18n/use-dictionary'
import { projects, ProjectName } from 'app/data/projects'
import { MediaCardType } from 'app/types'

export function useProjects(
  excludeName?: ProjectName,
): MediaCardType<ProjectName>[] {
  const t = useDictionary('startpage')

  return projects
    .filter(({ name }) => name !== excludeName)
    .map((project) => ({
      ...project,
      body: t(project.body as keyof typeof t),
      cta: t('project.cta'),
      title: t(project.title as keyof typeof t),
    }))
}
