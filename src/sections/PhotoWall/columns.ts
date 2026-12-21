import type { Photo } from '@/types'

const COLUMN_COUNT = 5

export interface WallItem {
  photo: Photo
  /** Powtórzenie zdjęcia — ukryte przed czytnikami ekranu. */
  isCopy: boolean
}

/**
 * Każda kolumna zawiera wszystkie zdjęcia, ale zaczyna od innego miejsca,
 * dzięki czemu to samo zdjęcie nie trafia obok siebie.
 */
export function buildColumns(photos: Photo[]): WallItem[][] {
  const shift = Math.max(1, Math.round(photos.length * 0.4))
  const seen = new Set<string>()
  const columns: WallItem[][] = Array.from({ length: COLUMN_COUNT }, () => [])

  // Wierszami, żeby pierwsze wystąpienia były blisko początku siatki
  for (let row = 0; row < photos.length; row++) {
    columns.forEach((column, index) => {
      const photo = photos[(row + index * shift) % photos.length]
      column.push({ photo, isCopy: seen.has(photo.slug) })
      seen.add(photo.slug)
    })
  }
  return columns
}
