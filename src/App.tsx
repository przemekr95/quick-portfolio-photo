import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from '@/components/layout/Header/Header'
import Footer from '@/components/layout/Footer/Footer'
import Hero from '@/sections/Hero/Hero'
import About from '@/sections/About/About'
import Portfolio from '@/sections/Portfolio/Portfolio'
import Contact from '@/sections/Contact/Contact'
import content from '@/assets/data/content.json'
import type { ContentData } from '@/types'

const data = content as ContentData

function HomePage() {
  return (
    <main>
      <Hero author={data.author} hero={data.hero} />
      <Portfolio portfolio={data.portfolio} />
      <About author={data.author} about={data.about} />
      <Contact author={data.author} contact={data.contact} />
    </main>
  )
}

function PortfolioPage() {
  return (
    <main>
      <div style={{ paddingTop: 'var(--header-height)' }}>
        <Portfolio portfolio={data.portfolio} />
      </div>
    </main>
  )
}

function AboutPage() {
  return (
    <main>
      <div style={{ paddingTop: 'var(--header-height)' }}>
        <About author={data.author} about={data.about} />
      </div>
    </main>
  )
}

function ContactPage() {
  return (
    <main>
      <div style={{ paddingTop: 'var(--header-height)' }}>
        <Contact author={data.author} contact={data.contact} />
      </div>
    </main>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Header authorName={data.author.name} navigation={data.navigation} />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/portfolio" element={<PortfolioPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
      <Footer author={data.author} />
    </BrowserRouter>
  )
}
