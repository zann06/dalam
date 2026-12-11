import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import type { ModelDefinition } from '@/data/schema'
import { RouteLink } from '@/components/layout/RouteMotion'
import { asset } from '@/lib/assets'

export function ObjectCard({ model }: { model: ModelDefinition }) {
  return (
    <RouteLink href={`/universe/${model.category}/${model.id}/`} className="object-card">
      <div className="object-visual" style={{ viewTransitionName: `object-${model.id}` }}>
        <Image src={asset(model.thumbnail as `/${string}`)} alt="" width={720} height={747} />
      </div>
      <div className="object-card-body">
        <p className="eyebrow">{model.components.length} COMPONENTS</p>
        <h3>{model.title} <ArrowUpRight size={20} aria-hidden="true" /></h3>
        <p>{model.summary}</p>
      </div>
    </RouteLink>
  )
}
