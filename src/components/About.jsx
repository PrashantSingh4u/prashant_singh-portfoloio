import { motion } from 'framer-motion'
import { ArrowRight, Check, Code2, FolderOpen, Globe, GraduationCap, Trophy } from 'lucide-react'
import { DotGrid, Swoosh } from './Decor'
import { Link } from '../router'
import { aboutPoints, stats } from '../data'
import photo from '../assets/prashantpic.jpeg'

const statIcons = { cap: GraduationCap, folder: FolderOpen, trophy: Trophy, code: Code2, globe: Globe }

const reveal = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
}

export default function About({ showMore = false }) {
  return (
    <section id="about" className="relative py-14 lg:py-16">
      <Swoosh className="pointer-events-none absolute top-0 left-0 -z-10 hidden h-[520px] w-[150px] md:block lg:w-[210px]" />
      <DotGrid className="absolute right-8 bottom-6 hidden lg:block" cols={6} rows={3} />

      <div className="container-x grid items-center gap-12 lg:grid-cols-[0.85fr_1.25fr_1fr] lg:gap-10">
        {/* Photo card */}
        <motion.div {...reveal} className="relative mx-auto w-full max-w-[300px]">
          <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-[28px] bg-gradient-to-br from-brand to-brand-600" />
          <div className="relative overflow-hidden rounded-[28px] border-[6px] border-white bg-brand-50 shadow-xl">
            <img src={photo} alt="Prashant Singh" className="aspect-[4/5] w-full object-cover object-[50%_25%]" decoding="async" />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/45 to-transparent" />
            <span className="absolute right-4 bottom-3 -rotate-6 font-script text-4xl font-bold text-white drop-shadow-md">
              Developer
            </span>
          </div>
        </motion.div>

        {/* Text */}
        <motion.div {...reveal} transition={{ ...reveal.transition, delay: 0.1 }}>
          <span className="eyebrow">About Me</span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Get to Know Me</h2>
          <p className="mt-4 leading-relaxed text-zinc-600">
            I&apos;m a Computer Science Engineering student at <strong className="text-ink">Babu Banarasi Das University</strong>{' '}
            and a Web Developer at <strong className="text-ink">Alightway Solutions</strong>. I love turning ideas into live
            products, from <strong className="text-brand">Nokbyte</strong>, a QR &amp; NFC review platform for local businesses,
            to <strong className="text-brand">JobNed</strong>, an AI recruitment platform running on the edge.
          </p>
          <ul className="mt-5 space-y-2.5">
            {aboutPoints.map((point) => (
              <li key={point} className="flex items-center gap-2.5 text-[15px] text-zinc-700">
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand text-white">
                  <Check className="h-3 w-3" strokeWidth={3.5} />
                </span>
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Link to="/contact" className="btn-outline-brand">
              Let&apos;s Connect <ArrowRight className="h-4 w-4" />
            </Link>
            {showMore && (
              <Link to="/about" className="text-sm font-semibold text-zinc-600 underline-offset-4 hover:text-brand hover:underline">
                More about me
              </Link>
            )}
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          {...reveal}
          transition={{ ...reveal.transition, delay: 0.2 }}
          className="card grid grid-cols-2 gap-3 p-3"
        >
          {stats.map(({ value, label, icon }) => {
            const Icon = statIcons[icon]
            return (
              <div
                key={label}
                className="group flex flex-col items-center rounded-xl border border-zinc-100 bg-white px-3 py-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-lg hover:shadow-brand/10"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </span>
                <span className="mt-3 font-heading text-3xl font-extrabold">{value}</span>
                <span className="mt-0.5 text-[13px] font-medium text-zinc-500">{label}</span>
              </div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
