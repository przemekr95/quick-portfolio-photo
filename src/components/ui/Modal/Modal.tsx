import { useEffect, useRef } from 'react'
import type { GalleryItem } from '@/types'
import styles from './Modal.module.scss'

interface ModalProps {
  item: GalleryItem | null
  onClose: () => void
  onPrev?: () => void
  onNext?: () => void
  hasPrev?: boolean
  hasNext?: boolean
}

export default function Modal({ item, onClose, onPrev, onNext, hasPrev, hasNext }: ModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!item) return
    closeRef.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft' && hasPrev && onPrev) onPrev()
      if (e.key === 'ArrowRight' && hasNext && onNext) onNext()
    }

    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [item, onClose, onPrev, onNext, hasPrev, hasNext])

  if (!item) return null

  return (
    <div
      className={styles.modal}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className={styles.modal__inner}>
        <button
          ref={closeRef}
          className={styles.modal__close}
          onClick={onClose}
          aria-label="Zamknij"
        >
          ✕
        </button>

        <div className={styles.modal__image}>
          <img src={item.src} alt={item.alt} loading="eager" />
        </div>

        <div className={styles.modal__info}>
          <span className={styles.modal__category}>{item.category}</span>
          <h2 className={styles.modal__title}>{item.title}</h2>
          <p className={styles.modal__description}>{item.description}</p>
        </div>

        <div className={styles.modal__nav}>
          <button
            className={styles['modal__nav-btn']}
            onClick={onPrev}
            disabled={!hasPrev}
            aria-label="Poprzednie zdjęcie"
          >
            ←
          </button>
          <button
            className={styles['modal__nav-btn']}
            onClick={onNext}
            disabled={!hasNext}
            aria-label="Następne zdjęcie"
          >
            →
          </button>
        </div>
      </div>
    </div>
  )
}
