import type { MetadataRoute } from 'next'
import { asset } from '@/lib/assets'

export const dynamic = 'force-static'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'DALAM', short_name: 'DALAM',
    description: 'Explore the structures, systems, and hidden layers behind everything around you.',
    id: asset('/'), start_url: asset('/'), scope: asset('/'), display: 'standalone',
    background_color: '#101216', theme_color: '#101216',
    icons: [
      { src: asset('/icon.svg'), sizes: 'any', type: 'image/svg+xml' },
      { src: asset('/apple-touch-icon.png'), sizes: '180x180', type: 'image/png' },
    ],
  }
}
