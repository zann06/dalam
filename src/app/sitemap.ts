import type { MetadataRoute } from 'next'
import { models } from '@/data/models'
import { categoryIds } from '@/data/universes'
import { asset } from '@/lib/assets'
import { siteUrl } from '@/lib/seo'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    '/', '/about/', '/universe/',
    ...categoryIds.map((category) => `/universe/${category}/`),
    ...models.flatMap(({ category, id }) => [
      `/universe/${category}/${id}/`, `/explore/${id}/`, `/learn/${id}/`, `/challenge/${id}/`,
    ]),
  ] as `/${string}`[]
  return pages.map((path) => ({ url: new URL(asset(path), siteUrl).href }))
}
