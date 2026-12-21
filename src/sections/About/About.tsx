import type { CSSProperties } from 'react'
import Picture from '@/components/ui/Picture/Picture'
import type { AboutSection, Photo } from '@/types'
import RecordList from './RecordList'
import styles from './About.module.scss'

interface AboutProps {
  about: AboutSection
  photo: Photo | null
}

export default function About({ about, photo }: AboutProps) {
  return (
    <article className={styles.about}>
      {photo && (
        <figure
          className={styles.about__photo}
          style={{ '--photo-ratio': photo.width / photo.height } as CSSProperties}
        >
          <Picture photo={photo} sizes="(min-width: 1024px) 42vw, 100vw" isPriority />
        </figure>
      )}
      <div className={styles.about__content}>
        <h1 className={styles.about__heading}>{about.heading}</h1>
        <div className={styles.about__bio}>
          {about.bio.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <RecordList group={about.achievements} />
        <RecordList group={about.exhibitions} />
      </div>
    </article>
  )
}
