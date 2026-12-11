import { contentId } from '@/data/content-id'
import { interfaceId } from './interface-id'

export type Locale = 'en' | 'id'
export type Values = Record<string, string | number>

const indonesian = new Map(Object.entries({ ...contentId, ...interfaceId }))

export function translate(locale: Locale, message: string, values?: Values) {
  const localized = locale === 'id' ? indonesian.get(message) ?? message : message
  return values ? localized.replace(/\{(\w+)\}/g, (token, name: string) => String(values[name] ?? token)) : localized
}
