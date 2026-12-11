import { T } from '@/components/layout/Locale'
import { ArrowRight } from 'lucide-react'
import { RouteLink } from '@/components/layout/RouteMotion'

export default function NotFound() {
  return (
    <main id="main" className="site-container content-page">
      <p className="eyebrow">404</p>
      <h1><T>Page not found.</T></h1>
      <p><T>The requested object or page isn’t in the atlas.</T></p>
      <RouteLink href="/universe/" className="button primary"><T>Browse the universe</T> <ArrowRight size={17} /></RouteLink>
    </main>
  )
}
