import { Fragment } from 'react'
import { programme } from 'app/data/events'
import { useDictionary } from 'app/i18n/use-dictionary'
import { CalendarDates } from 'app/ui/misc/calendar-dates'
import { A } from 'app/ui/text/a'
import { H2 } from 'app/ui/text/heading'
import { P } from 'app/ui/text/p'

export const Programme = () => {
  const t = useDictionary('startpage')

  return programme.map((event) => (
    <Fragment key={event.title}>
      <H2>{t(event.title)}</H2>
      <CalendarDates {...event.date} size="medium" withIcon />
      <P>
        {t(event.text)} <A href={event.href}>{t(event.cta)}</A>
      </P>
    </Fragment>
  ))
}
