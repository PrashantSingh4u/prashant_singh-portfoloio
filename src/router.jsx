// A tiny client-side router: real URLs (/projects, /about, ...) with no extra dependency.
import { useCallback, useEffect, useMemo, useState } from 'react'
import { RouterContext, normalizePath, useRouter } from './router-context'

function scrollAfterNavigate(hash) {
  requestAnimationFrame(() => {
    const el = hash && document.getElementById(hash)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
    else window.scrollTo({ top: 0, behavior: 'instant' })
  })
}

// initialPath is only passed when prerendering pages at build time (no window there).
export function RouterProvider({ children, initialPath }) {
  const [path, setPath] = useState(() => normalizePath(initialPath ?? window.location.pathname))

  useEffect(() => {
    const onPop = () => setPath(normalizePath(window.location.pathname))
    window.addEventListener('popstate', onPop)

    // Deep links like /projects#jobned: jump to the section once the page has rendered.
    const hash = window.location.hash.slice(1)
    const t = hash ? setTimeout(() => document.getElementById(hash)?.scrollIntoView(), 350) : null

    return () => {
      window.removeEventListener('popstate', onPop)
      if (t) clearTimeout(t)
    }
  }, [])

  const navigate = useCallback((to) => {
    const [rawPath, hash] = to.split('#')
    const next = normalizePath(rawPath || window.location.pathname)
    if (next + (hash ? `#${hash}` : '') !== normalizePath(window.location.pathname) + window.location.hash) {
      window.history.pushState({}, '', to)
    }
    setPath(next)
    scrollAfterNavigate(hash)
  }, [])

  const value = useMemo(() => ({ path, navigate }), [path, navigate])
  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
}

export function Link({ to, onClick, ...props }) {
  const { navigate } = useRouter()
  const handleClick = (e) => {
    onClick?.(e)
    // Let the browser handle new-tab / modified clicks.
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    navigate(to)
  }
  return <a href={to} onClick={handleClick} {...props} />
}
