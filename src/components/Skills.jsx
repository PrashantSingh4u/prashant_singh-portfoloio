import { Code2, Layers, Wrench, Brain, Server, Users } from 'lucide-react'

const skillCategories = [
  {
    title: 'Languages',
    icon: Code2,
    color: 'text-violet-500 bg-violet-500/10 border-violet-500/20',
    hoverGlow: 'hover:border-violet-500/50 hover:shadow-violet-500/10',
    skills: ['Python', 'PHP', 'C++', 'JavaScript', 'SQL', 'Java']
  },
  {
    title: 'Frameworks',
    icon: Layers,
    color: 'text-cyan-500 bg-cyan-500/10 border-cyan-500/20',
    hoverGlow: 'hover:border-cyan-500/50 hover:shadow-cyan-500/10',
    skills: ['React.js', 'Node.js', 'Express.js', 'Django', 'Scikit-learn']
  },
  {
    title: 'Tools & Databases',
    icon: Wrench,
    color: 'text-pink-500 bg-pink-500/10 border-pink-500/20',
    hoverGlow: 'hover:border-pink-500/50 hover:shadow-pink-500/10',
    skills: ['Git', 'PostgreSQL', 'MySQL', 'SQLite', 'MongoDB']
  },
  {
    title: 'Platforms',
    icon: Server,
    color: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    hoverGlow: 'hover:border-amber-500/50 hover:shadow-amber-500/10',
    skills: ['GitHub', 'Docker', 'VS Code', 'Postman']
  },
  {
    title: 'Core Concepts',
    icon: Brain,
    color: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20',
    hoverGlow: 'hover:border-emerald-500/50 hover:shadow-emerald-500/10',
    skills: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming (OOPs)',
      'Operating Systems',
      'DBMS',
      'Computer Networks',
      'System Design'
    ]
  },
  {
    title: 'Soft Skills',
    icon: Users,
    color: 'text-indigo-500 bg-indigo-500/10 border-indigo-500/20',
    hoverGlow: 'hover:border-indigo-500/50 hover:shadow-indigo-500/10',
    skills: [
      'Leadership',
      'Event Management',
      'Technical Writing',
      'Public Speaking',
      'Time Management'
    ]
  }
]

export default function Skills() {
  return (
    <section id="skills" className="py-20 relative overflow-hidden bg-transparent">
      {/* Decorative blurred background lights */}
      <div className="absolute top-1/4 right-0 w-80 h-80 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 rounded-full bg-secondary/5 blur-3xl pointer-events-none" />

      <div className="w-[92%] max-w-5xl mx-auto relative z-10">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold font-heading text-zinc-900 dark:text-white mb-4">
            Skills & <span className="text-gradient">Proficiencies</span>
          </h2>
          <div className="w-12 h-1 bg-primary mx-auto rounded-full" />
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => {
            const Icon = category.icon
            return (
              <div
                key={idx}
                className={`p-6 rounded-2xl border border-zinc-200/50 dark:border-zinc-800/50 glass hover:shadow-lg transition-all duration-300 group ${category.hoverGlow}`}
              >
                {/* Header info */}
                <div className="flex items-center space-x-3 mb-6">
                  <div className={`p-2.5 rounded-xl border ${category.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-white font-heading">
                    {category.title}
                  </h3>
                </div>

                {/* Badges list */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="text-xs px-3 py-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-800/50 text-zinc-800 dark:text-zinc-350 hover:bg-primary/10 hover:text-primary dark:hover:bg-primary/20 dark:hover:text-primary-light border border-zinc-200/30 dark:border-zinc-750 transition-all duration-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
