import {
  Directions,
  Events,
  EventsBanner,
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
    <Directions />
  </>
)
