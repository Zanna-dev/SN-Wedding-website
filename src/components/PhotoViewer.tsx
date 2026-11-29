import { useEffect, useRef, useState } from 'react'
import type { Memory } from '../types/wedding'
import { MemoryPhoto } from './MemoryPhoto'

interface PhotoViewerProps {
  items: Memory[]
  initialIndex: number
  onClose: () => void
}

export function PhotoViewer({ items, initialIndex, onClose }: PhotoViewerProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  const touch = useRef<{ x: number; y: number } | null>(null)
  const [index, setIndex] = useState(initialIndex)
  const [direction, setDirection] = useState(0)
  const item = items[index]

  useEffect(() => {
    const element = dialog.current!
    element.showModal()
    return () => element.close()
  }, [])

  function move(step: number) {
    if (items.length < 2) return
    setDirection(step)
    setIndex(current => (current + step + items.length) % items.length)
  }

  return (
    <dialog ref={dialog} className="slide-viewer" aria-label={item.title}
      onCancel={event => { event.preventDefault(); event.stopPropagation(); onClose() }}
      onKeyDown={event => {
        if (event.key === 'Escape') {
          event.preventDefault()
          event.stopPropagation()
          onClose()
          return
        }
        if (event.target instanceof HTMLVideoElement) return
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault()
          move(event.key === 'ArrowLeft' ? -1 : 1)
        }
      }}>
      <header className="slide-toolbar">
        <span aria-live="polite">{item.videoSrc ? 'Film' : 'Photo'} · {index + 1} / {items.length}</span>
        <button type="button" className="gallery-icon" onClick={onClose} aria-label="Return to gallery">×</button>
      </header>
      <div className="slide-stage"
        onTouchStart={event => {
          const point = event.touches[0]
          touch.current = event.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null
        }}
        onTouchCancel={() => { touch.current = null }}
        onTouchEnd={event => {
          const start = touch.current
          touch.current = null
          if (!start || event.target instanceof HTMLVideoElement) return
          const point = event.changedTouches[0]
          const dx = point.clientX - start.x
          if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(point.clientY - start.y) * 1.5) move(dx < 0 ? 1 : -1)
        }}>
        <div className="slide-media" key={item.id} data-direction={direction}>
          {item.videoSrc
            ? <video src={item.videoSrc} poster={item.image.fallback} controls playsInline preload="metadata" aria-label={item.caption} />
            : <MemoryPhoto image={item.image} alt={item.alt} loading="eager" fullResolution />}
        </div>
        {items.length > 1 && <>
          <button className="gallery-icon slide-prev" aria-label="Previous item" onClick={() => move(-1)}>‹</button>
          <button className="gallery-icon slide-next" aria-label="Next item" onClick={() => move(1)}>›</button>
        </>}
      </div>
    </dialog>
  )
}
