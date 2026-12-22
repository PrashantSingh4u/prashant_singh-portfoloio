import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bot, MessageCircle, Send, User, X } from 'lucide-react'

// A lightweight, rule-based assistant that answers common questions about Prashant.
const quickQueries = [
  { label: 'What has he built?', key: 'projects' },
  { label: 'Tell me about Nokbyte', key: 'nokbyte' },
  { label: 'Where does he work?', key: 'work' },
  { label: 'Is he open to roles?', key: 'hire' },
]

const answers = {
  projects:
    'Prashant has shipped:\n• Nokbyte (nokbyte.com): QR & NFC Google review booster for local businesses\n• JobNed (jobned.com): AI recruitment platform & ATS\n• Yojna Mitra: AI government-scheme eligibility platform\n• AI Blog Summarizer: Chrome extension',
  nokbyte:
    'Nokbyte (nokbyte.com) helps local businesses get more Google reviews. Customers scan a QR stand or tap an NFC card and rate their visit: happy customers go to Google, unhappy ones reach the owner privately. It includes an analytics dashboard, AI review replies and custom branding.',
  jobned:
    'JobNed (jobned.com) is a full-stack recruitment platform & ATS: role-based access for employers, candidates and admins, Razorpay payments with HMAC verification, a bulk interview scheduler, and an edge-first stack (Astro, TypeScript, Cloudflare Workers, D1, Drizzle ORM).',
  yojna:
    'Yojna Mitra is an AI-powered platform that matches citizens to government schemes they are eligible for. Built with React, Node.js and PostgreSQL, with a Gemini chatbot and multilingual support via Google Translate API.',
  work:
    'Prashant is a Web Developer at Alightway Solutions (since June 2026), where he builds and maintains JobNed, enterprise CRM modules and backend APIs for production platforms like InspiGlow and InspiJet.',
  skills:
    'Top skills:\n• Languages: Python, JavaScript, Java, C++, SQL, PHP\n• Frameworks: React, Node.js, Express, Django, Astro\n• Databases: PostgreSQL, MySQL, SQLite, MongoDB, D1\n• Tools: Git, Docker, Postman, Cloudflare Workers',
  education:
    'Prashant is pursuing a B.Tech in Computer Science Engineering at Babu Banarasi Das University, Lucknow (2023–2027) with a CGPA of 7.8.',
  awards:
    'He won the Kalpathon Hackathon (BBDU × IEEE), placed Top 5 at the Ivedx Code Hackathon, and was a finalist in the IIT Patna Hackathon zonal round.',
  hire:
    'Yes! Prashant is open to opportunities and collaborations. Reach him at singhprashant8593@gmail.com or +91 95559 90193, connect on LinkedIn (linkedin.com/in/prashant-singh-4u), or use the contact form below.',
  linkedin:
    "You can find Prashant on LinkedIn at linkedin.com/in/prashant-singh-4u. He's a Web Developer at Alightway Solutions Pvt. Ltd. with 500+ connections.",
  fallback:
    "I'm not sure about that one, but you can ask me about his projects (Nokbyte, JobNed, Yojna Mitra), skills, work, education or awards. Or email singhprashant8593@gmail.com!",
}

function answerFor(text) {
  const q = text.toLowerCase()
  const has = (...words) => words.some((w) => q.includes(w))
  if (has('linkedin', 'linked in', 'connect')) return answers.linkedin
  if (has('nokbyte', 'review', 'qr', 'nfc')) return answers.nokbyte
  if (has('jobned', 'recruit', 'ats', 'razorpay')) return answers.jobned
  if (has('yojna', 'mitra', 'scheme', 'government')) return answers.yojna
  if (has('project', 'built', 'build', 'portfolio', 'made')) return answers.projects
  if (has('work', 'job', 'alightway', 'experience', 'company')) return answers.work
  if (has('skill', 'stack', 'language', 'framework', 'tech')) return answers.skills
  if (has('gpa', 'cgpa', 'college', 'university', 'education', 'degree', 'study')) return answers.education
  if (has('hackathon', 'award', 'win', 'kalpathon')) return answers.awards
  if (has('hire', 'intern', 'open', 'available', 'contact', 'email', 'phone')) return answers.hire
  return answers.fallback
}

