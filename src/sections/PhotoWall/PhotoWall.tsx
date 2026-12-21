import { useRef } from 'react'
import type { HomeSection, Photo } from '@/types'
import { buildColumns } from './columns'
import { useInfiniteWall } from './useInfiniteWall'
import WallPhoto from './WallPhoto'
import styles from './PhotoWall.module.scss'

interface PhotoWallProps {
  home: HomeSection
  photos: Photo[]
}

export default function PhotoWall({ home, photos }: PhotoWallProps) {
  const ref = useRef<HTMLDivElement>(null)
  useInfiniteWall(ref)

  return (
    <>
      <h1 className={styles.heading}>{home.heading}</h1>
      <div ref={ref} className={styles.wall} role="region" aria-label={home.wallLabel} tabIndex={0}>
        {buildColumns(photos).map((column, columnIndex) => (
          <div key={columnIndex} className={styles.wall__column} data-column>
            {column.map(({ photo, isCopy }, row) => (
              <WallPhoto
                key={photo.slug}
                photo={photo}
                isCopy={isCopy}
                isPriority={columnIndex === 0 && row === 0}
              />
            ))}
          </div>
        ))}
      </div>
    </>
  )
}
