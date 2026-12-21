import type { RecordGroup } from '@/types'
import styles from './About.module.scss'

interface RecordListProps {
  group: RecordGroup
}

export default function RecordList({ group }: RecordListProps) {
  return (
    <section className={styles.about__group}>
      <h2 className={styles.about__subheading}>{group.heading}</h2>
      <ul>
        {group.items.map(({ year, title, details }, index) => (
          <li key={index} className={styles.about__record}>
            <span className={styles.about__year}>{year}</span>
            <div>
              <h3 className={styles.about__title}>{title}</h3>
              <p className={styles.about__details}>{details}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
