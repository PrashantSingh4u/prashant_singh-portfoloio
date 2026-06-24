import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Awards from './components/Awards'
import Experience from './components/Experience'
import Contact from './components/Contact'
import AIAssistant from './components/AIAssistant'
import { Sparkles, Mail } from 'lucide-react'

// Custom brand SVGs for compatibility
const GithubIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
)

const LinkedinIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
)

export default function App() {
  const [darkMode, setDarkMode] = useState(true)

  // Sync dark mode class on document element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg text-zinc-800 dark:text-zinc-300 font-sans transition-colors duration-300 pb-8">
      {/* Background glow effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/5 dark:bg-primary/5 blur-3xl" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-secondary/5 dark:bg-secondary/5 blur-3xl" />
      </div>

      <div className="relative z-10">
        {/* Navigation */}
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

        {/* Section Wrapper */}
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Awards />
          <Experience />
          <Contact />
        </main>

        {/* Floating Chat Assistant */}
        <AIAssistant />

        {/* Footer */}
        <footer className="mt-20 border-t border-zinc-200/50 dark:border-zinc-800/50 pt-8 pb-12 w-[92%] max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center space-x-2 font-heading font-bold text-lg text-zinc-900 dark:text-white">
              <Sparkles className="w-4.5 h-4.5 text-primary" />
              <span>Prashant Singh</span>
            </div>
            
            <p className="text-xs text-zinc-500 dark:text-zinc-500 text-center md:text-left">
              &copy; {new Date().getFullYear()} Prashant Singh. All rights reserved. Built with React, Tailwind v4 & Love.
            </p>

            <div className="flex items-center space-x-4">
              <a
                href="https://github.com/PrashantSingh4u"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-650 dark:text-zinc-400 hover:text-primary transition-colors"
                aria-label="GitHub profile"
              >
                <GithubIcon className="w-4.5 h-4.5" />
              </a>
              <a
                href="https://linkedin.com/in/prashantsingh4u"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-650 dark:text-zinc-400 hover:text-primary transition-colors"
                aria-label="LinkedIn profile"
              >
                <LinkedinIcon className="w-4.5 h-4.5" />
              </a>
              <a
                href="mailto:singhprashant8593@gmail.com"
                className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-650 dark:text-zinc-400 hover:text-primary transition-colors"
                aria-label="Send Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
