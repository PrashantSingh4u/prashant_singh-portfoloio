import { ArrowRight, ArrowUpRight, Briefcase, Check } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import CtaBand from '../components/CtaBand'
import { ProjectPreview } from '../components/Projects'
import { GithubIcon } from '../components/Icons'
import { Link } from '../router'
import { profile, projects, work } from '../data'

function CaseStudy({ project, index }) {
  const flip = index % 2 === 1
  return (
    <article id={project.id} className="py-10 lg:py-14">
      <div className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-14 ${flip ? 'lg:[&>*:first-child]:order-2' : ''}`}>
        <Reveal className="group relative">
          <div className="absolute -inset-3 -z-10 rounded-[30px] bg-gradient-to-br from-brand/20 to-brand-600/5 blur-xl" />
          {project.url ? (
            <a href={project.url} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-3xl shadow-2xl ring-1 ring-black/5" aria-label={`Open ${project.title}`}>
              <ProjectPreview project={project} className="aspect-[16/9]" />
            </a>
          ) : (
            <div className="overflow-hidden rounded-3xl shadow-2xl ring-1 ring-black/5">
              <ProjectPreview project={project} className="aspect-[16/9]" />
            </div>
          )}
        </Reveal>

        <Reveal delay={0.08}>
          <div className="flex items-center gap-3">
            <span className="font-heading text-5xl font-black text-brand-100">{String(index + 1).padStart(2, '0')}</span>
            <span className="eyebrow">{project.subtitle}</span>
          </div>
          <h2 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">{project.title}</h2>
          <p className="mt-3 leading-relaxed text-zinc-600">{project.summary}</p>

          <ul className="mt-5 space-y-2.5">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-2.5 text-[15px] leading-relaxed text-zinc-700">
                <span className="mt-1 grid h-4.5 w-4.5 shrink-0 place-items-center rounded-full bg-brand text-white">
                  <Check className="h-3 w-3" strokeWidth={3.5} />
                </span>
                {h}
              </li>
            ))}
          </ul>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <span key={t} className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                {t}
              </span>
            ))}
          </div>

          {project.url && (
            <a href={project.url} target="_blank" rel="noopener noreferrer" className="btn-primary mt-7">
              {project.live ? `Visit ${project.urlLabel}` : project.urlLabel}
              {project.live ? <ArrowUpRight className="h-4 w-4" /> : <GithubIcon className="h-4 w-4" />}
            </a>
          )}
        </Reveal>
      </div>
    </article>
  )
}

export default function ProjectsPage() {
  const liveCount = projects.filter((p) => p.live).length

  return (
    <>
      <PageHeader
        eyebrow="Projects"
        title="Things I've"
        accent="built"
        intro="Two products live on the web, an AI platform for government schemes, a Chrome extension, and client platforms I work on at Alightway Solutions."
      >
        <div className="flex flex-wrap gap-2">
          {projects.map((p) => (
            <a
              key={p.id}
              href={`#${p.id}`}
              className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold shadow-sm ring-1 ring-zinc-100 transition-colors hover:text-brand hover:ring-brand/30"
            >
              {p.live && <span className="h-2 w-2 rounded-full bg-emerald-500" />}
              {p.title}
            </a>
          ))}
          <span className="inline-flex items-center rounded-full px-2 py-2 text-sm text-zinc-500">
            {liveCount} live · {projects.length} total
          </span>
        </div>
      </PageHeader>

      <div className="container-x divide-y divide-zinc-200/70">
        {projects.map((p, i) => (
          <CaseStudy key={p.id} project={p} index={i} />
        ))}
      </div>

      {/* Client work at Alightway */}
      <section className="py-14 lg:py-16">
        <div className="container-x">
          <Reveal className="card relative overflow-hidden p-7 sm:p-10">
            <div className="pointer-events-none absolute -top-20 -right-20 h-60 w-60 rounded-full bg-brand/10 blur-2xl" />
            <div className="relative grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-center">
              <div>
                <span className="eyebrow">Client work</span>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight">At {work.company}</h2>
                <p className="mt-3 leading-relaxed text-zinc-600">
                  Besides JobNed, I build enterprise CRM modules and backend APIs for production platforms, and keep them
                  fast: sub-second loads, solid SEO and reliable database operations.
                </p>
                <Link to="/experience" className="btn-outline-brand mt-6">
                  See my experience <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {work.products.map((name) => (
                  <div key={name} className="flex items-center gap-3 rounded-2xl border border-zinc-100 bg-white p-4 shadow-sm">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand">
                      <Briefcase className="h-5 w-5" />
                    </span>
                    <span className="text-sm font-bold">{name}</span>
                  </div>
                ))}
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-2xl bg-ink p-4 text-white shadow-sm transition-colors hover:bg-brand"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/10">
                    <GithubIcon className="h-5 w-5" />
                  </span>
                  <span className="text-sm font-bold">More on GitHub</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand title="Want something like this built?" text="Tell me what you have in mind and I'll get back to you." />
    </>
  )
}
