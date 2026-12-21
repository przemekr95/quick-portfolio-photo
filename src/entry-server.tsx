import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App'
import { content } from './content'

export { renderHead } from './seo/head'
export const pages = content.pages
export const siteUrl = content.site.url

export function render(path: string): string {
  return renderToString(
    <StaticRouter location={path}>
      <App />
    </StaticRouter>
  )
}
