import { useRef, useState } from 'react'
import type { Memory } from '../types/wedding'
import { GalleryCard } from './GalleryCard'
import { MemoryPhoto } from './MemoryPhoto'
import { HowWeMet } from './HowWeMet'

export function MemoryLane({ memories }: { memories: Memory[] }) {
  const rail = useRef<HTMLDivElement>(null)
  const [current, setCurrent] = useState(0)
  function move(step: number) {
    const item = rail.current?.children[current + step] as HTMLElement | undefined
    if (item && rail.current) rail.current.scrollTo({ left: item.offsetLeft - (rail.current.clientWidth - item.clientWidth) / 2 })
  }
  return <>
    <section className="chapters" id="story" aria-labelledby="story-title">
      <header><p className="kicker">Noro &amp; Solomon</p><h2 id="story-title">Our <i>story.</i></h2></header>
      <HowWeMet />
      {memories.filter(memory => memory.story).map(memory => {
        const court = memory.id === 'court-wedding'
        const photos = memory.photos ?? []
        return <article key={memory.id} className={'chapter ' + (court ? 'spread' : 'proposal')}>
          <div className="chapter-images">
            {(court ? [photos[6], photos[8]] : [memory.cover ?? memory]).filter(Boolean).map(photo =>
              <figure key={photo.image.fallback}><MemoryPhoto image={photo.image} alt={photo.alt}/></figure>)}
          </div>
          <div className="chapter-copy">
            <h3>{memory.title}</h3>
            {memory.story?.split('\n\n').map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </article>
      })}
    </section>
    <section className="albums" id="album" aria-labelledby="album-title">
      <header><h2 id="album-title">The photo <i>albums.</i></h2>
        <div className="rail-arrows" aria-label="Browse albums">
          <button onClick={() => move(-1)} disabled={current === 0} aria-label="Previous album">‹</button>
          <button onClick={() => move(1)} disabled={current === memories.length - 1} aria-label="Next album">›</button>
        </div>
      </header>
      <div ref={rail} className="album-rail" onScroll={event => {
        const el = event.currentTarget
        const middle = el.scrollLeft + el.clientWidth / 2
        const distances = Array.from(el.children, child => Math.abs((child as HTMLElement).offsetLeft + child.clientWidth / 2 - middle))
        setCurrent(distances.indexOf(Math.min(...distances)))
      }}>
        {memories.map(memory => <article className={'album-entry ' + memory.id} key={memory.id}>
          <div className="album-composition">
            {memory.id === 'pre-wedding' && <img className="album-wing" src="/media/pre-wedding/4404-900.jpg" alt="" loading="lazy" width="643" height="900"/>}
            <GalleryCard memory={memory}/>
            {memory.id === 'pre-wedding' && <img className="album-wing" src="/media/pre-wedding/4677-900.jpg" alt="" loading="lazy" width="600" height="900"/>}
          </div><h3>{memory.title}</h3>
        </article>)}
      </div>
    </section>
  </>
}

