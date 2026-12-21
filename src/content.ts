import contentJson from '@/assets/data/content.json'
import photosJson from '@/assets/data/photos.generated.json'
import type { ContentData, Photo } from '@/types'

export const content = contentJson as ContentData
export const photos = photosJson as Photo[]
