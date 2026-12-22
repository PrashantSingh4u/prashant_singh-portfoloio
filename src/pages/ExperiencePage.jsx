import { Briefcase, Check, GraduationCap, Trophy } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import CtaBand from '../components/CtaBand'
import { awards, education, work } from '../data'

export default function ExperiencePage() {
  return (
    <>
      <PageHeader
        eyebrow="Experience"
        title="Work, study"
        accent="& awards"
        intro="Where I work, what I studied, and the hackathons along the way."
      />

      {/* Work */}
      <section className="pb-14 lg:pb-16">
        <div className="container-x">
          <Reveal>
            <span className="eyebrow">Work</span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Professional experience</h2>
          </Reveal>

          <Reveal delay={0.06} className="card relative mt-8 overflow-hidden p-6 sm:p-9">
            <div className="absolute top-0 left-0 h-full w-1.5 bg-gradient-to-b from-brand to-brand-600" />
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-4">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand to-brand-600 text-white shadow-lg shadow-brand/30">
                  <Briefcase className="h-7 w-7" />
                </span>
                <div>
                  <h3 className="text-xl font-extrabold sm:text-2xl">{work.role}</h3>
                  <p className="text-[15px] font-semibold text-zinc-700">{work.company}</p>
                </div>
              </div>
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-brand-50 px-4 py-1.5 text-sm font-bold text-brand">
                <span className="h-2 w-2 rounded-full bg-brand" /> {work.period}
              </span>
            </div>

            <ul className="mt-6 space-y-3">
              {work.points.map((p) => (
                <li key={p} className="flex gap-3 text-[15px] leading-relaxed text-zinc-700">
                  <span className="mt-1 grid h-4.5 w-4.5 shrink-0 place-items-center rounded-full bg-brand text-white">
                    <Check className="h-3 w-3" strokeWidth={3.5} />
                  </span>
                  {p}
                </li>
              ))}
            </ul>

            <div className="mt-7 grid gap-6 border-t border-zinc-100 pt-6 md:grid-cols-2">
              <div>
                <p className="text-xs font-bold tracking-wider text-zinc-400 uppercase">Products & platforms</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {work.products.map((p) => (
                    <span key={p} className="rounded-full bg-ink px-3 py-1 text-xs font-semibold text-white">
                      {p}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs font-bold tracking-wider text-zinc-400 uppercase">Technologies</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {work.tech.map((t) => (
                    <span key={t} className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Education timeline */}
      <section className="py-14 lg:py-16">
        <div className="container-x">
          <Reveal>
            <span className="eyebrow">Education</span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Academic journey</h2>
          </Reveal>

          <ol className="relative mt-8 space-y-6 border-l-2 border-brand-100 pl-8 sm:ml-4">
            {education.map((e, i) => (
              <Reveal as="li" key={e.school} delay={i * 0.08} className="relative">
                <span className="absolute top-6 -left-[41px] h-4 w-4 rounded-full border-[3px] border-white bg-brand shadow ring-2 ring-brand/30" />
                <div className="card p-6">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-start gap-3">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand">
                        <GraduationCap className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="text-lg font-bold">{e.degree}</h3>
                        <p className="text-sm text-zinc-600">
                          {e.school}, {e.place}
                        </p>
                      </div>
                    </div>
                    <div className="flex shrink-0 flex-wrap gap-2 text-xs font-bold">
                      <span className="rounded-full bg-brand-50 px-3 py-1 text-brand">{e.period}</span>
                      <span className="rounded-full bg-ink px-3 py-1 text-white">{e.score}</span>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {e.courses.map((c) => (
                      <span key={c} className="rounded-full bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-600 ring-1 ring-zinc-100">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Awards */}
      <section className="py-14 lg:py-16">
        <div className="mx-auto w-full max-w-[1240px] px-3 sm:px-5">
          <div className="relative overflow-hidden rounded-[32px] bg-ink px-6 py-12 text-white sm:px-10 lg:rounded-[44px] lg:px-12">
            <div className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-brand/25 blur-3xl" />
            <Reveal className="relative">
              <span className="eyebrow">Honors</span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Hackathons &amp; awards</h2>
            </Reveal>
            <div className="relative mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {awards.map((a, i) => (
                <Reveal key={a.title} delay={i * 0.06} className="rounded-2xl bg-white/[0.06] p-6 ring-1 ring-white/10 transition-colors hover:bg-white/[0.1]">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-brand to-brand-600 text-white">
                    <Trophy className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-bold leading-snug">{a.title}</h3>
                  <p className="text-[13px] font-semibold text-brand">{a.org}</p>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">{a.text}</p>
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
