import { useState } from 'react'

type Props = {
  src: string
  alt: string
  className?: string
  ratio?: string
  priority?: boolean
  sizes?: string
}

export default function SmartImage({
  src,
  alt,
  className = '',
  ratio,
  priority = false,
  sizes,
}: Props) {
  const [loaded, setLoaded] = useState(false)
  return (
    <span
      className={`img ${loaded ? 'is-loaded' : ''} ${className}`}
      style={ratio ? { aspectRatio: ratio } : undefined}
    >
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        sizes={sizes}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
      />
    </span>
  )
}
