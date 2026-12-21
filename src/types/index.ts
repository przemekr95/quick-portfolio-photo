export interface Author {
  name: string
  tagline: string
  /** Puste pola kontaktowe nie są pokazywane na stronie. */
  location: string
  email: string
  phone: string
  instagram: string
}

export interface RecordItem {
  year: string
  title: string
  details: string
}

export interface RecordGroup {
  heading: string
  items: RecordItem[]
}

export interface AboutSection {
  heading: string
  bio: string[]
  achievements: RecordGroup
  exhibitions: RecordGroup
}

export interface Photo {
  slug: string
  /** Bez tytułu zdjęcie nie ma podpisu. */
  title?: string
  alt: string
  width: number
  height: number
  widths: number[]
}

export interface HomeSection {
  heading: string
  wallLabel: string
}

export interface ContactSection {
  heading: string
  description: string
  /** Slug zdjęcia, np. `the-history-of-the-city` */
  photo: string
  labels: Record<'email' | 'phone' | 'instagram' | 'location', string>
}

export interface NavItem {
  label: string
  path: string
}

export interface PageMeta {
  path: string
  title: string
  description: string
  noindex?: boolean
}

export interface SiteConfig {
  url: string
  name: string
}

export interface NotFoundSection {
  heading: string
  link: string
}

export interface ContentData {
  site: SiteConfig
  author: Author
  navigation: NavItem[]
  pages: PageMeta[]
  home: HomeSection
  about: AboutSection
  contact: ContactSection
  notFound: NotFoundSection
}
