import type { DefineLocaleMessage } from 'vue-i18n'
import type zhCN from './i18n/locales/zh-CN.json'

declare module 'vue-i18n' {
  export interface DefineLocaleMessage extends typeof zhCN {}
}
