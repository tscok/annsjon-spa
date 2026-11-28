import sv from './dicts/sv.json'

// sv.json is the source of truth for translation keys.
// en.json is checked against it in provider.tsx.
export type Dictionary = typeof sv

export type TranslateFn<T> = <K extends keyof T>(key: K) => T[K] | K

export type I18nKey<N extends keyof Dictionary> = keyof Dictionary[N]
