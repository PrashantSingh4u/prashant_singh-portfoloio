import { ArrowRight, Download } from 'lucide-react'
import { Link } from '../router'
import { Cube } from './Decor'
import Reveal from './Reveal'
import { profile } from '../data'

export default function CtaBand({ title = 'Have a project or a role in mind?', text = "Send me a message. I'd be glad to hear about it." }) {
  return (
    <section className="py-14 lg:py-16">
      <div className="container-x">
        <Reveal className="relative overflow-hidden rounded-[28px] bg-gradient-to-r from-brand to-brand-700 px-6 py-10 text-white shadow-xl shadow-brand/25 sm:px-10 lg:px-14">
          <div className="pointer-events-none absolute -top-16 -right-10 h-56 w-56 rounded-full bg-white/15" />
          <div className="pointer-events-none absolute -bottom-20 left-1/3 h-48 w-48 rounded-full bg-white/10" />
          <Cube className="float-slow absolute top-6 right-[30%] hidden opacity-80 md:block" size={26} />

          <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{title}</h2>
              <p className="mt-2 text-white/85">{text}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-700 shadow-lg transition-transform hover:-translate-y-0.5"
              >
                Contact Me <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={profile.resume}
                download
                className="inline-flex items-center gap-2 rounded-full border-2 border-white/60 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Download CV <Download className="h-4 w-4" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
