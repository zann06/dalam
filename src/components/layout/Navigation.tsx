'use client'

import { LanguageToggle, useTranslation } from '@/components/layout/Locale'
import { RouteLink as Link } from './RouteMotion'
import { Wordmark } from '@/components/brand/Wordmark'

export function Header() {
  const t = useTranslation()
  return (
    <header className="site-header">
      <div className="site-container header-content">
        <Link href="/" className="home-logo" aria-label={t('DALAM home')}><Wordmark size={120} /></Link>
        <div className="header-tools">
          <nav aria-label={t('Main navigation')}>
            <Link href="/universe/">{t('Universe')}</Link>
            <Link href="/#how-it-works">{t('How it works')}</Link>
            <Link href="/about">{t('About')}</Link>
          </nav>
          <LanguageToggle />
        </div>
      </div>
    </header>
  )
}

export function Footer() {
  const t = useTranslation()
  return (
    <footer className="site-footer">
      <div className="site-container footer-content">
        <Link href="/" aria-label={t('DALAM home')}><Wordmark size={128} /></Link>
        <p>{t('Everything has a story inside.')}</p>
        <nav aria-label={t('Footer')}><Link href="/universe/">{t('Universe')}</Link><Link href="/about/">{t('About & credits')}</Link></nav>
      </div>
    </footer>
  )
}
