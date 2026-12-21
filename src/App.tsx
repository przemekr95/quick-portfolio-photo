import { Outlet, Route, Routes } from 'react-router-dom'
import Header from '@/components/layout/Header/Header'
import Footer from '@/components/layout/Footer/Footer'
import About from '@/sections/About/About'
import Contact from '@/sections/Contact/Contact'
import NotFound from '@/sections/NotFound/NotFound'
import PhotoWall from '@/sections/PhotoWall/PhotoWall'
import { content, photos } from '@/content'
import { usePageMeta } from '@/seo/usePageMeta'

const { author, navigation, home, about, contact, notFound } = content
const findPhoto = (slug: string) => photos.find((photo) => photo.slug === slug)

function TextPageLayout() {
  return (
    <>
      <main className="text-page">
        <Outlet />
      </main>
      <Footer author={author} />
    </>
  )
}

export default function App() {
  usePageMeta()

  return (
    <>
      <Header authorName={author.name} navigation={navigation} />
      <Routes>
        <Route
          path="/"
          element={
            <main>
              <PhotoWall home={home} photos={photos} />
            </main>
          }
        />
        <Route element={<TextPageLayout />}>
          <Route path="/o-mnie" element={<About about={about} photo={findPhoto(about.photo)} />} />
          <Route
            path="/kontakt"
            element={<Contact author={author} contact={contact} photo={findPhoto(contact.photo)} />}
          />
          <Route path="*" element={<NotFound notFound={notFound} />} />
        </Route>
      </Routes>
    </>
  )
}
