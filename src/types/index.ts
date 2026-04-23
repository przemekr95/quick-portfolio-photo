export interface Author {
  name: string
  tagline: string
  bio: string
  location: string
  email: string
  phone: string
  instagram: string
}

export interface Skill {
  name: string
  level: number
}

export interface AboutSection {
  heading: string
  description: string
  skills: Skill[]
  technologies: string[]
}

export interface HeroSection {
  greeting: string
  cta: string
}

export interface GalleryItem {
  id: string
  src: string
  alt: string
  title: string
  description: string
  category: string
}

export interface PortfolioSection {
  heading: string
  description: string
  items: GalleryItem[]
}

export interface ContactSection {
  heading: string
  description: string
}

export interface NavItem {
  label: string
  path: string
}

export interface ContentData {
  author: Author
  navigation: NavItem[]
  hero: HeroSection
  about: AboutSection
  portfolio: PortfolioSection
  contact: ContactSection
}
