import {
  Directions,
  Events,
  EventsBanner,
  Guides,
  Hero,
  Projects,
  Support,
  Volunteer,
} from './sections'

export const StartPage = () => (
  <>
    <Hero />
    <EventsBanner />
    <Projects />
    <Events />
    <Volunteer />
    <Guides />
    <Support />
    <Directions />
  </>
)
