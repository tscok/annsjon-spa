import {
  Directions,
  Events,
  EventsBanner,
  Guides,
  Hero,
  Projects,
} from './sections'

export const StartPage = () => (
  <>
    <Hero />
    <EventsBanner />
    <Projects />
    <Events />
    <Guides />
    <Directions />
  </>
)
