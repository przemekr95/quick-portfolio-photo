// Przygotowuje zdjęcia z public/BW: AVIF + WebP w kilku szerokościach oraz manifest dla aplikacji.
// Kolejność i opisy pochodzą z content.json (home.photos). Pliki spoza listy trafiają na koniec.
import { mkdir, readFile, readdir, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const SOURCE = path.join(ROOT, 'public/BW')
const OUTPUT = path.join(ROOT, 'public/photos')
const MANIFEST = path.join(ROOT, 'src/assets/data/photos.generated.json')
const WIDTHS = [480, 640, 800, 1200, 1600, 2400]
const FORMATS = { avif: { quality: 58, effort: 4 }, webp: { quality: 78 } }

const slugify = (name) =>
  name
    .replace(/ł/g, 'l')
    .replace(/Ł/g, 'L')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

const isFresh = async (output, sourceTime) => {
  try {
    return (await stat(output)).mtimeMs >= sourceTime
  } catch {
    return false
  }
}

async function processPhoto({ file, title, alt }) {
  const source = path.join(SOURCE, file)
  const name = path.parse(file).name
  const slug = slugify(name)
  const { mtimeMs } = await stat(source)
  // autoOrient uwzględnia obrót zapisany w EXIF
  const { autoOrient } = await sharp(source).metadata()
  const { width, height } = autoOrient
  const widths = WIDTHS.filter((w) => w < width * 0.9) // bez wariantu prawie równego oryginałowi
  if (widths.length < WIDTHS.length) widths.push(width)

  const render = async (output, build) => {
    if (!(await isFresh(output, mtimeMs))) await build(sharp(source).autoOrient()).toFile(output)
  }

  for (const w of widths) {
    for (const [format, options] of Object.entries(FORMATS)) {
      await render(path.join(OUTPUT, `${slug}-${w}.${format}`), (img) =>
        img.resize({ width: w }).toFormat(format, options)
      )
    }
  }
  await render(path.join(OUTPUT, `${slug}-og.jpg`), (img) =>
    img.resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 80, mozjpeg: true })
  )

  return { slug, title: title ?? name, alt: alt ?? name, width, height, widths }
}

const { home } = JSON.parse(await readFile(path.join(ROOT, 'src/assets/data/content.json'), 'utf8'))
await mkdir(SOURCE, { recursive: true }) // w świeżej kopii repo może nie być zdjęć
const files = (await readdir(SOURCE)).filter((f) => /\.(jpe?g|png|tiff?|webp)$/i.test(f)).sort()
const listed = home.photos.filter(({ file }) => {
  if (files.includes(file)) return true
  console.warn(`! Brak pliku public/BW/${file} (jest na liście w content.json)`)
  return false
})
const unlisted = files.filter((file) => !listed.some((photo) => photo.file === file))
for (const file of unlisted) console.warn(`! ${file}: dodaj opis alt w content.json → home.photos`)

await mkdir(OUTPUT, { recursive: true })
const photos = await Promise.all(
  [...listed, ...unlisted.map((file) => ({ file }))].map(processPhoto)
)
await writeFile(MANIFEST, `${JSON.stringify(photos, null, 2)}\n`)
console.log(`Zdjęcia gotowe: ${photos.length}`)
