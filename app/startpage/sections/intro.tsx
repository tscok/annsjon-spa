import Box from '@mui/material/Box'
import Grid from '@mui/material/Grid'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import { events } from 'app/data/events'
import { useDictionary } from 'app/i18n/use-dictionary'
import { PageSection } from 'app/ui/layout/page-section'
import { EventItem, EventItemProps } from 'app/ui/misc/event-item'
import { H5 } from 'app/ui/text/heading'
import { MdxContent, MdxGlob, lazyMdx } from 'app/libs/mdx'

const mdx = lazyMdx(import.meta.glob('./mdx/**/*.mdx') as MdxGlob)

export const Intro = () => {
  const t = useDictionary('startpage')

  const startpageEvents: EventItemProps[] = [
    events.openHouse,
    events.survey,
    events.ringing,
  ].map((event) => ({ ...event, title: t(event.title) }))

  return (
    <PageSection>
      <Grid container columnSpacing={6} rowSpacing={3}>
        <Grid size={{ xs: 12, sm: 10, md: 6 }}>
          <Box sx={{ px: { sm: 0, md: 3 } }}>
            <MdxContent files={mdx} path="./mdx/intro" />
          </Box>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <List
            dense
            sx={{
              borderLeftStyle: 'solid',
              borderLeftColor: 'divider',
              borderLeftWidth: { xs: 0, md: '1px' },
              flex: 1,
            }}
            subheader={
              <ListItem>
                <H5>{t('events.title')}</H5>
              </ListItem>
            }
          >
            {startpageEvents.map((event) => (
              <EventItem key={event.title} {...event} />
            ))}
          </List>
        </Grid>
      </Grid>
    </PageSection>
  )
}
