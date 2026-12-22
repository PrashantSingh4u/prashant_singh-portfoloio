import { motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bell,
  Briefcase,
  Building2,
  Download,
  Home,
  Lock,
  MapPin,
  MessageSquareText,
  RotateCw,
  Search,
  ShieldCheck,
  Users,
} from 'lucide-react'
import { LinkedinIcon } from './Icons'
import { Blob, DotGrid } from './Decor'
import { linkedinProfile as li, profile } from '../data'
import photo from '../assets/prashantpic.jpeg'

const LI_BLUE = '#0a66c2'

// Vector redraw of Prashant's LinkedIn banner.
function Banner() {
  return (
    <svg viewBox="0 0 990 247" className="block h-auto w-full" role="img" aria-label="Hello, my name is Prashant. Nice to meet you.">
      <defs>
        <pattern id="li-dots" width="26" height="26" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.4" fill="#3a3a3a" />
        </pattern>
        <linearGradient id="li-line" x1="0" x2="1">
          <stop offset="0" stopColor="#3b5bdb" />
          <stop offset="1" stopColor="#e64980" />
        </linearGradient>
        <linearGradient id="li-circle" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f783ac" />
          <stop offset="1" stopColor="#38d9a9" />
        </linearGradient>
        <linearGradient id="li-square" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7048e8" />
          <stop offset="1" stopColor="#f06595" />
        </linearGradient>
      </defs>
      <rect width="990" height="247" fill="#000" />
      <rect width="990" height="247" fill="url(#li-dots)" />
      <path d="M0 67 H248 V0" fill="none" stroke="url(#li-line)" strokeWidth="2" />
      <circle cx="905" cy="-15" r="198" fill="none" stroke="#c2255c" strokeWidth="1.6" opacity="0.85" />
      <path d="M897 178 V247" stroke="#c2255c" strokeWidth="1.6" opacity="0.85" />
      <path d="M784 140 L692 210 L745 247" fill="none" stroke="#c2255c" strokeWidth="1.6" opacity="0.7" />
      <circle cx="387" cy="97" r="16" fill="url(#li-circle)" />
      <rect x="415" y="81" width="31" height="31" fill="url(#li-square)" />
      <polygon points="458,97 479,81 479,113" fill="#fa5252" />
      <text x="364" y="141" fill="#fff" fontFamily="Inter, Arial, sans-serif" fontSize="19" fontWeight="800" fontStyle="italic">
        Hello, my name is Prashant.
      </text>
      <text x="364" y="163" fill="#e5e5e5" fontFamily="Inter, Arial, sans-serif" fontSize="17">
        Nice to meet you.
      </text>
    </svg>
  )
}

