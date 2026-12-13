import {
  Directions,
  Events,
  EventsBanner,
  Guides,
  Hero,
  Projects,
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
    <Directions />
  </>
)
