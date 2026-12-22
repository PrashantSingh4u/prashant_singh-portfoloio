import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { AlertCircle, ArrowRight, CheckCircle2, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './Icons'
import { profile } from '../data'

// Web3Forms access key (public by design; it only allows sending to Prashant's inbox).
const WEB3FORMS_ACCESS_KEY = '2d949dc4-df4c-413e-a2f4-2f38e86919e1'

const empty = { name: '', email: '', message: '' }

function PaperPlane() {
  return (
    <div className="pointer-events-none relative hidden h-40 sm:block" aria-hidden="true">
      <svg viewBox="0 0 320 160" className="absolute inset-0 h-full w-full">
        <path
          d="M10,140 C70,150 90,90 140,105 C190,120 170,60 230,50"
          fill="none"
          stroke="#ff6a13"
          strokeWidth="2.5"
          strokeDasharray="7 7"
          strokeLinecap="round"
          className="dash-move"
        />
        <circle cx="140" cy="105" r="22" fill="none" stroke="#ff6a13" strokeWidth="2" strokeDasharray="5 6" opacity="0.6" />
      </svg>
      <svg viewBox="0 0 100 100" className="float-slow absolute top-0 right-6 h-28 w-28 drop-shadow-[0_14px_18px_rgba(255,106,19,0.35)]">
        <polygon points="5,48 95,8 62,92 48,60" fill="#ff6a13" />
        <polygon points="48,60 95,8 40,78" fill="#d94d00" />
        <polygon points="5,48 48,60 95,8" fill="#ff9a5c" />
      </svg>
    </div>
  )
}

export default function Contact() {
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null) // 'sending' | 'success' | 'error'

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Please enter your name'
    if (!form.email.trim()) e.email = 'Please enter your email'
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'That email looks off'
    if (!form.message.trim()) e.message = 'Please write a message'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const onChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: '' }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Portfolio message from ${form.name}`,
          from_name: 'Prashant Singh Portfolio',
          name: form.name,
          email: form.email,
          message: form.message,
        }),
      })
      const data = await res.json()
      if (data.success) {
        setStatus('success')
        setForm(empty)
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const contactRows = [
    { icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: profile.phone, href: profile.phoneHref },
    { icon: MapPin, label: profile.location, href: null },
  ]

  return (
    <section id="contact" className="relative pt-8 pb-20 lg:pb-24">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="card relative grid gap-10 overflow-hidden border-brand-100 bg-gradient-to-br from-white to-brand-50/60 p-6 sm:p-10 lg:grid-cols-2 lg:gap-12"
        >
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-brand/10 blur-2xl" />

          {/* Info */}
          <div className="relative">
            <span className="eyebrow">Contact</span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Get In Touch</h2>
            <p className="mt-3 max-w-sm leading-relaxed text-zinc-600">
              Have a project in mind, an internship or role to discuss, or just want to say hello? Feel free to reach out!
            </p>

            <ul className="mt-6 space-y-3.5">
              {contactRows.map(({ icon: Icon, label, href }) => (
                <li key={label}>
                  {href ? (
                    <a href={href} className="group inline-flex items-center gap-3 font-semibold text-ink">
                      <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-100 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="break-all transition-colors group-hover:text-brand">{label}</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-3 font-semibold text-ink">
                      <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-100 text-brand">
                        <Icon className="h-4 w-4" />
                      </span>
                      {label}
                    </span>
                  )}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex gap-3">
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="GitHub">
                <GithubIcon className="h-[18px] w-[18px]" />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="LinkedIn">
                <LinkedinIcon className="h-4 w-4" />
              </a>
            </div>

            <PaperPlane />
          </div>

          {/* Form */}
          <form onSubmit={onSubmit} noValidate className="relative flex flex-col justify-center gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="sr-only">Your Name</label>
                <input id="name" name="name" value={form.name} onChange={onChange} placeholder="Your Name" autoComplete="name" className="field" aria-invalid={!!errors.name} />
                {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="email" className="sr-only">Your Email</label>
                <input id="email" name="email" type="email" value={form.email} onChange={onChange} placeholder="Your Email" autoComplete="email" className="field" aria-invalid={!!errors.email} />
                {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
              </div>
            </div>
            <div>
              <label htmlFor="message" className="sr-only">Your Message</label>
              <textarea id="message" name="message" value={form.message} onChange={onChange} placeholder="Your Message" rows={7} className="field resize-none" aria-invalid={!!errors.message} />
              {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message}</p>}
            </div>

            <button type="submit" disabled={status === 'sending'} className="btn-primary w-full !py-3.5 text-[15px] disabled:opacity-70">
              {status === 'sending' ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Sending…
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" /> Send Message <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>

            <AnimatePresence>
              {(status === 'success' || status === 'error') && (
                <motion.p
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  role="status"
                  className={`flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium ${
                    status === 'success' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-600'
                  }`}
                >
                  {status === 'success' ? <CheckCircle2 className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
                  {status === 'success'
                    ? "Thanks! Your message is on its way. I'll reply soon."
                    : `Something went wrong. Please email me at ${profile.email}.`}
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </motion.div>
      </div>
    </section>
  )
}
