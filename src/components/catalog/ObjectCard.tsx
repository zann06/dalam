import { T } from '@/components/layout/Locale'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import type { ModelDefinition } from '@/data/schema'
import { RouteLink } from '@/components/layout/RouteMotion'
import { asset } from '@/lib/assets'

export function ObjectCard({ model }: { model: ModelDefinition }) {
  return (
    <RouteLink href={`/universe/${model.category}/${model.id}/`} className="object-card">
      <div className="object-visual" data-object={model.id} style={{ viewTransitionName: `object-${model.id}` }}>
        <Image src={asset(model.thumbnail as `/${string}`)} alt="" width={720} height={747} />
      </div>
      <div className="object-card-body">
        <p className="eyebrow"><T values={{ count: model.components.length }}>{'{count} COMPONENTS'}</T></p>
        <h3><T>{model.title}</T> <ArrowUpRight size={20} aria-hidden="true" /></h3>
        <p><T>{model.summary}</T></p>
      </div>
    </RouteLink>
  )
}
