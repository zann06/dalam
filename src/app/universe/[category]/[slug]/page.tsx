import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { RouteLink } from '@/components/layout/RouteMotion'
import { getModel, models } from '@/data/models'
import { universes } from '@/data/universes'
import { asset } from '@/lib/assets'
import { routeMetadata } from '@/lib/seo'

type Props = { params: Promise<{ category: string; slug: string }> }
export const dynamicParams = false
export function generateStaticParams() { return models.map(({ id, category }) => ({ category, slug: id })) }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, slug } = await params
  const model = getModel(slug)
  return model?.category === category ? routeMetadata(model.title, model.summary, `/universe/${category}/${slug}/`) : {}
}

export default async function ObjectPage({ params }: Props) {
  const { category, slug } = await params
  const model = getModel(slug)
  if (!model || model.category !== category) notFound()

  return (
    <main id="main" className="site-container catalog-page">
      <RouteLink href={`/universe/${category}/`} className="back-link"><ArrowLeft size={16} /> {universes[model.category].name}</RouteLink>
      <section className="object-detail">
        <div>
          <p className="eyebrow">{model.components.length} COMPONENTS · {model.layers.length} LAYERS</p>
          <h1>{model.title}</h1>
          <p className="hero-description">{model.summary}</p>
          <RouteLink href={`/explore/${model.id}/`} className="button primary featured-link">Open explorer <ArrowRight size={16} /></RouteLink>
        </div>
        <div className="object-visual" style={{ viewTransitionName: `object-${model.id}` }}>
          <Image src={asset(model.thumbnail as `/${string}`)} alt={`Cutaway illustration of ${model.title}`} width={720} height={747} />
        </div>
      </section>
      <section className="section">
        <h2>Component layers</h2>
        <div className="mode-grid">
          {model.layers.map((layer) => <article key={layer.id}><h3>{layer.name}</h3>
            <ul>{model.components.filter((part) => part.layerId === layer.id).map((part) => <li key={part.id}>{part.name}</li>)}</ul>
          </article>)}
        </div>
      </section>
    </main>
  )
}
