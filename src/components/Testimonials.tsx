import { useCallback, useEffect, useRef, useState } from 'react'
import { reviews } from '../data/reviews'

function Stars({ n }: { n: number }) {
  return (
    <span className="stars" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" aria-hidden="true" className={i < n ? 'is-on' : ''}>
          <path d="M10 1.6l2.47 5.28 5.53.68-4.09 3.86 1.08 5.58L10 14.2l-4.99 2.8L6.1 11.4 2 7.56l5.53-.68L10 1.6Z" />
        </svg>
      ))}
    </span>
  )
}

export default function Testimonials() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const touch = useRef<number | null>(null)
  const reduced = useRef(false)

  useEffect(() => {
    reduced.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  }, [])

  const go = useCallback((dir: number) => {
    setI((v) => (v + dir + reviews.length) % reviews.length)
  }, [])

  useEffect(() => {
    if (paused || reduced.current) return
    const t = window.setInterval(() => go(1), 7000)
    return () => window.clearInterval(t)
  }, [paused, go, i])

  return (
    <div
      className="quotes"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touch.current === null) return
        const d = e.changedTouches[0].clientX - touch.current
        if (Math.abs(d) > 48) go(d < 0 ? 1 : -1)
        touch.current = null
      }}
    >
      <div className="quotes__stage">
        {reviews.map((r, idx) => (
          <blockquote
            key={r.id}
            className={`quote ${idx === i ? 'is-active' : ''}`}
            aria-hidden={idx !== i}
          >
            <Stars n={r.stars} />
            <p className="quote__text">“{r.quote}”</p>
            <footer className="quote__by">
              <span className="quote__name">{r.name}</span>
            </footer>
          </blockquote>
        ))}
      </div>

      <div className="quotes__controls">
        <div className="quotes__dots" role="tablist" aria-label="Choose a review">
          {reviews.map((r, idx) => (
            <button
              key={r.id}
              type="button"
              role="tab"
              aria-selected={idx === i}
              aria-label={`Review ${idx + 1}`}
              className={idx === i ? 'is-active' : ''}
              onClick={() => setI(idx)}
            />
          ))}
        </div>
        <div className="quotes__arrows">
          <button type="button" onClick={() => go(-1)} aria-label="Previous review">
            ←
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next review">
            →
          </button>
        </div>
      </div>
    </div>
  )
}
