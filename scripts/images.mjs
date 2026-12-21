// Przygotowuje oryginały zdjęć: AVIF + WebP w kilku szerokościach oraz manifest dla aplikacji.
// Kolejność i opisy pochodzą z content.json (home.photos). Pliki spoza listy trafiają na koniec.
import { mkdir, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { PHOTO_DIR } from './config.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const SOURCE = path.join(ROOT, 'public', PHOTO_DIR)
const OUTPUT = path.join(ROOT, 'public/photos')
const MANIFEST = path.join(ROOT, 'src/assets/data/photos.generated.json')
const CACHE = path.join(ROOT, 'node_modules/.tmp/photos-cache.json')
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

const exists = (file) =>
  stat(file).then(
    () => true,
    () => false
  )

// Zapamiętuje, z czego powstały pliki, żeby zmiana kadru, źródła lub jakości je odświeżyła
const previous = await readFile(CACHE, 'utf8').then(JSON.parse, () => ({}))
const current = {}

async function processPhoto({ file, title, alt, slug = slugify(path.parse(file).name), crop }) {
  const source = path.join(SOURCE, file)
  const name = path.parse(file).name
  const { mtimeMs, size } = await stat(source)
  current[slug] = JSON.stringify({ file, mtimeMs, size, crop, FORMATS })
  const isUnchanged = previous[slug] === current[slug]
  // autoOrient uwzględnia obrót zapisany w EXIF
  const { autoOrient } = await sharp(source).metadata()
  const { width, height } = crop ?? autoOrient
  const widths = WIDTHS.filter((w) => w < width * 0.9) // bez wariantu prawie równego oryginałowi
  if (widths.length < WIDTHS.length) widths.push(width)

  const render = async (output, build) => {
    if (isUnchanged && (await exists(output))) return
    let img = sharp(source).autoOrient()
    // Portret: kadr z content.json
    if (crop) img = sharp(await img.extract(crop).png().toBuffer())
    await build(img).toFile(output)
  }

  for (const w of widths) {
    for (const [format, options] of Object.entries(FORMATS)) {
      await render(path.join(OUTPUT, `${slug}-${w}.${format}`), (img) =>
        img.resize({ width: w }).toFormat(format, options)
      )
    }
  }
  await render(path.join(OUTPUT, `${slug}-og.jpg`), (img) =>
    img
      .resize(1200, 630, { fit: 'cover', position: crop ? 'top' : 'centre' })
      .jpeg({ quality: 80, mozjpeg: true })
  )

  return { slug, title, alt: alt ?? name, width, height, widths }
}

const { home, about } = JSON.parse(
  await readFile(path.join(ROOT, 'src/assets/data/content.json'), 'utf8')
)
await mkdir(SOURCE, { recursive: true }) // w świeżej kopii repo może nie być zdjęć
const files = (await readdir(SOURCE)).filter((f) => /\.(jpe?g|png|tiff?|webp)$/i.test(f)).sort()
const listed = home.photos.filter(({ file }) => {
  if (files.includes(file)) return true
  console.warn(`! Brak pliku public/${PHOTO_DIR}/${file} (jest na liście w content.json)`)
  return false
})
const hasPortrait = files.includes(about.portrait.file)
if (!hasPortrait) console.warn(`! Brak portretu public/${PHOTO_DIR}/${about.portrait.file}`)
const unlisted = files.filter(
  (file) =>
    file !== about.portrait.file &&
    file !== 'navlogo.png' &&
    !listed.some((photo) => photo.file === file)
)
for (const file of unlisted) console.warn(`! ${file}: dodaj opis alt w content.json → home.photos`)

await mkdir(OUTPUT, { recursive: true })
const photos = await Promise.all(
  [...listed, ...unlisted.map((file) => ({ file, title: path.parse(file).name }))].map(processPhoto)
)
const portrait = hasPortrait ? await processPhoto(about.portrait) : null
await writeFile(MANIFEST, `${JSON.stringify({ portrait, photos }, null, 2)}\n`)

// Usuń wygenerowane wersje zdjęć, których nie ma już na stronie
const used = [portrait, ...photos].filter(Boolean).map((photo) => photo.slug)
for (const output of await readdir(OUTPUT)) {
  const slug = output.replace(/-(\d+|og)\.\w+$/, '')
  if (!used.includes(slug)) await rm(path.join(OUTPUT, output))
}
await mkdir(path.dirname(CACHE), { recursive: true })
await writeFile(CACHE, JSON.stringify(current))
console.log(`Zdjęcia gotowe: ${photos.length}`)
