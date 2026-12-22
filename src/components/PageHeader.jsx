import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import { Link } from '../router'
import { Cube, DotGrid } from './Decor'

// Top banner for each inner page: breadcrumb, title (last word in orange) and intro.
export default function PageHeader({ eyebrow, title, accent, intro, children }) {
  return (
    <header className="relative overflow-hidden pt-[112px] pb-12 lg:pt-[128px] lg:pb-14">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(55%_70%_at_85%_10%,#ffe0c7_0%,transparent_70%)]" />
      <div className="pointer-events-none absolute -right-24 -bottom-24 -z-10 h-72 w-72 rounded-full bg-gradient-to-br from-brand/25 to-brand-600/10 blur-2xl" />
      <DotGrid className="absolute top-28 right-[8%] hidden md:block" cols={6} rows={4} />
      <Cube className="float-slow absolute top-[46%] right-[18%] hidden lg:block" size={34} />
      <Cube className="float-med absolute right-[6%] bottom-10 hidden lg:block" size={24} />

      <div className="container-x">
        <motion.nav
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-sm font-medium text-zinc-500"
        >
          <Link to="/" className="hover:text-brand">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-ink">{eyebrow}</span>
        </motion.nav>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="mt-4 max-w-3xl text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl lg:text-6xl"
        >
          {title} {accent && <span className="text-brand">{accent}</span>}
        </motion.h1>

        {intro && (
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg"
          >
            {intro}
          </motion.p>
        )}

        {children && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="mt-7"
          >
            {children}
          </motion.div>
        )}
      </div>
    </header>
  )
}
