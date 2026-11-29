import { useEffect, useRef, useState } from 'react'
import type { Memory } from '../types/wedding'
import { MemoryPhoto } from './MemoryPhoto'
import { PhotoViewer } from './PhotoViewer'

export default function AlbumGallery({ memory, onClose }: { memory: Memory; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const strip = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const items = memory.videoSrc ? [...(memory.photos ?? []), memory] : memory.photos ?? [memory]

  useEffect(() => {
    const element = dialog.current!
    element.showModal()
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      element.close()
      document.body.style.overflow = overflow
    }
  }, [])

  return (
    <dialog ref={dialog} className="album-dialog" aria-labelledby="chapter-title"
      onCancel={event => {
        event.preventDefault()
        if (event.target === event.currentTarget && selected === null) onClose()
      }}>
      <header className="album-dialog-header">
        <h2 id="chapter-title">{memory.title}</h2>
        <button type="button" className="gallery-icon" aria-label="Close gallery" onClick={onClose}>×</button>
      </header>
      <div className="album-grid" ref={strip} onScroll={() => {
        const track = strip.current
        if (!track || !track.firstElementChild) return
        const stride = track.firstElementChild.clientWidth + parseFloat(getComputedStyle(track).columnGap)
        setVisible(Math.min(items.length - 1, Math.max(0, Math.round(track.scrollLeft / stride))))
      }}>
        {items.map((item, index) => (
          <button type="button" key={item.id} aria-label={item.videoSrc ? item.caption : item.alt}
            onClick={() => setSelected(index)}>
            <MemoryPhoto image={item.image} alt="" />
            {item.videoSrc && <span className="film-mark" aria-hidden="true">▶</span>}
          </button>
        ))}
      </div>
      <div className="photo-strip-controls">
        <button className="gallery-icon" disabled={!visible} aria-label="Previous thumbnail"
          onClick={() => strip.current?.children[visible - 1]?.scrollIntoView({ inline: 'center', block: 'nearest' })}>‹</button>
        <span aria-live="polite">{visible + 1} / {items.length}</span>
        <button className="gallery-icon" disabled={visible === items.length - 1} aria-label="Next thumbnail"
          onClick={() => strip.current?.children[visible + 1]?.scrollIntoView({ inline: 'center', block: 'nearest' })}>›</button>
      </div>
      {selected !== null && <PhotoViewer items={items} initialIndex={selected} onClose={() => setSelected(null)} />}
    </dialog>
  )
}
