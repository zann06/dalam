import { notFound } from 'next/navigation'
import { getModel, modelParams } from '@/data/models'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export const generateStaticParams = modelParams

export async function generateMetadata({ params }: Props) {
  const model = getModel((await params).slug)
  return model ? { title: `Challenge · ${model.title}`, description: model.summary } : {}
}

export default async function ChallengePage({ params }: Props) {
  if (!getModel((await params).slug)) notFound()
  return null
}
