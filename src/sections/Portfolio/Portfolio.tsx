import { useState } from 'react'
import type { PortfolioSection as PortfolioData } from '@/types'
import LazyImage from '@/components/ui/LazyImage/LazyImage'
import Modal from '@/components/ui/Modal/Modal'
import styles from './Portfolio.module.scss'

interface PortfolioProps {
  portfolio: PortfolioData
}

export default function Portfolio({ portfolio }: PortfolioProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const { items } = portfolio

  const activeItem = activeIndex !== null ? items[activeIndex] : null

  return (
    <section className={styles.portfolio} id="portfolio">
      <div className={styles.portfolio__inner}>
        <header className={styles.portfolio__header}>
          <h2 className={styles.portfolio__heading}>{portfolio.heading}</h2>
          <div className={styles.portfolio__line} aria-hidden="true" />
          <p className={styles.portfolio__description}>{portfolio.description}</p>
        </header>

        <ul className={styles.portfolio__grid}>
          {items.map((item, index) => (
            <li key={item.id} className={styles.portfolio__item}>
              <LazyImage
                src={item.src}
                alt={item.alt}
                className={styles.portfolio__image}
                onClick={() => setActiveIndex(index)}
              />
              <div className={styles.portfolio__overlay}>
                <span className={styles.portfolio__category}>{item.category}</span>
                <span className={styles.portfolio__title}>{item.title}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <Modal
        item={activeItem}
        onClose={() => setActiveIndex(null)}
        onPrev={() => setActiveIndex((i) => (i !== null && i > 0 ? i - 1 : i))}
        onNext={() => setActiveIndex((i) => (i !== null && i < items.length - 1 ? i + 1 : i))}
        hasPrev={activeIndex !== null && activeIndex > 0}
        hasNext={activeIndex !== null && activeIndex < items.length - 1}
      />
    </section>
  )
}
