import { Heart, Users, MapPin, Calendar, CheckSquare } from 'lucide-react'

const volunteerData = [
  {
    role: 'Volunteer',
    organization: 'National Service Scheme (NSS)',
    location: 'Lucknow, India',
    duration: '2025 - Present',
    description: 'Participated in community development initiatives including health awareness drives, cleaning campaigns, and literacy outreach programs.',
    bullets: [
      'Contributed to leadership activities organizing neighborhood sanitation programs.',
      'Fostered teamwork skills by coordinating community service events with 50+ members.',
      'Cultivated social responsibility values through regular service reports and field feedback.'
    ]
  },
  {
    role: 'Organizer',
    organization: 'Virtual Lab Workshop (In collaboration with IIT Kanpur)',
    location: 'Lucknow, India',
    duration: '2025',
    description: 'Coordinated a technical workshop demonstrating virtual laboratory experiments and simulations to students, hosted in collaboration with IIT Kanpur.',
    bullets: [
      'Managed participant registrations, schedule notifications, and database queries for 120+ attendees.',
      'Supervised the logistics operations, laboratory hardware reservations, and web connectivity.',
      'Ensured a smooth technical environment, troubleshooting network configurations and browser setups during live laboratory runs.'
    ]
  }
]

export default function Experience() {
  return (
    <section id="experience" className="py-20 bg-zinc-50 dark:bg-zinc-950/40 relative">
      <div className="w-[92%] max-w-5xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold font-heading text-zinc-900 dark:text-white mb-4">
            Volunteer & <span className="text-gradient">Leadership</span>
          </h2>
          <p className="text-zinc-605 dark:text-zinc-400 text-sm md:text-base max-w-md mx-auto">
            Contributing to society and managing technical workshops.
          </p>
          <div className="w-12 h-1 bg-primary mx-auto rounded-full mt-4" />
        </div>

        {/* Experience Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {volunteerData.map((exp, idx) => (
            <div
              key={idx}
              className="p-6 md:p-8 rounded-2xl border border-zinc-200/50 dark:border-zinc-800/50 glass hover:shadow-lg transition-all duration-300 flex flex-col h-full"
            >
              {/* Header */}
              <div className="flex items-center space-x-3.5 mb-4">
                <div className="p-3 rounded-xl bg-secondary/10 text-secondary border border-secondary/20">
                  {idx === 0 ? <Heart className="w-5 h-5" /> : <Users className="w-5 h-5" />}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-white font-heading leading-tight">
                    {exp.role}
                  </h3>
                  <div className="text-xs font-semibold text-primary mt-0.5">
                    {exp.organization}
                  </div>
                </div>
              </div>

              {/* Time & Location details */}
              <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-500 dark:text-zinc-400 mb-4 pb-4 border-b border-zinc-250/20 dark:border-zinc-800/20">
                <div className="flex items-center space-x-1">
                  <Calendar className="w-3.5 h-3.5 text-zinc-400" />
                  <span>{exp.duration}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <MapPin className="w-3.5 h-3.5 text-zinc-400" />
                  <span>{exp.location}</span>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-6 leading-relaxed">
                {exp.description}
              </p>

              {/* Bullets */}
              <div className="space-y-3 mt-auto">
                <h4 className="text-[11px] font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider">
                  Key Accomplishments
                </h4>
                <ul className="space-y-2">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start space-x-2 text-xs text-zinc-650 dark:text-zinc-350 leading-relaxed">
                      <CheckSquare className="w-3.5 h-3.5 text-secondary shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
