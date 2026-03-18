import type zhCN from '~~/i18n/locales/zh-CN.json'

/** Recursively extract dot-notation keys from locale schema */
type NestedKeyOf<O> = {
  [K in keyof O]: K extends string
    ? O[K] extends Record<string, unknown>
      ? `${K}` | `${K}.${NestedKeyOf<O[K]>}`
      : K
    : never
}[keyof O] extends infer D
  ? Extract<D, string>
  : never

/** All valid i18n translation keys - use for meaningKey in data */
export type I18nKey = NestedKeyOf<typeof zhCN>
