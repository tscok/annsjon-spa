import { useSyncExternalStore } from 'react'
import { today } from 'app/utils/dates'

const subscribe = () => () => {}

// Pre-rendered pages show the build day, so hydration renders that day too
// before switching to the visitor's.
const getBuildDay = () => __BUILD_DAY__

export const useToday = () =>
  useSyncExternalStore(subscribe, today, getBuildDay)
