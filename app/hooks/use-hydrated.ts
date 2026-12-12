import { useSyncExternalStore } from 'react'

const subscribe = () => () => {}

// false while a page is pre-rendered and hydrated, true once React runs it
export const useHydrated = () =>
  useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  )
