import { Link } from 'react-router-dom'
import type { NotFoundSection } from '@/types'
import styles from './NotFound.module.scss'

interface NotFoundProps {
  notFound: NotFoundSection
}

export default function NotFound({ notFound }: NotFoundProps) {
  return (
    <section className={styles['not-found']}>
      <h1 className={styles['not-found__heading']}>{notFound.heading}</h1>
      <Link to="/" className={styles['not-found__link']}>
        {notFound.link}
      </Link>
    </section>
  )
}
