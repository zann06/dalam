import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getModel, modelParams } from '@/data/models'
import { routeMetadata } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export const generateStaticParams = modelParams

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const model = getModel((await params).slug)
  return model ? routeMetadata(`Explore ${model.title}`, model.summary, `/explore/${model.id}/`) : {}
}

export default async function ExplorePage({ params }: Props) {
  const model = getModel((await params).slug)
  if (!model) notFound()
  return null
}
