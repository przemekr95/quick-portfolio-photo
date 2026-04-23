import { useState, useRef, useEffect } from 'react'
import styles from './LazyImage.module.scss'

interface LazyImageProps {
  src: string
  alt: string
  className?: string
  onClick?: () => void
}

export default function LazyImage({ src, alt, className, onClick }: LazyImageProps) {
  const [loaded, setLoaded] = useState(false)
  const [inView, setInView] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { rootMargin: '200px' }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`${styles['lazy-image']} ${className ?? ''} ${onClick ? styles['lazy-image--clickable'] : ''}`}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => e.key === 'Enter' && onClick() : undefined}
      aria-label={onClick ? `Otwórz zdjęcie: ${alt}` : undefined}
    >
      <div className={`${styles['lazy-image__placeholder']} ${loaded ? styles['lazy-image__placeholder--hidden'] : ''}`} />
      {inView && (
        <img
          src={src}
          alt={alt}
          className={`${styles['lazy-image__img']} ${loaded ? styles['lazy-image__img--loaded'] : ''}`}
          onLoad={() => setLoaded(true)}
        />
      )}
    </div>
  )
}
