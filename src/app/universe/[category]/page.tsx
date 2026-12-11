import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { RouteLink } from '@/components/layout/RouteMotion'
import { ObjectCard } from '@/components/catalog/ObjectCard'
import { models } from '@/data/models'
import { categoryIds, isCategory, universes } from '@/data/universes'

type Props = { params: Promise<{ category: string }> }
export const dynamicParams = false
export function generateStaticParams() { return categoryIds.map((category) => ({ category })) }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params
  return isCategory(category) ? { title: universes[category].name, description: universes[category].detail } : {}
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params
  if (!isCategory(category)) notFound()
  const universe = universes[category]
  const objects = models.filter((model) => model.category === category)
  return (
    <main id="main" className="site-container catalog-page">
      <RouteLink href="/universe/" className="back-link"><ArrowLeft size={16} /> All universes</RouteLink>
      <h1>{universe.name}</h1>
      <p className="hero-description">{universe.detail}</p>
      {objects.length > 0 ? (
        <div className="object-grid">{objects.map((model) => <ObjectCard key={model.id} model={model} />)}</div>
      ) : <p className="catalog-empty">Objects for {universe.name} are coming soon.</p>}
    </main>
  )
}
