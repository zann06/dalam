import { T } from '@/components/layout/Locale'
import { ArrowUpRight, Flower2, Heart, Smartphone, Watch } from 'lucide-react'
import { universes, type CategoryId } from '@/data/universes'
import { RouteLink } from '@/components/layout/RouteMotion'

const icons = { human: Heart, technology: Smartphone, engineering: Watch, nature: Flower2 }

export function UniverseCard({ id }: { id: CategoryId }) {
  const Icon = icons[id]
  const { name, description } = universes[id]
  return (
    <RouteLink className="universe-card universe-link" href={`/universe/${id}/`}>
      <span><Icon size={24} aria-hidden="true" /><ArrowUpRight size={18} aria-hidden="true" /></span>
      <h3><T>{name}</T></h3><p><T>{description}</T></p>
    </RouteLink>
  )
}
