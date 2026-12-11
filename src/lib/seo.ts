import type { Metadata } from 'next'
import { asset } from './assets'

export const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://dalam.example')
const brandTitle = 'DALAM — Everything has a story inside'
const socialImage = [{ url: asset('/og.png'), width: 1200, height: 630, alt: 'DALAM wordmark on an Obsidian background' }]

export function routeMetadata(title: string, description: string, path: `/${string}`): Metadata {
  const url = asset(path)
  const socialTitle = path === '/' ? brandTitle : `${title} | DALAM`
  return {
    title: path === '/' ? { absolute: brandTitle } : title,
    description,
    alternates: { canonical: url },
    openGraph: { type: 'website', siteName: 'DALAM', url, title: socialTitle, description, images: socialImage },
    twitter: { card: 'summary_large_image', title: socialTitle, description, images: [asset('/og.png')] },
  }
}
