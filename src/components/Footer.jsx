import { Mail, Phone } from 'lucide-react'
import { GithubIcon, LinkedinIcon, Logo } from './Icons'
import { profile } from '../data'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-[60%] -translate-x-1/2 rounded-full bg-brand/15 blur-3xl" />
      <div className="container-x relative flex flex-col items-center justify-between gap-6 py-10 md:flex-row">
        <Logo />
        <p className="order-last text-center text-sm text-zinc-400 md:order-none">
          © {new Date().getFullYear()} Prashant Singh. All rights reserved.
        </p>
        <div className="flex gap-3">
          {[
            { href: profile.github, label: 'GitHub', icon: <GithubIcon className="h-[18px] w-[18px]" />, external: true },
            { href: profile.linkedin, label: 'LinkedIn', icon: <LinkedinIcon className="h-4 w-4" />, external: true },
            { href: `mailto:${profile.email}`, label: 'Email', icon: <Mail className="h-[18px] w-[18px]" /> },
            { href: profile.phoneHref, label: 'Phone', icon: <Phone className="h-4 w-4" /> },
          ].map(({ href, label, icon, external }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand"
            >
              {icon}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
