import { T } from '@/components/layout/Locale'
import { Mark } from '@/components/brand/Mark'
import { Wordmark } from '@/components/brand/Wordmark'
import { models } from '@/data/models'
import { routeMetadata } from '@/lib/seo'

export const metadata = routeMetadata('About', 'About DALAM, its explorer, its door-shaped wordmark, and asset credits.', '/about/')

export default function About() {
  return (
    <main id="main" className="site-container content-page">
      <h1><T>About DALAM</T></h1>
      <p className="hero-description"><T>Everything has a story inside.</T></p>
      <p><T>DALAM is an interactive atlas for exploring how the objects around us fit together and work.</T></p>
      <section className="section">
        <h2><T>The DALAM identity</T></h2>
        <p><T>The lowercase “l” opens like a door. A figure steps through it in the intro and becomes part of the wordmark.</T></p>
        <div className="brand-samples">
          <div><Wordmark size={250} /></div>
          <div className="brand-sample-dark"><Wordmark size={250} /></div>
          <div><Mark size={48} /></div>
        </div>
      </section>
      <section className="section">
        <h2><T>Artwork and fonts</T></h2>
        <p><T>The mechanical watch cutaway is an original DALAM illustration. Space Grotesk, Inter, and IBM Plex Mono are distributed under the SIL Open Font License.</T></p>
      </section>
      <section className="section">
        <h2><T>Model credits</T></h2>
        <div className="credit-list">
          {models.map((model) => <article key={model.id}>
            <h3><T>{model.title}</T></h3>
            {!model.assetUrl && <p className="eyebrow"><T>Prototype model</T></p>}
            {model.assetCredits.map((credit) => <p key={credit.source}>
              <T>{credit.attribution}</T>{' '}
              {credit.licenseUrl ? <a href={credit.licenseUrl}>{credit.license}</a> : <T>{credit.license}</T>}.
              {credit.url && <> <a href={credit.url}><T>Asset source</T></a>.</>}
            </p>)}
          </article>)}
        </div>
      </section>
    </main>
  )
}
