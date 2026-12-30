import type { ReactNode } from 'react'

type Props = {
  image: string
  title: ReactNode
  intro?: string
  meta?: string
  children?: ReactNode
  tall?: boolean
}

export default function PageHero({ image, title, intro, meta, children, tall = false }: Props) {
  return (
    <header className={`page-hero ${tall ? 'page-hero--tall' : ''}`}>
      <div className="page-hero__media">
        <div className="parallax-layer" data-parallax>
          <img src={image} alt="" aria-hidden="true" />
        </div>
      </div>
      <div className="page-hero__inner">
        <h1 className="page-hero__title">{title}</h1>
        {intro && <p className="page-hero__intro">{intro}</p>}
        {meta && <p className="page-hero__meta">{meta}</p>}
        {children}
      </div>
      <div className="page-hero__rule" aria-hidden="true" />
    </header>
  )
}
