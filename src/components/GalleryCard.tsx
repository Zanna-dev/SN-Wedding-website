import { lazy, Suspense, useState } from 'react'
import type { Memory } from '../types/wedding'
import { MemoryPhoto } from './MemoryPhoto'
import '../styles/gallery-card.css'

const AlbumGallery = lazy(() => import('./AlbumGallery'))

export function GalleryCard({ memory }: { memory: Memory }) {
  const [open, setOpen] = useState(false)
  const cover = memory.cover ?? memory
  return (
    <>
      <button type="button" className="album-cover" onClick={() => setOpen(true)}
        aria-label={`View gallery: ${memory.title}`} aria-haspopup="dialog">
        <MemoryPhoto image={cover.image} alt={cover.alt} />
        <span>View gallery <i aria-hidden="true">↗</i></span>
      </button>
      {open && <Suspense fallback={<span role="status">Opening gallery…</span>}>
        <AlbumGallery memory={memory} onClose={() => setOpen(false)} />
      </Suspense>}
    </>
  )
}
