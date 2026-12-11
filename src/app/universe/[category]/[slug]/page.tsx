import { LocalizedImage, T } from '@/components/layout/Locale'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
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
      <RouteLink href={`/universe/${category}/`} className="back-link"><ArrowLeft size={16} /> <T>{universes[model.category].name}</T></RouteLink>
      <section className="object-detail">
        <div>
          <p className="eyebrow"><T values={{ parts: model.components.length, layers: model.layers.length }}>{'{parts} COMPONENTS · {layers} LAYERS'}</T></p>
          <h1><T>{model.title}</T></h1>
          <p className="hero-description"><T>{model.summary}</T></p>
          <RouteLink href={`/explore/${model.id}/`} className="button primary featured-link"><T>Open explorer</T> <ArrowRight size={16} /></RouteLink>
        </div>
        <div className="object-visual" data-object={model.id} style={{ viewTransitionName: `object-${model.id}` }}>
          <LocalizedImage src={asset(model.thumbnail as `/${string}`)} alt="Cutaway illustration of {object}" subject={model.title} width={720} height={747} />
        </div>
      </section>
      <section className="section">
        <h2><T>Component layers</T></h2>
        <div className="mode-grid">
          {model.layers.map((layer) => <article key={layer.id}><h3><T>{layer.name}</T></h3>
            <ul>{model.components.filter((part) => part.layerId === layer.id).map((part) => <li key={part.id}><T>{part.name}</T></li>)}</ul>
          </article>)}
        </div>
      </section>
      {model.id === 'heart' && <section className="section">
        <h2><T>Learning reference</T></h2>
        <a className="back-link" href="https://openstax.org/books/anatomy-and-physiology-2e/pages/19-1-heart-anatomy">
          <T>Heart anatomy · OpenStax</T> <ArrowRight size={16} />
        </a>
      </section>}
    </main>
  )
}
