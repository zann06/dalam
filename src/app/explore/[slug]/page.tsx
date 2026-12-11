import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Explorer } from '@/components/explorer/Explorer'
import { getModel, modelParams } from '@/data/models'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export const generateStaticParams = modelParams

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const model = getModel((await params).slug)
  return model ? { title: `Explore ${model.title}`, description: model.summary } : {}
}

export default async function ExplorePage({ params }: Props) {
  const model = getModel((await params).slug)
  if (!model) notFound()
  return <Explorer key={model.id} model={model} />
}
