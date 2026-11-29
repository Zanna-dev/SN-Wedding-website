import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../hooks/useReducedMotion'

const portraits = [
  { file: 4744, width: 600, alt: 'Solomon standing beside Noro, seated in turquoise.' },
  { file: 4532, width: 600, alt: 'Noro resting her head on Solomon’s shoulder by the window.' },
  { file: 4388, width: 643, alt: 'Noro and Solomon holding hands in the studio.' },
]

export function HeroSlideshow() {
  const [ready, setReady] = useState(false)
  const [paused, setPaused] = useState(false)
  const [visible, setVisible] = useState(true)
  const reduced = useReducedMotion()
  const viewport = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const element = viewport.current!
    let inView = true
    const update = () => setVisible(inView && !document.hidden)
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      update()
    })
    observer.observe(element)
    document.addEventListener('visibilitychange', update)
    update()
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', update)
    }
  }, [])

  useEffect(() => {
    if (reduced) return
    let current = true
    const originals = viewport.current?.querySelectorAll<HTMLImageElement>('.hero-sequence:first-child img')
    if (originals) {
      Promise.all(Array.from(originals, image => image.decode())).then(() => {
        if (current) setReady(true)
      }).catch(() => {})
    }
    return () => { current = false }
  }, [reduced])

  return <>
    <div className="hero-viewport" ref={viewport}>
      <div className="portrait-reel" data-running={ready && !paused && visible && !reduced}>
        {(reduced ? [false] : [false, true]).map(copy =>
          <div className="hero-sequence" key={String(copy)} aria-hidden={copy || undefined}>
            {(reduced ? portraits.slice(0, 1) : portraits).map(({file, width, alt}, index) => {
              const path = '/media/pre-wedding/' + file
              return <picture className="reel-photo" key={file}>
                <source media="(max-width: 768px)" type="image/webp" srcSet={path + '-hero.webp'} />
                <source media="(max-width: 640px)" srcSet={path + '-900.jpg ' + width + 'w, ' + path + '-2048.jpg ' + Math.round(width * 2048 / 900) + 'w'} sizes="92vw"/>
                <img src={path + '-2048.jpg'} alt={copy ? '' : alt}
                  fetchPriority={!copy && index === 0 ? 'high' : 'auto'} />
              </picture>
            })}
          </div>)}
      </div>
    </div>
    {!reduced && <button className="hero-playback" type="button"
      aria-label={paused ? 'Play slideshow' : 'Pause slideshow'} onClick={() => setPaused(!paused)}>
      <span aria-hidden="true">{paused ? '▶' : 'Ⅱ'}</span>
    </button>}
  </>
}

