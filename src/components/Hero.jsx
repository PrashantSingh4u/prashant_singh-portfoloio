import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Briefcase, Mail, Phone, MapPin } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './Icons'
import { Link } from '../router'
import { Blob, Cube, DotGrid } from './Decor'
import { profile } from '../data'
import photo from '../assets/prashantpic.jpeg'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
})

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setRoleIndex((i) => (i + 1) % profile.roles.length), 2600)
    return () => clearInterval(t)
  }, [])

  const [accent, rest] = profile.roles[roleIndex]

  return (
    <section id="home" className="relative overflow-hidden pt-[104px] pb-12 lg:pt-[120px] lg:pb-16">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_80%_20%,#ffe6d4_0%,transparent_70%)]" />
      <DotGrid className="absolute top-24 left-4 hidden md:block" cols={5} rows={4} />
      <DotGrid className="absolute top-32 right-6 hidden md:block" cols={5} rows={4} />

      <div className="container-x grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-8">
        {/* Left: intro */}
        <div className="relative z-10">
          <motion.span
            {...fadeUp(0)}
            className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white py-1.5 pr-3.5 pl-1.5 text-xs font-semibold text-zinc-700 shadow-sm"
          >
            <span className="grid h-6 w-6 place-items-center rounded-full bg-brand-50 text-brand">
              <Briefcase className="h-3.5 w-3.5" />
            </span>
            Web Developer at Alightway
            <span className="text-zinc-300">·</span>
            <span className="text-zinc-500">B.Tech CSE &apos;27</span>
          </motion.span>

          <motion.h1
            {...fadeUp(0.08)}
            className="mt-6 text-[44px] leading-[1.02] font-extrabold tracking-tight sm:text-6xl lg:text-[68px]"
          >
            Hi, I&apos;m
            <br />
            Prashant{' '}
            <span className="bg-gradient-to-r from-brand to-brand-600 bg-clip-text text-transparent">Singh</span>
          </motion.h1>

          <motion.p {...fadeUp(0.16)} className="mt-4 h-[40px] font-heading text-2xl font-bold sm:text-[30px]">
            I&apos;m a{' '}
            <AnimatePresence mode="wait">
              <motion.span
                key={roleIndex}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.35 }}
                className="inline-block"
              >
                <span className="text-brand">{accent}</span> {rest}
              </motion.span>
            </AnimatePresence>
          </motion.p>

          <motion.p {...fadeUp(0.24)} className="mt-5 max-w-lg text-base leading-relaxed text-zinc-600 sm:text-[17px]">
            {profile.tagline}
          </motion.p>

          <motion.div {...fadeUp(0.32)} className="mt-8 flex flex-wrap gap-3">
            <Link to="/projects" className="btn-primary">
              View My Projects <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/contact" className="btn-outline">
              Contact Me <Mail className="h-4 w-4" />
            </Link>
          </motion.div>

          <motion.div {...fadeUp(0.4)} className="mt-8 flex items-center gap-3">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="GitHub">
              <GithubIcon className="h-[18px] w-[18px]" />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="LinkedIn">
              <LinkedinIcon className="h-4 w-4" />
            </a>
            <a href={`mailto:${profile.email}`} className="social-btn" aria-label="Email">
              <Mail className="h-[18px] w-[18px]" />
            </a>
            <a href={profile.phoneHref} className="social-btn" aria-label="Phone">
              <Phone className="h-4 w-4" />
            </a>
            <span className="ml-2 hidden items-center gap-1.5 text-sm font-medium text-zinc-500 sm:inline-flex">
              <MapPin className="h-4 w-4 text-brand" /> {profile.location}
            </span>
          </motion.div>
        </div>

        {/* Right: photo composition */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto aspect-square w-full max-w-[460px] lg:max-w-[520px]"
        >
          {/* Orange blob behind */}
          <Blob className="absolute inset-0 h-full w-full drop-shadow-[0_30px_40px_rgba(255,106,19,0.35)]" />

          {/* Orbit ring */}
          <svg viewBox="0 0 600 600" className="absolute -inset-[8%] h-[116%] w-[116%]" aria-hidden="true">
            <ellipse
              cx="300"
              cy="330"
              rx="290"
              ry="105"
              fill="none"
              stroke="#ff6a13"
              strokeWidth="5"
              transform="rotate(-18 300 330)"
            />
          </svg>

          {/* Photo */}
          <div className="absolute inset-[11%] overflow-hidden rounded-[46%_54%_50%_50%/52%_48%_52%_48%] border-[6px] border-white shadow-2xl">
            <img
              src={photo}
              alt="Portrait of Prashant Singh"
              className="h-full w-full scale-[1.08] object-cover object-[50%_30%]"
              fetchPriority="high"
            />
          </div>

          {/* Floating code tile */}
          <div className="float-slow absolute top-[6%] left-[2%] grid h-16 w-16 -rotate-12 place-items-center rounded-2xl bg-ink font-mono text-xl font-bold text-white shadow-xl sm:h-20 sm:w-20 sm:text-2xl">
            &lt;/&gt;
          </div>

          {/* Floating mini editor */}
          <div className="float-med absolute right-[-2%] bottom-[14%] w-36 rounded-xl bg-ink p-3 shadow-2xl sm:w-44">
            <div className="mb-2 flex gap-1">
              <span className="h-2 w-2 rounded-full bg-red-400" />
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
            </div>
            <div className="space-y-1.5">
              <div className="h-1.5 w-[70%] rounded bg-brand" />
              <div className="h-1.5 w-[90%] rounded bg-sky-400/80" />
              <div className="h-1.5 w-[55%] rounded bg-emerald-400/80" />
              <div className="h-1.5 w-[80%] rounded bg-zinc-500" />
              <div className="h-1.5 w-[40%] rounded bg-brand/70" />
            </div>
          </div>

          {/* Badge */}
          <div className="absolute bottom-[3%] left-[4%] flex items-center gap-2.5 rounded-2xl bg-white px-3.5 py-2.5 shadow-xl">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-50 text-lg">🏆</span>
            <div className="leading-tight">
              <p className="text-xs font-bold">Hackathon Winner</p>
              <p className="text-[11px] text-zinc-500">Kalpathon · IEEE</p>
            </div>
          </div>

          <Cube className="float-med absolute top-[30%] left-[-4%]" size={30} />
          <Cube className="float-slow absolute top-[14%] right-[2%]" size={26} />
          <Cube className="float-med absolute right-[8%] bottom-[-2%]" size={38} />
        </motion.div>
      </div>
    </section>
  )
}