function BrowserFrame() {
  const navItems = [
    { icon: Home, label: 'Home' },
    { icon: Users, label: 'Network' },
    { icon: Briefcase, label: 'Jobs' },
    { icon: MessageSquareText, label: 'Messaging' },
    { icon: Bell, label: 'Notifications' },
  ]

  return (
    <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-[0_30px_60px_-20px_rgba(0,0,0,0.25)] transition-all duration-500 group-hover:-translate-y-1.5 group-hover:shadow-[0_40px_70px_-20px_rgba(10,102,194,0.35)]">
      {/* Browser chrome */}
      <div className="flex items-center gap-3 border-b border-zinc-200 bg-zinc-100 px-4 py-2.5">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        </div>
        <div className="hidden items-center gap-2.5 text-zinc-400 sm:flex" aria-hidden="true">
          <ArrowLeft className="h-4 w-4" />
          <ArrowRight className="h-4 w-4" />
          <RotateCw className="h-3.5 w-3.5" />
        </div>
        <div className="flex min-w-0 flex-1 items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs text-zinc-700 ring-1 ring-zinc-200">
          <Lock className="h-3 w-3 shrink-0 text-zinc-400" />
          <span className="truncate">{li.handle}</span>
        </div>
      </div>

      {/* LinkedIn top bar */}
      <div className="flex items-center gap-3 border-b border-zinc-200 bg-white px-4 py-2" aria-hidden="true">
        <LinkedinIcon className="h-7 w-7 shrink-0" style={{ color: LI_BLUE }} />
        <div className="flex h-8 w-36 items-center gap-2 rounded-md bg-[#edf3f8] px-2.5 text-xs text-zinc-500">
          <Search className="h-3.5 w-3.5" /> Search
        </div>
        <div className="ml-auto hidden items-center gap-5 text-zinc-500 md:flex">
          {navItems.map(({ icon: Icon, label }) => (
            <span key={label} className="flex flex-col items-center gap-0.5">
              <Icon className="h-4.5 w-4.5" />
              <span className="text-[10px]">{label}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Profile page */}
      <div className="bg-[#f4f2ee] p-3 sm:p-4">
        <div className="overflow-hidden rounded-xl bg-white ring-1 ring-black/5">
          <div className="relative">
            <Banner />
            <img
              src={photo}
              alt="Prashant Singh's LinkedIn profile photo"
              decoding="async"
              className="absolute bottom-0 left-[4%] aspect-square w-[22%] translate-y-1/2 rounded-full border-4 border-white object-cover object-[50%_30%] shadow-md"
            />
          </div>

          <div className="px-4 pt-[13%] pb-5 sm:px-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <h3 className="flex flex-wrap items-center gap-x-2 gap-y-1 font-sans text-xl font-semibold text-zinc-900 sm:text-2xl">
                  {li.name}
                  <ShieldCheck className="h-5 w-5 text-zinc-600" aria-label="Verified" />
                  <span className="text-sm font-normal text-zinc-500">{li.pronouns}</span>
                </h3>
                <p className="mt-1 text-[15px] text-zinc-900">{li.headline}</p>
                <p className="mt-1 text-[13px] text-zinc-500">
                  {li.location} · <span className="font-semibold" style={{ color: LI_BLUE }}>Contact info</span>
                </p>
                <p className="mt-1.5 text-[13px] font-semibold" style={{ color: LI_BLUE }}>
                  {li.connections}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2 text-sm font-semibold text-zinc-900">
                <span className="grid h-8 w-8 place-items-center rounded bg-zinc-100 text-zinc-600">
                  <Building2 className="h-4 w-4" />
                </span>
                {li.company}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2" aria-hidden="true">
              <span className="rounded-full px-4 py-1.5 text-sm font-semibold text-white" style={{ background: LI_BLUE }}>
                Connect
              </span>
              <span className="rounded-full border px-4 py-1.5 text-sm font-semibold" style={{ borderColor: LI_BLUE, color: LI_BLUE }}>
                Message
              </span>
              <span className="rounded-full border border-zinc-400 px-4 py-1.5 text-sm font-semibold text-zinc-600">More</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function LinkedInProfile() {
  const facts = [
    { icon: Briefcase, text: 'Web Developer at Alightway Solutions' },
    { icon: MapPin, text: 'Lucknow, Uttar Pradesh, India' },
    { icon: Users, text: '500+ connections' },
  ]

  return (
    <section id="linkedin" className="relative overflow-hidden py-14 lg:py-20">
      <DotGrid className="absolute top-10 left-6 hidden lg:block" cols={5} rows={4} />

      <div className="container-x grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow">LinkedIn</span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Let&apos;s Connect on <span style={{ color: LI_BLUE }}>LinkedIn</span>
          </h2>
          <p className="mt-4 max-w-md leading-relaxed text-zinc-600">
            I share what I&apos;m building, from Nokbyte and JobNed to hackathon projects. Follow along or send me a
            connection request. I&apos;m always happy to talk tech and opportunities.
          </p>

          <ul className="mt-6 space-y-3">
            {facts.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-[15px] font-medium text-zinc-700">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-50 text-brand">
                  <Icon className="h-4 w-4" />
                </span>
                {text}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
              style={{ background: LI_BLUE, boxShadow: '0 10px 24px -8px rgba(10,102,194,0.55)' }}
            >
              <LinkedinIcon className="h-4 w-4" /> Connect on LinkedIn
            </a>
            <a href={profile.resume} download className="btn-outline">
              Download CV <Download className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        <LinkedInFrame />
      </div>
    </section>
  )
}

// The clickable browser-window frame with the LinkedIn-style profile card.
export function LinkedInFrame({ className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotate: 1.5 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`relative ${className}`}
    >
      <Blob className="pointer-events-none absolute -top-10 -right-10 -z-10 h-56 w-56 opacity-90 sm:h-72 sm:w-72" path="b" />
      <div className="pointer-events-none absolute -bottom-8 -left-8 -z-10 h-40 w-40 rounded-full bg-[#0a66c2]/10 blur-2xl" />

      <a
        href={profile.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="group block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
        aria-label="Open Prashant Singh's LinkedIn profile"
      >
        <BrowserFrame />
        <span className="absolute -bottom-5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-semibold whitespace-nowrap text-white shadow-xl transition-colors group-hover:bg-[#0a66c2]">
          View full profile <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </a>
    </motion.div>
  )
}
