import { ArrowUpRight, Download, Mail, Phone } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import CtaBand from '../components/CtaBand'
import { LinkedInFrame } from '../components/LinkedInProfile'
import { GithubIcon, LinkedinIcon } from '../components/Icons'
import { linkedinProfile, profile } from '../data'

export default function LinkedInPage() {
  const elsewhere = [
    { icon: GithubIcon, label: 'GitHub', value: 'PrashantSingh4u', href: profile.github, external: true },
    { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: 'Phone', value: profile.phone, href: profile.phoneHref },
    { icon: Download, label: 'Resume', value: 'Download PDF', href: profile.resume, download: true },
  ]

  return (
    <>
      <PageHeader
        eyebrow="LinkedIn"
        title="Find me on"
        accent="LinkedIn"
        intro={`${linkedinProfile.headline}, based in ${linkedinProfile.location}. Send a connection request, I'd be glad to connect.`}
      >
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#0a66c2] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(10,102,194,0.55)] transition-transform hover:-translate-y-0.5"
        >
          <LinkedinIcon className="h-4 w-4" /> Connect on LinkedIn
        </a>
      </PageHeader>

      <section className="pb-20">
        <div className="container-x">
          <LinkedInFrame className="mx-auto max-w-4xl" />
        </div>
      </section>

      <section className="py-10 lg:py-14">
        <div className="container-x">
          <Reveal>
            <span className="eyebrow">Elsewhere</span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight">Other ways to reach me</h2>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {elsewhere.map(({ icon: Icon, label, value, href, external, download }, i) => (
              <Reveal key={label} delay={i * 0.05}>
                <a
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  {...(download ? { download: true } : {})}
                  className="card group flex h-full items-center gap-4 p-5 transition-all hover:-translate-y-1 hover:border-brand/30 hover:shadow-lg hover:shadow-brand/10"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-bold tracking-wider text-zinc-400 uppercase">{label}</span>
                    <span className="block truncate text-sm font-semibold">{value}</span>
                  </span>
                  <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-zinc-300 transition-colors group-hover:text-brand" />
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
