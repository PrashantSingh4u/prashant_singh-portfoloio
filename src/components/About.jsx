import { GraduationCap, Calendar, MapPin, Award, BookOpen } from 'lucide-react'

const educationData = [
  {
    institution: 'Babu Banarasi Das University',
    location: 'Lucknow, India',
    degree: 'Bachelor of Technology - Computer Science Engineering',
    duration: 'August 2023 - July 2027',
    gradeType: 'GPA',
    gradeValue: '7.8',
    courses: [
      'Operating Systems',
      'Data Structures',
      'Artificial Intelligence',
      'Software Engineering',
      'Networking',
      'Databases',
      'Web Technologies'
    ]
  },
  {
    institution: 'HAL School Korwa',
    location: 'Amethi, Uttar Pradesh',
    degree: 'Intermediate (Class XII)',
    duration: 'April 2022 - Feb 2023',
    gradeType: 'Percentage',
    gradeValue: '72%',
    courses: ['Mathematics', 'Physics', 'Chemistry']
  },
  {
    institution: 'HAL School Korwa',
    location: 'Amethi, Uttar Pradesh',
    degree: 'High School (Class X)',
    duration: 'April 2020 - March 2021',
    gradeType: 'Percentage',
    gradeValue: '87.6%',
    courses: ['Mathematics', 'Science', 'Social Studies']
  }
]

export default function About() {
  return (
    <section id="about" className="py-20 relative overflow-hidden bg-zinc-50 dark:bg-zinc-950/40">
      <div className="w-[92%] max-w-5xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold font-heading text-zinc-900 dark:text-white mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-12 h-1 bg-primary mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Bio Description */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-xl md:text-2xl font-bold font-heading text-zinc-900 dark:text-white flex items-center space-x-2">
              <GraduationCap className="w-6 h-6 text-primary" />
              <span>Academic & Tech Journey</span>
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm md:text-base leading-relaxed">
              I am a final-year Computer Science Engineering student with a solid understanding of software development lifecycle concepts. My passion lies in engineering web products that incorporate custom microservices, responsive frontends, and backend intelligence.
            </p>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm md:text-base leading-relaxed">
              Throughout my B.Tech, I've built projects that explore artificial intelligence APIs, backend validation schemas, and database speedups. I am always excited to learn new tools, participate in hackathons, and contribute to software workspaces.
            </p>
            
            {/* Quick Metrics */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-xl glass border border-zinc-200/50 dark:border-zinc-800/50">
                <div className="text-2xl md:text-3xl font-extrabold text-primary font-heading">7.8</div>
                <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">B.Tech GPA</div>
              </div>
              <div className="p-4 rounded-xl glass border border-zinc-200/50 dark:border-zinc-800/50">
                <div className="text-2xl md:text-3xl font-extrabold text-secondary font-heading">4+</div>
                <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Hackathons Joined</div>
              </div>
            </div>
          </div>

          {/* Education Timeline */}
          <div className="lg:col-span-7 space-y-8">
            <h3 className="text-xl md:text-2xl font-bold font-heading text-zinc-900 dark:text-white flex items-center space-x-2 mb-2">
              <BookOpen className="w-5 h-5 text-primary" />
              <span>Education Timeline</span>
            </h3>

            <div className="relative pl-6 border-l border-zinc-300 dark:border-zinc-850 space-y-8">
              {educationData.map((edu, idx) => (
                <div key={idx} className="relative group">
                  {/* Timeline Point */}
                  <div className="absolute -left-[31px] top-1.5 w-4.5 h-4.5 rounded-full border-4 border-zinc-50 dark:border-zinc-950 bg-primary group-hover:scale-125 transition-transform duration-200 shadow" />
                  
                  {/* Card Content */}
                  <div className="p-5 rounded-xl glass hover:shadow-md transition-all duration-200 border border-zinc-200/50 dark:border-zinc-800/50">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h4 className="text-lg font-bold text-zinc-900 dark:text-white font-heading">
                        {edu.institution}
                      </h4>
                      <span className="inline-flex items-center space-x-1 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-primary/10 text-primary dark:text-primary-light">
                        {edu.gradeType}: {edu.gradeValue}
                      </span>
                    </div>

                    <div className="text-sm font-medium text-zinc-700 dark:text-zinc-350 mb-3">
                      {edu.degree}
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-500 dark:text-zinc-400 mb-4">
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{edu.duration}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>{edu.location}</span>
                      </div>
                    </div>

                    {/* Courses details */}
                    <div>
                      <div className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-2">
                        Relevant Courses:
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {edu.courses.map((course, cIdx) => (
                          <span
                            key={cIdx}
                            className="text-[10px] md:text-xs px-2 py-0.5 rounded bg-zinc-200/50 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-medium border border-zinc-300/20"
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
