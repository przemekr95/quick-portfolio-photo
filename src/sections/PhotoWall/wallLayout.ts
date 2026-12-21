// Różne prędkości kolumn dają wrażenie głębi
const COLUMN_SPEEDS = [1, 0.92, 1.06, 0.96, 1.03]

interface PhotoBox {
  element: HTMLElement
  image: HTMLImageElement | null
  top: number
  height: number
  shift: number
}

interface ColumnBox {
  element: HTMLElement
  height: number
  photos: PhotoBox[]
}

const modulo = (value: number, size: number) => ((value % size) + size) % size

/** Rozmieszcza kolumny i zdjęcia tak, aby siatka zapętlała się w obu osiach. */
export function createWallLayout(wall: HTMLElement) {
  const columns: ColumnBox[] = Array.from(
    wall.querySelectorAll<HTMLElement>('[data-column]'),
    (element) => ({
      element,
      height: 0,
      photos: Array.from(element.querySelectorAll<HTMLElement>('[data-photo]'), (photo) => ({
        element: photo,
        image: photo.querySelector('img'),
        top: 0,
        height: 0,
        shift: 0,
      })),
    })
  )
  let step = 0
  let viewWidth = 0
  let viewHeight = 0

  const measure = () => {
    viewWidth = wall.clientWidth
    viewHeight = wall.clientHeight
    const gap = parseFloat(getComputedStyle(columns[0]?.photos[0]?.element ?? wall).paddingBottom)
    step = (columns[0]?.element.getBoundingClientRect().width ?? 0) + gap
    for (const column of columns) {
      column.height = column.element.offsetHeight
      for (const photo of column.photos) {
        photo.top = photo.element.offsetTop
        photo.height = photo.element.offsetHeight
      }
    }
  }

  const apply = (offsetX: number, offsetY: number, parallax: boolean) => {
    const totalWidth = step * columns.length
    if (!totalWidth) return

    columns.forEach((column, index) => {
      if (!column.height) return // kolumna jeszcze ukryta
      const x = modulo(index * step + offsetX + step, totalWidth) - step
      const speed = parallax ? COLUMN_SPEEDS[index % COLUMN_SPEEDS.length] : 1
      const y = modulo(offsetY * speed, column.height) - column.height
      column.element.style.transform = `translate3d(${x}px, ${y}px, 0)`
      const isNearX = x < viewWidth + step

      for (const photo of column.photos) {
        if (!photo.height) continue // jeszcze ukryte — nie pobieraj
        // Zdjęcie, które wyszło górą, wraca na dół kolumny
        const shift = photo.top + photo.height + y <= 0 ? column.height : 0
        if (shift !== photo.shift) {
          photo.shift = shift
          photo.element.style.transform = shift ? `translateY(${shift}px)` : ''
        }
        // Wczytaj z wyprzedzeniem, zanim zdjęcie wjedzie w kadr
        const isNearY = photo.top + shift + y < viewHeight * 1.6
        if (isNearX && isNearY && photo.image?.loading === 'lazy') photo.image.loading = 'eager'
      }
    })
  }

  return { measure, apply }
}
