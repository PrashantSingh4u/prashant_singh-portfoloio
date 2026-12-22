import { Mail, Phone } from 'lucide-react'
import { GithubIcon, LinkedinIcon, Logo } from './Icons'
import { Link } from '../router'
import { pages, profile } from '../data'

export default function Footer() {
  const socials = [
    { href: profile.github, label: 'GitHub', icon: <GithubIcon className="h-[18px] w-[18px]" />, external: true },
    { href: profile.linkedin, label: 'LinkedIn', icon: <LinkedinIcon className="h-4 w-4" />, external: true },
    { href: `mailto:${profile.email}`, label: 'Email', icon: <Mail className="h-[18px] w-[18px]" /> },
    { href: profile.phoneHref, label: 'Phone', icon: <Phone className="h-4 w-4" /> },
  ]

  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-[60%] -translate-x-1/2 rounded-full bg-brand/15 blur-3xl" />
      <div className="container-x relative">
        <div className="flex flex-col items-center justify-between gap-6 border-b border-white/10 py-10 md:flex-row">
          <Logo />
          <nav aria-label="Footer">
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-medium text-zinc-400">
              {pages.map(({ path, label }) => (
                <li key={path}>
                  <Link to={path} className="transition-colors hover:text-brand">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex gap-3">
            {socials.map(({ href, label, icon, external }) => (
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
        <p className="py-6 text-center text-sm text-zinc-500">© {new Date().getFullYear()} Prashant Singh. All rights reserved.</p>
      </div>
    </footer>
  )
}
