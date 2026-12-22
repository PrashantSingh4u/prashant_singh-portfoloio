import { useCallback, useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Check, ChevronDown, X } from 'lucide-react'
import { GithubIcon } from './Icons'
import ProjectArt from './ProjectArt'
import { profile, projects } from '../data'

const FEATURED_COUNT = 3

function Preview({ project, className = '' }) {
  return (
    <div className={`relative overflow-hidden bg-zinc-100 ${className}`}>
      {project.image ? (
        <img
          src={project.image}
          alt={`${project.title} website screenshot`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="h-full w-full transition-transform duration-500 group-hover:scale-105">
          <ProjectArt type={project.art} />
        </div>
      )}
      {project.live && (
        <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold tracking-wide text-emerald-700 shadow">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" /> LIVE
        </span>
      )}
    </div>
  )
}

function ProjectCard({ project, onOpen, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group flex flex-col overflow-hidden rounded-2xl bg-white text-ink shadow-xl ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-brand/25"
    >
      <button type="button" onClick={() => onOpen(project)} className="block text-left" aria-label={`Open ${project.title} details`}>
        <Preview project={project} className="aspect-[16/9]" />
      </button>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-lg font-bold">{project.title}</h3>
        <p className="mt-0.5 text-[13px] leading-snug text-zinc-500">{project.subtitle}</p>
        <div className="mt-auto flex h-12 items-end justify-between">
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="inline-flex items-center gap-1 text-[13px] font-bold text-brand transition-all group-hover:gap-2"
          >
            View Project <ArrowRight className="h-3.5 w-3.5" />
          </button>
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="grid h-8 w-8 place-items-center rounded-full bg-brand-50 text-brand transition-colors hover:bg-brand hover:text-white"
              aria-label={`Visit ${project.title}`}
            >
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.97 }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute top-3 right-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-white/95 text-ink shadow-md transition-colors hover:bg-brand hover:text-white"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>

            <Preview project={project} className="aspect-[16/8]" />

            <div className="p-6 sm:p-8">
              <span className="eyebrow">{project.subtitle}</span>
              <h3 id="project-modal-title" className="mt-1 text-2xl font-extrabold sm:text-3xl">
                {project.title}
              </h3>
              <p className="mt-3 leading-relaxed text-zinc-600">{project.summary}</p>

              <h4 className="mt-6 text-sm font-bold tracking-wide text-zinc-400 uppercase">What I built</h4>
              <ul className="mt-3 space-y-2.5">
                {project.highlights.map((h) => (
                  <li key={h} className="flex gap-2.5 text-[15px] leading-relaxed text-zinc-700">
                    <span className="mt-1 grid h-4.5 w-4.5 shrink-0 place-items-center rounded-full bg-brand text-white">
                      <Check className="h-3 w-3" strokeWidth={3.5} />
                    </span>
                    {h}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.tags.map((t) => (
                  <span key={t} className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                {project.url && (
                  <a href={project.url} target="_blank" rel="noopener noreferrer" className="btn-primary">
                    {project.live ? `Visit ${project.urlLabel}` : project.urlLabel} <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
                <button type="button" onClick={onClose} className="btn-outline">
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default function Projects() {
  const [selected, setSelected] = useState(null)
  const [showAll, setShowAll] = useState(false)
  const closeModal = useCallback(() => setSelected(null), [])

  const featured = projects.slice(0, FEATURED_COUNT)
  const more = projects.slice(FEATURED_COUNT)

  return (
    <section id="projects" className="relative py-12 lg:py-16">
      <div className="mx-auto w-full max-w-[1240px] px-3 sm:px-5">
        <div className="relative overflow-hidden rounded-[32px] bg-ink px-6 py-12 text-white sm:px-10 lg:rounded-[44px] lg:px-12 lg:py-14">
          {/* Glow + accents */}
          <div className="pointer-events-none absolute -top-32 -left-24 h-80 w-80 rounded-full bg-brand/30 blur-3xl" />
          <div className="pointer-events-none absolute -right-20 -bottom-32 h-80 w-80 rounded-full bg-brand/20 blur-3xl" />

          <div className="relative grid gap-10 lg:grid-cols-[0.9fr_2.6fr] lg:items-center lg:gap-8">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="eyebrow">My Work</span>
              <h2 className="mt-2 text-4xl leading-[1.05] font-extrabold tracking-tight sm:text-5xl">
                Featured
                <br />
                Projects
              </h2>
              <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-zinc-300">
                Real products with real users: two of them live on the web today.
              </p>
              <button type="button" onClick={() => setShowAll((v) => !v)} className="btn-primary mt-7" aria-expanded={showAll}>
                {showAll ? 'Show Less' : 'Explore All Projects'}
                {showAll ? <ChevronDown className="h-4 w-4 rotate-180" /> : <ArrowRight className="h-4 w-4" />}
              </button>
            </motion.div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((p, i) => (
                <ProjectCard key={p.id} project={p} index={i} onOpen={setSelected} />
              ))}
            </div>
          </div>

          <AnimatePresence initial={false}>
            {showAll && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.4 }}
                className="relative overflow-hidden"
              >
                <div className="grid pt-5 lg:grid-cols-[0.9fr_2.6fr] lg:gap-8">
                  <div className="hidden lg:block" />
                  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {more.map((p, i) => (
                      <ProjectCard key={p.id} project={p} index={i} onOpen={setSelected} />
                    ))}
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex min-h-[260px] flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-white/20 p-6 text-center transition-colors hover:border-brand hover:bg-white/5"
                    >
                      <span className="grid h-14 w-14 place-items-center rounded-full bg-white/10 transition-colors group-hover:bg-brand">
                        <GithubIcon className="h-7 w-7" />
                      </span>
                      <span className="text-lg font-bold">More on GitHub</span>
                      <span className="text-sm text-zinc-400">Games, scrapers, hackathon builds and experiments</span>
                      <span className="inline-flex items-center gap-1 text-sm font-bold text-brand">
                        PrashantSingh4u <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </a>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <ProjectModal project={selected} onClose={closeModal} />
    </section>
  )
}
