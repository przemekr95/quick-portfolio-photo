import type { Author } from '@/types'
import styles from './Footer.module.scss'

interface FooterProps {
  author: Author
}

export default function Footer({ author }: FooterProps) {
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={styles.footer__inner}>
        <p className={styles.footer__copy} suppressHydrationWarning>
          &copy; {year} {author.name}
        </p>
        <p className={styles.footer__tagline}>{author.tagline}</p>
      </div>
    </footer>
  )
}
