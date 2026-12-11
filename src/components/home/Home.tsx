import { LocalizedImage, T } from '@/components/layout/Locale'
import Image from 'next/image'
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react'
import { RouteLink as Link } from '@/components/layout/RouteMotion'
import { UniverseCard } from '@/components/catalog/UniverseCard'
import { ObjectCard } from '@/components/catalog/ObjectCard'
import { categoryIds } from '@/data/universes'
import { models } from '@/data/models'
import { heart } from '@/data/models/heart'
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
            <p className="eyebrow"><T>Interactive 3D atlas</T></p>
            <h1><span><T>The world is more than</T></span>{' '}<em><T>what you see.</T></em></h1>
            <p className="hero-description"><T>Explore the structures, systems, and hidden layers behind everything around you.</T></p>
            <div className="actions">
              <Link href="/universe/" className="button primary"><T>Explore the universe</T> <ArrowRight size={17} /></Link>
              <Link href="#how-it-works" className="button secondary"><T>How it works</T> <ArrowDown size={16} /></Link>
            </div>
          </div>
          <figure className="hero-figure">
            <div className="hero-art">
              <LocalizedImage src={asset('/images/watch-cutaway.webp')} width={720} height={747} preload
                alt="Exploded illustration of a mechanical watch, with the crystal, dial, gears, movement and case on separate layers" />
              <HeroModel />
            </div>
            <figcaption>
              <Link href="/universe/engineering/watch/"><T>Mechanical Watch</T> <ArrowUpRight size={15} /></Link>
              <span><T>Prototype study</T></span>
            </figcaption>
          </figure>
        </section>
        <section id="universe" className="site-container section">
          <h2><T>Four universes</T></h2>
          <div className="universe-grid">
            {categoryIds.map((id) => <UniverseCard key={id} id={id} />)}
          </div>
        </section>
        <section className="site-container section featured" aria-labelledby="featured-heading">
          <div className="featured-illustration" data-object="heart" style={{ viewTransitionName: 'object-heart' }}>
            <Image src={asset('/images/heart-model.webp')} alt="" width={800} height={830} />
          </div>
          <div>
            <p className="eyebrow"><T>Featured object · Human</T></p>
            <h2 id="featured-heading"><T>{heart.title}</T></h2>
            <p><T>{heart.summary}</T></p>
            <Link href="/universe/human/heart/" className="button secondary featured-link"><T>View Human Heart</T> <ArrowRight size={16} /></Link>
          </div>
        </section>
        <section className="site-container section" aria-labelledby="more-objects">
          <h2 id="more-objects"><T>More objects</T></h2>
          <div className="object-grid">{models.filter(({ id }) => id !== heart.id).map((model) => <ObjectCard key={model.id} model={model} />)}</div>
        </section>
        <section id="how-it-works" className="site-container section">
          <h2><T>How it works</T></h2>
          <p className="section-description"><T>Choose an object, open its layers, and select a component to see where it fits and what it does.</T></p>
          <div className="mode-grid">{modes.map(([name, description]) => <article key={name}><h3><T>{name}</T></h3><p><T>{description}</T></p></article>)}</div>
        </section>
        <section className="site-container section closing">
          <h2><T>Look inside.</T></h2>
          <div className="actions"><Link href="/universe/" className="button primary"><T>Explore the universe</T> <ArrowRight size={17} /></Link><ReplayIntro /></div>
        </section>
      </main>
      <Intro />
    </>
  )
}
