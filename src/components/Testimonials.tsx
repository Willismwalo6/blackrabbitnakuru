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
  return (
    <div className="rcards">
      {reviews.map((r) => (
        <blockquote key={r.id} className="rcard">
          <Stars n={r.stars} />
          <p>“{r.quote}”</p>
          <footer>{r.name}</footer>
        </blockquote>
      ))}
    </div>
  )
}
