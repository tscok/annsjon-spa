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

export const StartPage = () => (
  <>
    <Hero />
    <EventsBanner />
    <Projects />
    <Events />
    <Volunteer />
    <Membership />
    <Guides />
    <Gift />
    <Directions />
  </>
)
