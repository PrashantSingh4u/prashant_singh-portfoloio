import { ArrowRight, Atom, BarChart3, Cloud, Code2, Database, Layers } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import CtaBand from '../components/CtaBand'
import { GithubIcon } from '../components/Icons'
import { Link } from '../router'
import { skillGroups, skillUsage } from '../data'

const icons = { code: Code2, atom: Atom, database: Database, cloud: Cloud, github: GithubIcon, layers: Layers, chart: BarChart3 }

const projectAnchors = {
  JobNed: '/projects#jobned',
  Nokbyte: '/projects#nokbyte',
  'Yojna Mitra': '/projects#yojna-mitra',
  'AI Blog Summarizer': '/projects#blog-summarizer',
  'Alightway Solutions': '/experience',
}

export default function SkillsPage() {
  const total = skillGroups.reduce((n, g) => n + g.items.length, 0)

  return (
    <>
      <PageHeader
        eyebrow="Skills"
        title="The tools I"
        accent="build with"
        intro="Everything from my resume, grouped by area, plus where each part of the stack has been used in real projects."
      >
        <div className="flex flex-wrap gap-3 text-sm font-semibold">
          <span className="rounded-full bg-white px-4 py-2 shadow-sm ring-1 ring-zinc-100">
            <span className="text-brand">{total}</span> skills &amp; tools
          </span>
          <span className="rounded-full bg-white px-4 py-2 shadow-sm ring-1 ring-zinc-100">
            <span className="text-brand">{skillGroups.length}</span> areas
          </span>
          <span className="rounded-full bg-white px-4 py-2 shadow-sm ring-1 ring-zinc-100">
            Used in <span className="text-brand">{skillUsage.length}</span> projects
          </span>
        </div>
      </PageHeader>

      <section className="pb-14 lg:pb-16">
        <div className="container-x grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map(({ title, icon, items }, i) => {
            const Icon = icons[icon]
            const wide = items.length > 8
            return (
              <Reveal
                key={title}
                delay={(i % 3) * 0.06}
                className={`card group p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-xl hover:shadow-brand/10 ${
                  wide ? 'md:col-span-2 lg:col-span-3' : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </span>
                  <div>
                    <h2 className="text-lg font-bold">{title}</h2>
                    <p className="text-xs font-medium text-zinc-400">{items.length} items</p>
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-zinc-50 px-3 py-1.5 text-[13px] font-medium text-zinc-700 ring-1 ring-zinc-100 transition-colors group-hover:bg-brand-50 group-hover:text-brand-700 group-hover:ring-brand/15"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </Reveal>
            )
          })}
        </div>
      </section>

      {/* Skills in action */}
      <section className="py-14 lg:py-16">
        <div className="mx-auto w-full max-w-[1240px] px-3 sm:px-5">
          <div className="relative overflow-hidden rounded-[32px] bg-ink px-6 py-12 text-white sm:px-10 lg:rounded-[44px] lg:px-12">
            <div className="pointer-events-none absolute -top-32 -right-24 h-80 w-80 rounded-full bg-brand/25 blur-3xl" />
            <Reveal className="relative">
              <span className="eyebrow">In practice</span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Where I&apos;ve used them</h2>
              <p className="mt-3 max-w-xl text-zinc-300">The stack behind each project and my day-to-day work.</p>
            </Reveal>

            <div className="relative mt-8 divide-y divide-white/10 rounded-2xl bg-white/[0.04] ring-1 ring-white/10">
              {skillUsage.map(({ name, where, tech }, i) => (
                <Reveal key={name} delay={i * 0.05} className="grid gap-3 p-5 sm:p-6 md:grid-cols-[230px_1fr_auto] md:items-center">
                  <div>
                    <h3 className="text-lg font-bold">{name}</h3>
                    <p className="text-sm text-zinc-400">{where}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {tech.map((t) => (
                      <span key={t} className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-zinc-100">
                        {t}
                      </span>
                    ))}
                  </div>
                  <Link
                    to={projectAnchors[name]}
                    className="inline-flex items-center gap-1 text-sm font-bold whitespace-nowrap text-brand transition-all hover:gap-2"
                  >
                    Details <ArrowRight className="h-4 w-4" />
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
