import { useRef } from 'react'
import type { Author, HeroSection } from '@/types'
import Button from '@/components/ui/Button/Button'
import styles from './Hero.module.scss'

interface HeroProps {
  author: Author
  hero: HeroSection
}

export default function Hero({ author, hero }: HeroProps) {
  const scrollTarget = useRef<HTMLElement | null>(null)

  const handleCta = () => {
    const el = document.getElementById('portfolio')
    el?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className={styles.hero} ref={scrollTarget}>
      <div className={styles.hero__inner}>
        <div className={styles.hero__content}>
          <p className={styles.hero__greeting}>{hero.greeting}</p>
          <h1 className={styles.hero__name}>{author.name}</h1>
          <p className={styles.hero__tagline}>{author.tagline}</p>
          <p className={styles.hero__bio}>{author.bio}</p>
          <div className={styles.hero__actions}>
            <Button onClick={handleCta}>{hero.cta}</Button>
          </div>
        </div>

        <div className={styles.hero__visual}>
          <div className={styles.hero__avatar}>
            <img src="/images/photo-01.svg" alt={author.name} />
          </div>
          <div className={styles['hero__accent-line']} />
        </div>
      </div>

      <div className={styles.hero__scroll} aria-hidden="true">
        <span />
      </div>
    </section>
  )
}
