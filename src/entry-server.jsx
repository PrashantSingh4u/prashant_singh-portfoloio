// Build-time renderer: turns each route into static HTML so search engines get
// real content, titles and links without running JavaScript. Used by scripts/prerender.mjs.
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import { RouterProvider } from './router.jsx'

export { pages, profile, siteUrl, linkedinProfile, work, education } from './data.js'

export function render(path) {
  return renderToString(
    <StrictMode>
      <RouterProvider initialPath={path}>
        <App />
      </RouterProvider>
    </StrictMode>,
  )
}
