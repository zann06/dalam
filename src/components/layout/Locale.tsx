'use client'

import { useEffect, useSyncExternalStore } from 'react'
import Image, { type ImageProps } from 'next/image'
import { translate, type Locale, type Values } from '@/lib/i18n'

const storageKey = 'dalam:locale'
const changeEvent = 'dalam:locale-changed'
let fallback: Locale = 'en'

function subscribe(notify: () => void) {
  window.addEventListener(changeEvent, notify)
  window.addEventListener('storage', notify)
  return () => {
    window.removeEventListener(changeEvent, notify)
    window.removeEventListener('storage', notify)
  }
}

function snapshot(): Locale {
  try {
    const stored = localStorage.getItem(storageKey)
    if (stored === 'id' || stored === 'en') return stored
  } catch {}
  return fallback
}

function setLocale(locale: Locale) {
  fallback = locale
  try { localStorage.setItem(storageKey, locale) } catch {}
  window.dispatchEvent(new Event(changeEvent))
}

const serverLocale = () => 'en' as const
export function useLocale() { return useSyncExternalStore(subscribe, snapshot, serverLocale) }

export function useTranslation() {
  const locale = useLocale()
  return (message: string, values?: Values) => translate(locale, message, values)
}

export function T({ children, values }: { children: string; values?: Values }) {
  return useTranslation()(children, values)
}

export function DocumentLanguage() {
  const locale = useLocale()
  useEffect(() => { document.documentElement.lang = locale }, [locale])
  return null
}

export function LanguageToggle() {
  const locale = useLocale()
  return <div className="language-toggle" role="group" aria-label={translate(locale, 'Language')}>
    <button type="button" lang="id" aria-label="Bahasa Indonesia" aria-pressed={locale === 'id'} onClick={() => setLocale('id')}>ID</button>
    <button type="button" lang="en" aria-label="English" aria-pressed={locale === 'en'} onClick={() => setLocale('en')}>EN</button>
  </div>
}

export function LocalizedImage({ alt, subject, ...props }: ImageProps & { subject?: string }) {
  const t = useTranslation()
  return <Image {...props} alt={t(alt, subject ? { object: t(subject) } : undefined)} />
}
