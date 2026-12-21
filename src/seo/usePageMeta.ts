import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { content } from '@/content'
import { findPage } from './head'

/** Aktualizuje dane strony przy przejściach bez przeładowania. */
export function usePageMeta() {
  const { pathname } = useLocation()

  useEffect(() => {
    const page = findPage(pathname)
    document.title = page.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', page.description)
    document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute('href', `${content.site.url}${page.path}`)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
}
