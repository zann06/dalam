import { RouteLink as Link } from './RouteMotion'
import { Wordmark } from '@/components/brand/Wordmark'

export function Header() {
  return (
    <header className="site-header">
      <div className="site-container header-content">
        <Link href="/" className="home-logo" aria-label="DALAM home"><Wordmark size={120} /></Link>
        <nav aria-label="Main navigation">
          <Link href="/universe/">Universe</Link>
          <Link href="/#how-it-works">How it works</Link>
          <Link href="/about">About</Link>
        </nav>
      </div>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-container footer-content">
        <Link href="/" aria-label="DALAM home"><Wordmark size={128} /></Link>
        <p>Everything has a story inside.</p>
        <nav aria-label="Footer"><Link href="/universe/">Universe</Link><Link href="/about/">About &amp; credits</Link></nav>
      </div>
    </footer>
  )
}
