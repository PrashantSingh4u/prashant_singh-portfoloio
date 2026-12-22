import { motion } from 'framer-motion'
import { ArrowRight, Atom, BarChart3, Code2, Database, Layers } from 'lucide-react'
import { GithubIcon } from './Icons'
import { Link } from '../router'
import { skills } from '../data'

const icons = { code: Code2, atom: Atom, database: Database, github: GithubIcon, layers: Layers, chart: BarChart3 }

export default function Skills() {
  return (
    <section id="skills" className="relative py-12 lg:py-14">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="inline-flex items-center gap-2.5 text-3xl font-extrabold tracking-tight sm:text-4xl">
            <span className="inline-block h-3.5 w-3.5 rounded-full border-[3px] border-brand bg-white" />
            My Skills
          </h2>
          <p className="mt-2 text-zinc-500">Technologies and tools I work with</p>
        </motion.div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {skills.map(({ title, icon, items }, i) => {
            const Icon = icons[icon]
            return (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                className="card group relative flex flex-col items-center px-4 py-6 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-brand/30 hover:shadow-xl hover:shadow-brand/10"
              >
                <span className="grid h-14 w-14 place-items-center rounded-full bg-brand-50 text-brand transition-all duration-300 group-hover:scale-110 group-hover:bg-brand group-hover:text-white">
                  <Icon className="h-7 w-7" />
                </span>
                <h3 className="mt-4 text-[15px] font-bold">{title}</h3>
                <div className="mt-3 flex flex-wrap justify-center gap-1.5">
                  {items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-zinc-50 px-2.5 py-1 text-[11.5px] font-medium text-zinc-600 ring-1 ring-zinc-100 transition-colors group-hover:bg-brand-50 group-hover:text-brand-700 group-hover:ring-brand/15"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>

        <div className="mt-8 text-center">
          <Link to="/skills" className="inline-flex items-center gap-1.5 text-sm font-bold text-brand hover:gap-2.5 transition-all">
            See every skill and where I&apos;ve used it <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
