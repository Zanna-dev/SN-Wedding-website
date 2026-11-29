import { useState } from 'react'
import type { MemoryImage } from '../types/wedding'

interface MemoryPhotoProps {
  image: MemoryImage
  alt: string
  loading?: 'eager' | 'lazy'
  fullResolution?: boolean
}

export function MemoryPhoto({ image, alt, loading = 'lazy', fullResolution = false }: MemoryPhotoProps) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return <span className="memory-photo-fallback" role="img" aria-label={alt}>Photo unavailable</span>
  }

  return (
    <picture>
      {!fullResolution && image.avif && <source srcSet={image.avif} type="image/avif" />}
      {!fullResolution && image.webp && <source srcSet={image.webp} type="image/webp" />}
      <img
        src={fullResolution ? image.fullResolution ?? image.fallback : image.fallback}
        alt={alt}
        width={image.width}
        height={image.height}
        loading={loading}
        decoding="async"
        fetchPriority={loading === 'eager' ? 'high' : 'auto'}
        onError={() => setFailed(true)}
      />
    </picture>
  )
}
