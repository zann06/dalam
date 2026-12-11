import { ArrowRight } from 'lucide-react'
import { RouteLink } from '@/components/layout/RouteMotion'

export default function NotFound() {
  return (
    <main id="main" className="site-container content-page">
      <p className="eyebrow">404</p>
      <h1>Page not found.</h1>
      <p>The requested object or page isn’t in the atlas.</p>
      <RouteLink href="/universe/" className="button primary">Browse the universe <ArrowRight size={17} /></RouteLink>
    </main>
  )
}
