import { UniverseCard } from '@/components/catalog/UniverseCard'
import { ObjectCard } from '@/components/catalog/ObjectCard'
import { models } from '@/data/models'
import { categoryIds } from '@/data/universes'
import { routeMetadata } from '@/lib/seo'

export const metadata = routeMetadata('Universe', 'Explore Human, Technology, Engineering, and Nature in the DALAM atlas.', '/universe/')

export default function UniversePage() {
  return (
    <main id="main" className="site-container catalog-page">
      <p className="eyebrow">THE ATLAS</p>
      <h1>Explore the universe.</h1>
      <p className="hero-description">Choose a category or go straight to an object.</p>
      <div className="universe-grid">{categoryIds.map((id) => <UniverseCard key={id} id={id} />)}</div>
      <section className="section catalog-section">
        <h2>Objects</h2>
        <div className="object-grid">{models.map((model) => <ObjectCard model={model} key={model.id} />)}</div>
      </section>
    </main>
  )
}
