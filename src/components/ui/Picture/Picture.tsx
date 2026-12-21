import type { Photo } from '@/types'

interface PictureProps {
  photo: Photo
  sizes: string
  /** Domyślnie opis zdjęcia; pusty dla powtórzeń dekoracyjnych. */
  alt?: string
  /** Główne zdjęcie strony ładuje się od razu, reszta w miarę potrzeby. */
  isPriority?: boolean
}

export default function Picture({ photo, sizes, alt = photo.alt, isPriority }: PictureProps) {
  const { slug, width, height, widths } = photo
  const srcSet = (format: string) =>
    widths.map((w) => `/photos/${slug}-${w}.${format} ${w}w`).join(', ')

  return (
    <picture>
      <source type="image/avif" srcSet={srcSet('avif')} sizes={sizes} />
      <img
        sizes={sizes}
        srcSet={srcSet('webp')}
        src={`/photos/${slug}-${widths[Math.min(2, widths.length - 1)]}.webp`}
        alt={alt}
        width={width}
        height={height}
        loading={isPriority ? 'eager' : 'lazy'}
        fetchPriority={isPriority ? 'high' : 'auto'}
        decoding="async"
        draggable={false}
      />
    </picture>
  )
}
