import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Download, Menu, X } from 'lucide-react'
import { Logo } from './Icons'
import { Link } from '../router'
import { useRouter } from '../router-context'
import { pages, profile } from '../data'

export default function Navbar() {
  const { path } = useRouter()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled || open ? 'bg-white/85 shadow-[0_6px_24px_-12px_rgba(0,0,0,0.15)] backdrop-blur-lg' : 'bg-transparent'
      }`}
    >
      <nav className="container-x flex h-[72px] items-center justify-between gap-4" aria-label="Main">
        <Logo />

        <ul className="hidden items-center gap-1 lg:flex">
          {pages.map(({ path: to, label }) => {
            const active = path === to
            return (
              <li key={to} className="relative">
                <Link
                  to={to}
                  aria-current={active ? 'page' : undefined}
                  className={`relative z-10 block rounded-full px-4 py-2 text-[13px] font-semibold transition-colors ${
                    active ? 'text-white' : 'text-zinc-700 hover:text-brand'
                  }`}
                >
                  {label}
                </Link>
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-brand to-brand-600 shadow-md shadow-brand/30"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-2">
          <a href={profile.resume} download className="btn-primary hidden !px-5 !py-2.5 sm:inline-flex">
            Download CV <Download className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-full border border-zinc-200 bg-white lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-zinc-100 bg-white lg:hidden"
          >
            <ul className="container-x flex flex-col gap-1 py-4">
              {pages.map(({ path: to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    onClick={() => setOpen(false)}
                    aria-current={path === to ? 'page' : undefined}
                    className={`block rounded-xl px-4 py-3 text-sm font-semibold ${
                      path === to ? 'bg-brand-50 text-brand' : 'text-zinc-700'
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <a href={profile.resume} download className="btn-primary w-full">
                  Download CV <Download className="h-4 w-4" />
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
