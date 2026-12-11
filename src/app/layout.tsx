import { DocumentLanguage, T } from '@/components/layout/Locale'
import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { Header, Footer } from '@/components/layout/Navigation'
import { RouteMotion } from '@/components/layout/RouteMotion'
import { asset } from '@/lib/assets'
import { motionEase, reducedSeconds, routeSeconds } from '@/lib/motion'
import { routeMetadata, siteUrl } from '@/lib/seo'
import '@/styles/globals.css'
import '@/styles/intro.css'
import '@/styles/explorer.css'

const heading = localFont({ src: '../styles/fonts/space.woff2', variable: '--font-heading', weight: '300 700', display: 'swap' })
const body = localFont({ src: '../styles/fonts/inter.woff2', variable: '--font-body', weight: '100 900', display: 'swap' })
const mono = localFont({ src: '../styles/fonts/mono.woff2', variable: '--font-mono', weight: '400', display: 'swap' })

export const metadata: Metadata = {
  ...routeMetadata('DALAM', 'Explore the structures, systems, and hidden layers behind everything around you.', '/'),
  title: { default: 'DALAM — Everything has a story inside', template: '%s | DALAM' },
  metadataBase: siteUrl,
  icons: {
    icon: [{ url: asset('/favicon.ico'), sizes: '16x16 32x32 48x48' }, { url: asset('/icon.svg'), type: 'image/svg+xml' }],
    apple: asset('/apple-touch-icon.png'),
  },
}
export const viewport: Viewport = { themeColor: '#f8f8f7', colorScheme: 'light' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable} ${mono.variable}`}
      style={{ '--route-time': `${routeSeconds}s`, '--reduced-time': `${reducedSeconds}s`, '--motion-ease': `cubic-bezier(${motionEase.join(',')})` } as React.CSSProperties}>
      <body>
        <DocumentLanguage />
        <a href="#main" className="skip-link"><T>Skip to content</T></a>
        <Header />
        <RouteMotion>{children}</RouteMotion>
        <Footer />
      </body>
    </html>
  )
}
