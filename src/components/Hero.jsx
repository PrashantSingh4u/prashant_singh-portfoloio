import { useState, useEffect } from 'react'
import { Mail, Phone, ArrowRight, FileText } from 'lucide-react'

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

const roles = [
  'Full-Stack Developer',
  'AI Platform Creator',
  'CSE Undergrad',
  'Software Engineer'
]

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayedText, setDisplayedText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  // Typewriter effect logic
  useEffect(() => {
    let timer
    const currentRole = roles[roleIndex]
    
    const tick = () => {
      if (!isDeleting) {
        setDisplayedText(currentRole.substring(0, displayedText.length + 1))
        if (displayedText.length === currentRole.length) {
          // Finished typing, wait before deleting
          timer = setTimeout(() => setIsDeleting(true), 1500)
        } else {
          timer = setTimeout(tick, 100)
        }
      } else {
        setDisplayedText(currentRole.substring(0, displayedText.length - 1))
        if (displayedText.length === 0) {
          setIsDeleting(false)
          setRoleIndex((prev) => (prev + 1) % roles.length)
        } else {
          timer = setTimeout(tick, 50)
        }
      }
    }

    if (!timer) {
      timer = setTimeout(tick, isDeleting ? 50 : 100)
    }

    return () => clearTimeout(timer)
  }, [displayedText, isDeleting, roleIndex])

  // Mouse position tracking for moving gradient background
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section
      id="home"
      className="relative min-h-[90vh] flex items-center justify-center pt-24 pb-16 overflow-hidden"
    >
      {/* Interactive mouse radial glow */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20 dark:opacity-30 transition-all duration-300 hidden md:block"
        style={{
          background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(139, 92, 246, 0.15), transparent 80%)`
        }}
      />

      {/* Floating decorative elements */}
      <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-primary/10 blur-3xl animate-float-1 pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-80 h-80 rounded-full bg-secondary/10 blur-3xl animate-float-2 pointer-events-none" />

      <div className="w-[92%] max-w-5xl mx-auto flex flex-col items-center text-center relative z-10">
        
        {/* Available for Internships Badge */}
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-semibold glass text-primary dark:text-primary mb-6 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
          <span>Available for Internships & Projects</span>
        </div>

        {/* Title */}
        <h1 className="text-5xl md:text-7xl font-extrabold font-heading tracking-tight text-zinc-900 dark:text-white mb-4">
          Hi, I am <span className="text-gradient">Prashant Singh</span>
        </h1>

        {/* Typed Subheading */}
        <h2 className="text-2xl md:text-3xl font-semibold text-zinc-700 dark:text-zinc-300 min-h-[40px] mb-6">
          I'm a <span className="text-primary typing-cursor">{displayedText}</span>
        </h2>

        {/* Bio */}
        <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl text-base md:text-lg mb-8 leading-relaxed">
          I am a Computer Science Engineering student at Babu Banarasi Das University. 
          Passionate about building intelligent web applications, writing full-stack systems, 
          and integrating cutting-edge AI pipelines to solve real-world problems.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10 w-full sm:w-auto">
          <a
            href="#projects"
            className="flex items-center justify-center space-x-2 px-6 py-3 w-full sm:w-auto rounded-xl bg-primary hover:bg-primary-dark text-white font-medium shadow-md hover:shadow-lg transition-all duration-200"
          >
            <span>View Projects</span>
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#contact"
            className="flex items-center justify-center space-x-2 px-6 py-3 w-full sm:w-auto rounded-xl glass hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-800 dark:text-white font-medium transition-all duration-200"
          >
            <span>Contact Me</span>
          </a>
        </div>

        {/* Contact/Resume Details */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-zinc-600 dark:text-zinc-400 border-t border-zinc-200/50 dark:border-zinc-800/50 pt-8 w-full">
          <a
            href="mailto:singhprashant8593@gmail.com"
            className="flex items-center space-x-2 hover:text-primary transition-colors"
          >
            <Mail className="w-4 h-4 text-primary" />
            <span>singhprashant8593@gmail.com</span>
          </a>
          <a
            href="tel:+919555990193"
            className="flex items-center space-x-2 hover:text-primary transition-colors"
          >
            <Phone className="w-4 h-4 text-primary" />
            <span>+91-9555990193</span>
          </a>
          <a
            href="https://github.com/PrashantSingh4u"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 hover:text-primary transition-colors"
          >
            <GithubIcon className="w-4.5 h-4.5 text-primary" />
            <span>GitHub</span>
          </a>
          <a
            href="https://linkedin.com/in/prashantsingh4u"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 hover:text-primary transition-colors"
          >
            <LinkedinIcon className="w-4.5 h-4.5 text-primary" />
            <span>LinkedIn</span>
          </a>
        </div>
      </div>
    </section>
  )
}
