import { useCallback, useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, ArrowRight, Briefcase, GraduationCap, Rocket, School, Trophy } from 'lucide-react'
import { Link } from '../router'
import { awards, journey } from '../data'

const icons = { briefcase: Briefcase, cap: GraduationCap, rocket: Rocket, school: School, trophy: Trophy }

function Timeline() {
  return (
    <div>
      <h2 className="inline-flex items-center gap-2.5 text-3xl font-extrabold tracking-tight">
        <span className="inline-block h-3.5 w-3.5 rounded-full border-[3px] border-brand bg-white" />
        My Experience
      </h2>
      <p className="mt-1 text-zinc-500">A journey of learning, building and growth</p>

      <ol className="relative mt-8 space-y-7 border-l-2 border-brand-100 pl-8">
        {journey.map(({ title, period, icon, points }, i) => {
          const Icon = icons[icon]
          return (
            <motion.li
              key={title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="relative"
            >
              <span className="absolute top-3 -left-[41px] h-4 w-4 rounded-full border-[3px] border-white bg-brand shadow ring-2 ring-brand/30" />
              <div className="flex gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand">
                  <Icon className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="text-base leading-snug font-bold">{title}</h3>
                  <p className="text-[13px] font-semibold text-brand">{period}</p>
                  <ul className="mt-1.5 space-y-1">
                    {points.map((p) => (
                      <li key={p} className="text-sm leading-relaxed text-zinc-600">
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.li>
          )
        })}
      </ol>

      <Link to="/experience" className="mt-8 inline-flex items-center gap-1.5 text-sm font-bold text-brand transition-all hover:gap-2.5">
        Full experience, education &amp; awards <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  )
}

function AwardsCarousel() {
  const [index, setIndex] = useState(0)
  const [dir, setDir] = useState(1)
  const [paused, setPaused] = useState(false)

  const go = useCallback((step) => {
    setDir(step)
    setIndex((i) => (i + step + awards.length) % awards.length)
  }, [])

  useEffect(() => {
    if (paused) return
    const t = setInterval(() => go(1), 5000)
    return () => clearInterval(t)
  }, [paused, go])

  const award = awards[index]

  return (
    <div id="awards" className="text-center">
      <h2 className="text-3xl font-extrabold tracking-tight">Honors &amp; Awards</h2>
      <p className="mt-1 text-zinc-500">Recognition from hackathons and competitions</p>

      <div
        className="mt-8 flex items-center gap-3 sm:gap-5"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <button
          type="button"
          onClick={() => go(-1)}
          className="social-btn shrink-0"
          aria-label="Previous award"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>

        <div className="card relative min-h-[230px] flex-1 overflow-hidden p-7 text-left">
          <span className="pointer-events-none absolute -top-4 right-3 font-heading text-[110px] leading-none font-black text-brand-50 select-none">
            &ldquo;
          </span>
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={index}
              custom={dir}
              initial={{ opacity: 0, x: dir * 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -40 }}
              transition={{ duration: 0.35 }}
              className="relative"
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand to-brand-600 text-white shadow-lg shadow-brand/30">
                <Trophy className="h-6 w-6" />
              </span>
              <h3 className="mt-4 text-lg font-bold">{award.title}</h3>
              <p className="text-[13px] font-semibold text-brand">{award.org}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-zinc-600">{award.text}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        <button type="button" onClick={() => go(1)} className="social-btn shrink-0" aria-label="Next award">
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-5 flex justify-center gap-2">
        {awards.map((a, i) => (
          <button
            key={a.title}
            type="button"
            onClick={() => {
              setDir(i > index ? 1 : -1)
              setIndex(i)
            }}
            className={`h-2.5 rounded-full transition-all ${i === index ? 'w-7 bg-brand' : 'w-2.5 bg-brand/25 hover:bg-brand/50'}`}
            aria-label={`Show award ${i + 1}`}
            aria-current={i === index}
          />
        ))}
      </div>
    </div>
  )
}

const facts = [
  { label: 'Currently', value: 'Web Developer @ Alightway' },
  { label: 'Graduating', value: 'July 2027 · B.Tech CSE' },
  { label: 'Based in', value: 'Lucknow, India' },
  { label: 'Live products', value: 'nokbyte.com · jobned.com' },
]

function QuickFacts() {
  return (
    <motion.dl
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-zinc-200/70 ring-1 ring-zinc-200/70"
    >
      {facts.map(({ label, value }) => (
        <div key={label} className="bg-white px-5 py-4">
          <dt className="text-[11px] font-bold tracking-wider text-brand uppercase">{label}</dt>
          <dd className="mt-1 text-sm font-semibold text-ink">{value}</dd>
        </div>
      ))}
    </motion.dl>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="relative py-16 lg:py-20">
      <div className="container-x grid gap-14 lg:grid-cols-2 lg:gap-0">
        <div className="lg:border-r lg:border-zinc-200 lg:pr-14">
          <Timeline />
        </div>
        <div className="lg:pl-14">
          <AwardsCarousel />
          <QuickFacts />
        </div>
      </div>
    </section>
  )
}
