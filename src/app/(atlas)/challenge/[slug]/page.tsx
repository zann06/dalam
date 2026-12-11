import { notFound } from 'next/navigation'
import { getModel, modelParams } from '@/data/models'
import { routeMetadata } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export const generateStaticParams = modelParams

export async function generateMetadata({ params }: Props) {
  const model = getModel((await params).slug)
  return model ? routeMetadata(`Challenge · ${model.title}`, `Test your knowledge of ${model.title} and its components.`, `/challenge/${model.id}/`) : {}
}

export default async function ChallengePage({ params }: Props) {
  if (!getModel((await params).slug)) notFound()
  return null
}
