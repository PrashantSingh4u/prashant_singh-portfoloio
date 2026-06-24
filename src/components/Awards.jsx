import confetti from 'canvas-confetti'
import { Trophy, Award, Sparkles, CheckCircle } from 'lucide-react'

const awardsData = [
  {
    title: 'Winner Of Kalpathon (Hackathon)',
    organization: 'BBDU in collaboration with IEEE',
    description: 'Awarded first place in the university hackathon for developing an innovative technical solution.',
    badge: '1st Place',
    highlight: true
  },
  {
    title: 'Top 5 in Ivedx Code Hackathon',
    organization: 'Ivedx Coding Hub',
    description: 'Ranked in the top 5 nationwide for building an "Event Management SAAS WEB APP" under tight deadlines.',
    badge: 'Top 5 Finisher',
    highlight: false
  },
  {
    title: 'Finalist in IIT Patna Hackathon Zonal Round',
    organization: 'IIT Patna',
    description: 'Selected as zonal finalist among hundreds of participating teams in the nationwide engineering hackathon.',
    badge: 'Zonal Finalist',
    highlight: false
  },
  {
    title: 'Science Exhibition Winner',
    organization: 'HAL School Korwa',
    description: 'Awarded 1st place in the school science exhibition for designing an working physics model demonstration.',
    badge: '1st Place',
    highlight: false
  }
]

export default function Awards() {
  const triggerConfetti = () => {
    // Fire a burst of confetti
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#8b5cf6', '#06b6d4', '#ec4899', '#f59e0b', '#10b981']
    })
  }

  return (
    <section id="awards" className="py-20 relative overflow-hidden bg-transparent">
      {/* Background decorations */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-primary/5 blur-3xl pointer-events-none" />

      <div className="w-[92%] max-w-5xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold font-heading text-zinc-900 dark:text-white mb-4">
            Honors & <span className="text-gradient">Awards</span>
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 text-sm md:text-base max-w-md mx-auto mb-6">
            Hackathons won, competitions aced, and academic project recognitions.
          </p>
          <button
            onClick={triggerConfetti}
            className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary to-secondary hover:shadow-lg text-white font-medium text-sm transition-all duration-200 cursor-pointer glow-hover"
          >
            <Sparkles className="w-4 h-4 animate-spin" />
            <span>Click to Celebrate!</span>
          </button>
          <div className="w-12 h-1 bg-primary mx-auto rounded-full mt-6" />
        </div>

        {/* Awards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {awardsData.map((award, idx) => (
            <div
              key={idx}
              className={`p-6 rounded-2xl border transition-all duration-300 glass hover:shadow-md flex items-start space-x-4 relative overflow-hidden group ${
                award.highlight
                  ? 'border-primary/40 dark:border-primary/30 ring-1 ring-primary/20 bg-primary/5 dark:bg-primary/5'
                  : 'border-zinc-200/50 dark:border-zinc-800/50'
              }`}
            >
              {/* Highlight ribbon */}
              {award.highlight && (
                <div className="absolute -top-1 -right-1 p-1 px-3 bg-primary text-white text-[9px] font-bold rounded-bl-xl uppercase tracking-wider">
                  Featured Win
                </div>
              )}

              {/* Icon Container */}
              <div
                className={`p-3 rounded-xl border shrink-0 ${
                  award.highlight
                    ? 'text-primary bg-primary/10 border-primary/20'
                    : 'text-zinc-650 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800 border-zinc-200/50 dark:border-zinc-700/50'
                }`}
              >
                {award.highlight ? <Trophy className="w-6 h-6 animate-bounce" /> : <Award className="w-6 h-6" />}
              </div>

              {/* Texts */}
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-white font-heading leading-tight">
                    {award.title}
                  </h3>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                      award.highlight
                        ? 'bg-primary/20 text-primary-dark dark:text-primary-light'
                        : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
                    }`}
                  >
                    {award.badge}
                  </span>
                </div>

                <div className="text-xs font-semibold text-zinc-705 dark:text-zinc-350">
                  {award.organization}
                </div>

                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {award.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
