import { useEffect, useRef } from 'react'
import type { GalleryItem } from '../data/gallery'

type Props = {
  items: GalleryItem[]
  index: number
  onClose: () => void
  onChange: (i: number) => void
}

export default function Lightbox({ items, index, onClose, onChange }: Props) {
  const closeRef = useRef<HTMLButtonElement | null>(null)
  const item = items[index]

  useEffect(() => {
    closeRef.current?.focus()
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onChange((index + 1) % items.length)
      if (e.key === 'ArrowLeft') onChange((index - 1 + items.length) % items.length)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [index, items.length, onClose, onChange])

  if (!item) return null

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${item.caption} — full screen view`}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="lightbox__bar">
        <p className="lightbox__caption">
          {item.caption}
          <span>
            {index + 1} / {items.length}
          </span>
        </p>
        <button ref={closeRef} type="button" className="lightbox__close" onClick={onClose}>
          Close <span aria-hidden="true">✕</span>
        </button>
      </div>

      <div className="lightbox__stage">
        <button
          type="button"
          className="lightbox__nav lightbox__nav--prev"
          onClick={() => onChange((index - 1 + items.length) % items.length)}
          aria-label="Previous item"
        >
          ←
        </button>
        {item.type === 'video' ? (
          <video
            key={item.id}
            className="lightbox__media"
            src={item.src}
            poster={item.poster}
            controls
            autoPlay
            playsInline
            loop
            muted
          />
        ) : (
          <img key={item.id} className="lightbox__media" src={item.src} alt={item.alt} />
        )}
        <button
          type="button"
          className="lightbox__nav lightbox__nav--next"
          onClick={() => onChange((index + 1) % items.length)}
          aria-label="Next item"
        >
          →
        </button>
      </div>
    </div>
  )
}
