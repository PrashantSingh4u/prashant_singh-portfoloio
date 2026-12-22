import { BarChart3, Bot, CreditCard, GraduationCap, Layers, MapPin, Trophy } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import About from '../components/About'
import Reveal from '../components/Reveal'
import CtaBand from '../components/CtaBand'
import { awards, education } from '../data'

const focusAreas = [
  {
    icon: Layers,
    title: 'Full-stack web apps',
    text: 'React, Node.js and Astro applications from database to UI, like Yojna Mitra and JobNed.',
  },
  {
    icon: CreditCard,
    title: 'Payments & backend',
    text: 'REST APIs, Razorpay with webhook and HMAC-SHA256 checks, and edge runtimes on Cloudflare Workers + D1.',
  },
  {
    icon: Bot,
    title: 'AI features',
    text: 'Gemini-powered chatbots, NLP summarisation, and AI replies to Google reviews in Nokbyte.',
  },
  {
    icon: BarChart3,
    title: 'Data & dashboards',
    text: 'Usage dashboards and KPI tracking with Power BI, Excel and Google Sheets, as well as in-product analytics.',
  },
]

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="A little"
        accent="about me"
        intro="I'm Prashant: a Computer Science Engineering student at BBDU, Lucknow, and a Web Developer at Alightway Solutions. Most of my time goes into building and shipping web products."
      />

      <About />

      {/* What I work on */}
      <section className="py-14 lg:py-16">
        <div className="container-x">
          <Reveal>
            <span className="eyebrow">What I work on</span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Where I spend my time</h2>
          </Reveal>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {focusAreas.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.06} className="card group p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand/10">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="py-14 lg:py-16">
        <div className="container-x">
          <Reveal>
            <span className="eyebrow">Education</span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Where I studied</h2>
          </Reveal>
          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            {education.map((e, i) => (
              <Reveal key={e.school} delay={i * 0.08} className="card relative overflow-hidden p-6 sm:p-7">
                <div className="absolute top-0 left-0 h-full w-1.5 bg-gradient-to-b from-brand to-brand-600" />
                <div className="flex items-start gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand">
                    <GraduationCap className="h-6 w-6" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold">{e.school}</h3>
                    <p className="text-[15px] text-zinc-700">{e.degree}</p>
                    <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] font-semibold text-brand">
                      <span>{e.period}</span>
                      <span className="rounded-full bg-brand-50 px-2 py-0.5">{e.score}</span>
                      <span className="inline-flex items-center gap-1 font-medium text-zinc-500">
                        <MapPin className="h-3.5 w-3.5" /> {e.place}
                      </span>
                    </p>
                  </div>
                </div>
                <p className="mt-5 text-xs font-bold tracking-wider text-zinc-400 uppercase">Courses</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {e.courses.map((c) => (
                    <span key={c} className="rounded-full bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-600 ring-1 ring-zinc-100">
                      {c}
                    </span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="py-14 lg:py-16">
        <div className="container-x">
          <Reveal>
            <span className="eyebrow">Honors</span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Awards &amp; recognition</h2>
          </Reveal>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {awards.map((a, i) => (
              <Reveal key={a.title} delay={i * 0.06} className="card p-6">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-brand to-brand-600 text-white shadow-md shadow-brand/30">
                  <Trophy className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-bold leading-snug">{a.title}</h3>
                <p className="text-[13px] font-semibold text-brand">{a.org}</p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">{a.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