export default function AIAssistant() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    { id: 'hi', from: 'bot', text: "Hi! I'm Prashant's assistant. Ask me about his projects, skills, work or awards." },
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const endRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing])

  const ask = (text, key) => {
    if (!text.trim() || typing) return
    setMessages((m) => [...m, { id: `${Date.now()}u`, from: 'user', text }])
    setInput('')
    setTyping(true)
    setTimeout(() => {
      setTyping(false)
      setMessages((m) => [...m, { id: `${Date.now()}b`, from: 'bot', text: key ? answers[key] : answerFor(text) }])
    }, 700)
  }

  return (
    <div className="fixed right-5 bottom-5 z-40 flex flex-col items-end">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 16 }}
            transition={{ type: 'spring', damping: 26, stiffness: 340 }}
            className="mb-4 flex h-[480px] w-[calc(100vw-40px)] origin-bottom-right flex-col overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-2xl sm:w-[360px]"
          >
            <div className="flex items-center justify-between bg-gradient-to-r from-brand to-brand-600 p-4 text-white">
              <div className="flex items-center gap-2.5">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/20">
                  <Bot className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-heading text-sm font-bold">Ask about Prashant</p>
                  <p className="flex items-center gap-1.5 text-[11px] text-white/85">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" /> Online
                  </p>
                </div>
              </div>
              <button type="button" onClick={() => setOpen(false)} className="rounded-lg p-1.5 hover:bg-white/20" aria-label="Close chat">
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto bg-cream p-4">
              {messages.map((m) => (
                <div key={m.id} className={`flex max-w-[88%] items-start gap-2 ${m.from === 'user' ? 'ml-auto flex-row-reverse' : ''}`}>
                  <span className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-lg ${m.from === 'user' ? 'bg-brand-100 text-brand' : 'bg-ink text-white'}`}>
                    {m.from === 'user' ? <User className="h-3.5 w-3.5" /> : <Bot className="h-3.5 w-3.5" />}
                  </span>
                  <p
                    className={`rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed whitespace-pre-line shadow-sm ${
                      m.from === 'user' ? 'rounded-tr-sm bg-brand text-white' : 'rounded-tl-sm border border-zinc-100 bg-white text-zinc-700'
                    }`}
                  >
                    {m.text}
                  </p>
                </div>
              ))}
              {typing && (
                <div className="flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-lg bg-ink text-white">
                    <Bot className="h-3.5 w-3.5" />
                  </span>
                  <span className="flex gap-1 rounded-2xl border border-zinc-100 bg-white px-3.5 py-3">
                    {[0, 150, 300].map((d) => (
                      <span key={d} className="h-1.5 w-1.5 animate-bounce rounded-full bg-brand" style={{ animationDelay: `${d}ms` }} />
                    ))}
                  </span>
                </div>
              )}
              <div ref={endRef} />
            </div>

            {messages.length === 1 && (
              <div className="flex flex-wrap gap-1.5 border-t border-zinc-100 bg-white p-3">
                {quickQueries.map((q) => (
                  <button
                    key={q.key}
                    type="button"
                    onClick={() => ask(q.label, q.key)}
                    className="rounded-full border border-zinc-200 px-3 py-1 text-xs font-medium text-zinc-700 transition-colors hover:border-brand hover:text-brand"
                  >
                    {q.label}
                  </button>
                ))}
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault()
                ask(input)
              }}
              className="flex items-center gap-2 border-t border-zinc-100 bg-white p-3"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything about Prashant…"
                aria-label="Your question"
                className="flex-1 rounded-xl bg-zinc-100 px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brand/30"
              />
              <button type="submit" disabled={!input.trim() || typing} className="grid h-10 w-10 place-items-center rounded-xl bg-brand text-white disabled:opacity-40" aria-label="Send">
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="relative grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-brand to-brand-600 text-white shadow-xl shadow-brand/40 transition-transform hover:scale-105 active:scale-95"
        aria-label={open ? 'Close assistant' : 'Ask my AI assistant'}
      >
        {!open && <span className="absolute inset-0 animate-ping rounded-full bg-brand/40" />}
        {open ? <X className="relative h-6 w-6" /> : <MessageCircle className="relative h-6 w-6" />}
      </button>
    </div>
  )
}
