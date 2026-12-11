import { Mark } from '@/components/brand/Mark'
import { Wordmark } from '@/components/brand/Wordmark'
import { models } from '@/data/models'
import { routeMetadata } from '@/lib/seo'

export const metadata = routeMetadata('About', 'About DALAM, its explorer, its sliced typographic identity, and asset credits.', '/about/')

export default function About() {
  return (
    <main id="main" className="site-container content-page">
      <h1>About DALAM</h1>
      <p className="hero-description">Everything has a story inside.</p>
      <p>DALAM is an interactive atlas for exploring how the objects around us fit together and work.</p>
      <section className="section">
        <h2>The DALAM identity</h2>
        <p>A horizontal cut in the Space Grotesk outlines shifts the upper half of each letter. The same cut appears in the compact D.</p>
        <div className="brand-samples">
          <div><Wordmark size={250} variant="copper" /></div>
          <div className="brand-sample-light"><Wordmark size={250} variant="obsidian" /></div>
          <div><Mark size={48} variant="bone" /></div>
        </div>
      </section>
      <section className="section">
        <h2>Artwork and fonts</h2>
        <p>The mechanical watch cutaway is an original DALAM illustration. Space Grotesk, Inter, and IBM Plex Mono are distributed under the SIL Open Font License.</p>
      </section>
      <section className="section">
        <h2>Model credits</h2>
        <div className="credit-list">
          {models.map((model) => <article key={model.id}>
            <h3>{model.title}</h3>
            {!model.assetUrl && <p className="eyebrow">PROTOTYPE MODEL</p>}
            {model.assetCredits.map((credit) => <p key={credit.source}>
              {credit.attribution}. {credit.license}.{credit.url && <> <a href={credit.url}>Asset source</a>.</>}
            </p>)}
          </article>)}
        </div>
      </section>
    </main>
  )
}
