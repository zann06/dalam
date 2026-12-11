import Image from 'next/image'
import { ArrowDown, ArrowRight, ScanLine } from 'lucide-react'
import { RouteLink as Link } from '@/components/layout/RouteMotion'
import { UniverseCard } from '@/components/catalog/UniverseCard'
import { ObjectCard } from '@/components/catalog/ObjectCard'
import { categoryIds } from '@/data/universes'
import { models } from '@/data/models'
import { watch } from '@/data/models/watch'
import { asset } from '@/lib/assets'
import { Intro, ReplayIntro } from './Intro'
import { HeroModel } from './HeroModel'

const modes = [
  ['Explore', 'Separate the layers, rotate the object, and inspect each part.'],
  ['Learn', 'Follow a guided sequence through the parts and their functions.'],
  ['Assembly', 'Fit the components back together in their original positions.'],
  ['Challenge', 'Identify parts and test what you remember about them.'],
]

export function Home() {
  return (
    <>
      <main id="main">
        <section className="hero site-container">
          <div className="hero-copy">
            <p className="eyebrow"><ScanLine size={16} /> INTERACTIVE 3D ATLAS</p>
            <h1>The world is more than <em>what you see.</em></h1>
            <p className="hero-description">Explore the structures, systems, and hidden layers behind everything around you.</p>
            <div className="actions">
              <Link href="/universe/" className="button primary">Explore the universe <ArrowRight size={17} /></Link>
              <Link href="#how-it-works" className="button secondary">How it works <ArrowDown size={16} /></Link>
            </div>
          </div>
          <figure className="hero-figure">
            <div className="hero-art">
              <Image src={asset('/images/watch-cutaway.webp')} width={720} height={747} preload
                alt="Exploded illustration of a mechanical watch, with the crystal, dial, gears, movement and case on separate layers" />
              <HeroModel />
            </div>
            <figcaption><span>Mechanical Watch</span><span>Prototype study</span></figcaption>
          </figure>
        </section>
        <section id="universe" className="site-container section">
          <h2>Four universes</h2>
          <div className="universe-grid">
            {categoryIds.map((id) => <UniverseCard key={id} id={id} />)}
          </div>
        </section>
        <section className="site-container section featured" aria-labelledby="featured-heading">
          <div className="featured-illustration" style={{ viewTransitionName: 'object-watch' }}><Image src={asset('/images/watch-cutaway.webp')} alt="" width={720} height={747} /></div>
          <div>
            <p className="eyebrow">FEATURED OBJECT · ENGINEERING</p>
            <h2 id="featured-heading">Mechanical Watch</h2>
            <p>A wound spring, a train of gears, and an oscillating balance turn stored energy into measured time.</p>
            <Link href="/universe/engineering/watch/" className="button secondary featured-link">View Mechanical Watch <ArrowRight size={16} /></Link>
          </div>
        </section>
        <section className="site-container section" aria-labelledby="more-objects">
          <h2 id="more-objects">More objects</h2>
          <div className="object-grid">{models.filter(({ id }) => id !== watch.id).map((model) => <ObjectCard key={model.id} model={model} />)}</div>
        </section>
        <section id="how-it-works" className="site-container section">
          <h2>How it works</h2>
          <p className="section-description">Choose an object, open its layers, and select a component to see where it fits and what it does.</p>
          <div className="mode-grid">{modes.map(([name, description]) => <article key={name}><h3>{name}</h3><p>{description}</p></article>)}</div>
        </section>
        <section className="site-container section closing">
          <h2>Look inside.</h2>
          <div className="actions"><Link href="/universe/" className="button primary">Explore the universe <ArrowRight size={17} /></Link><ReplayIntro /></div>
        </section>
      </main>
      <Intro />
    </>
  )
}
