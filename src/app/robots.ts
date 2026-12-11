import type { MetadataRoute } from 'next'
import { asset } from '@/lib/assets'
import { siteUrl } from '@/lib/seo'

export const dynamic = 'force-static'

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/' }, sitemap: new URL(asset('/sitemap.xml'), siteUrl).href }
}
