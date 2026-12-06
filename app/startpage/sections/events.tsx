import List from '@mui/material/List'
import { events } from 'app/data/events'
import { useDictionary } from 'app/i18n/use-dictionary'
import { PageSection } from 'app/ui/layout/page-section'
import { EventItem, EventItemProps } from 'app/ui/misc/event-item'

export const Events = () => {
  const t = useDictionary('startpage')

  const startpageEvents: EventItemProps[] = [
    events.openHouse,
    events.survey,
    events.ringing,
  ].map((event) => ({ ...event, title: t(event.title) }))

  return (
    <PageSection title={t('events.title')}>
      <List
        dense
        sx={{
          display: 'grid',
          gap: { xs: 0, md: 2 },
          gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
          mx: -2,
        }}
      >
        {startpageEvents.map((event) => (
          <EventItem key={event.title} {...event} />
        ))}
      </List>
    </PageSection>
  )
}
