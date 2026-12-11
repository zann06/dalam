import { T } from '@/components/layout/Locale'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { RouteLink } from '@/components/layout/RouteMotion'
import { ObjectCard } from '@/components/catalog/ObjectCard'
import { models } from '@/data/models'
import { categoryIds, isCategory, universes } from '@/data/universes'
import { routeMetadata } from '@/lib/seo'

type Props = { params: Promise<{ category: string }> }
export const dynamicParams = false
export function generateStaticParams() { return categoryIds.map((category) => ({ category })) }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params
  return isCategory(category) ? routeMetadata(universes[category].name, universes[category].detail, `/universe/${category}/`) : {}
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params
  if (!isCategory(category)) notFound()
  const universe = universes[category]
  const objects = models.filter((model) => model.category === category)
  return (
    <main id="main" className="site-container catalog-page">
      <RouteLink href="/universe/" className="back-link"><ArrowLeft size={16} /> <T>All universes</T></RouteLink>
      <h1><T>{universe.name}</T></h1>
      <p className="hero-description"><T>{universe.detail}</T></p>
      {objects.length > 0 ? (
        <div className="object-grid">{objects.map((model) => <ObjectCard key={model.id} model={model} />)}</div>
      ) : <p className="catalog-empty"><T values={{ category: universe.name }}>{'Objects for {category} are coming soon.'}</T></p>}
    </main>
  )
}
