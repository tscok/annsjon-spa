import {
  Directions,
  Events,
  EventsBanner,
  Gift,
  Guides,
  Hero,
  Membership,
  Projects,
  Volunteer,
} from './sections'
import { useLanguage } from 'app/i18n/use-language'

export const StartPage = () => {
  const { language } = useLanguage()

  return (
    <>
      <Hero />
      <EventsBanner />
      <Projects />
      <Events />
      <Volunteer />
      <Membership />
      <Guides />
      {/* Swish and plusgiro only work from Sweden */}
      {language.locale === 'sv' && <Gift />}
      <Directions />
    </>
  )
}
