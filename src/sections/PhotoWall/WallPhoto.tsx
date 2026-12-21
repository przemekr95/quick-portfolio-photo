import Picture from '@/components/ui/Picture/Picture'
import type { Photo } from '@/types'
import styles from './PhotoWall.module.scss'

// Szerokości kolumn z PhotoWall.module.scss
const SIZES = '(min-width: 1024px) 32vw, (min-width: 576px) 46vw, 78vw'

interface WallPhotoProps {
  photo: Photo
  isCopy: boolean
  isPriority: boolean
}

export default function WallPhoto({ photo, isCopy, isPriority }: WallPhotoProps) {
  return (
    <figure className={styles.wall__photo} aria-hidden={isCopy || undefined} data-photo>
      <Picture photo={photo} sizes={SIZES} alt={isCopy ? '' : undefined} isPriority={isPriority} />
      {photo.title && <figcaption className={styles.wall__caption}>{photo.title}</figcaption>}
    </figure>
  )
}
