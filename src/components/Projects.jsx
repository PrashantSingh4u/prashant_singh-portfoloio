import { useState } from 'react'
import { FolderGit2, Bot, ReceiptText, Eye, X, CheckCircle2, Cpu } from 'lucide-react'

// Custom brand SVGs for compatibility
const ChromeIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="4" />
    <line x1="21.17" x2="12" y1="8" y2="8" />
    <line x1="3.95" x2="8.54" y1="6.06" y2="14" />
    <line x1="10.88" x2="15.46" y1="21.94" y2="14" />
  </svg>
)

const projectsData = [
  {
    id: 'yojna-mitra',
    title: 'Yojna Mitra',
    subtitle: 'AI-Powered Government Scheme Eligibility Platform',
    category: 'Full-Stack / AI',
    icon: Bot,
    color: 'text-violet-500 bg-violet-500/10 border-violet-500/20',
    tags: ['React.js', 'Node.js', 'PostgreSQL', 'Gemini API', 'Google Translate API', 'NLP'],
    bullets: [
      'Developed a full-stack web platform to help users identify eligible government schemes based on personalized inputs.',
      'Integrated an AI-powered chatbot using Gemini API for real-time query resolution and user assistance.',
      'Implemented eligibility filtering and backend validation logic to improve recommendation accuracy.',
      'Designed RESTful APIs and optimized database queries for scalable performance and faster response times.',
      'Added multilingual support using Google Translate API to improve accessibility.'
    ],
    demoPreview: {
      type: 'chat',
      title: 'Yojna Mitra Bot Preview',
      messages: [
        { sender: 'user', text: 'Am I eligible for farm subsidies in Uttar Pradesh?' },
        { sender: 'bot', text: 'Based on your farm size (< 2 hectares) and state (UP), you are eligible for the PM-KISAN Samman Nidhi and UP Fasal Rin Mochan Yojna. Would you like me to guide you through the application process?' }
      ]
    }
  },
  {
    id: 'ai-blog-summarizer',
    title: 'AI Blog Summarizer',
    subtitle: 'Chrome Extension for Long-Form Blogs',
    category: 'Extension / NLP',
    icon: ChromeIcon,
    color: 'text-cyan-500 bg-cyan-500/10 border-cyan-500/20',
    tags: ['JavaScript', 'Chrome Extension APIs', 'NLP'],
    bullets: [
      'Built a Chrome extension that generates concise summaries of long-form blog content using NLP techniques.',
      'Implemented content extraction, text preprocessing, and API integration for automated summarization.',
      'Developed efficient communication between background and content scripts using Chrome Extension APIs.',
      'Optimized tokenization and text-cleaning pipelines to improve summary quality and reduce latency.',
      'Enhanced user productivity by enabling quick extraction of key insights from lengthy articles.'
    ],
    demoPreview: {
      type: 'summarizer',
      title: 'Summarizer Popup Preview',
      original: 'Natural Language Processing (NLP) is a subfield of computer science and artificial intelligence concerned with the interactions between computers and human languages, in particular how to program computers to process and analyze large amounts of natural language data. The challenges in natural language processing frequently involve speech recognition, natural-language understanding, and natural-language generation.',
      summary: 'NLP connects computers with human language. Key challenges include speech recognition, understanding, and generation of text.'
    }
  },
  {
    id: 'invoice-generator',
    title: 'Invoice Generator',
    subtitle: 'Automated Billing Web Application',
    category: 'Full-Stack',
    icon: ReceiptText,
    color: 'text-pink-500 bg-pink-500/10 border-pink-500/20',
    tags: ['React.js', 'Node.js', 'MySQL', 'Gemini API', 'PDF Generation'],
    bullets: [
      'Developed a web-based invoice management system for creating, customizing, and exporting professional invoices.',
      'Implemented automated tax calculation, real-time total computation, and PDF generation features.',
      'Designed secure form validation and database management for invoice storage and retrieval.',
      'Built reusable UI components to improve maintainability and user experience.',
      'Optimized backend workflows for invoice processing, rendering, and data consistency.'
    ],
    demoPreview: {
      type: 'invoice',
      title: 'Generated Invoice Preview',
      invoiceNo: 'INV-2026-001',
      items: [
        { desc: 'Web Development Services', qty: 1, rate: 800, total: 800 },
        { desc: 'AI Chatbot Integration', qty: 1, rate: 450, total: 450 }
      ],
      tax: '18%',
      total: 1475
    }
  }
]

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const [activeProject, setActiveProject] = useState(null)

  const categories = ['All', 'Full-Stack', 'AI', 'Extension']

  const filteredProjects = projectsData.filter((project) => {
    if (filter === 'All') return true
    if (filter === 'AI') return project.category.includes('AI') || project.tags.includes('Gemini API') || project.tags.includes('NLP')
    if (filter === 'Full-Stack') return project.category.includes('Full-Stack')
    if (filter === 'Extension') return project.category.includes('Extension')
    return true
  })

  return (
    <section id="projects" className="py-20 bg-zinc-50 dark:bg-zinc-950/40 relative">
      <div className="w-[92%] max-w-5xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold font-heading text-zinc-900 dark:text-white mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 text-sm md:text-base max-w-lg mx-auto">
            A selection of platforms, tools, and integrations built using React, Node, SQL, and AI APIs.
          </p>
          <div className="w-12 h-1 bg-primary mx-auto rounded-full mt-4" />
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                filter === cat
                  ? 'bg-primary text-white shadow-sm'
                  : 'bg-white dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800/50 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => {
            const Icon = project.icon
            return (
              <div
                key={project.id}
                className="flex flex-col rounded-2xl border border-zinc-200/50 dark:border-zinc-800/50 glass hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                {/* Visual Header */}
                <div className="p-6 pb-2 flex items-center justify-between">
                  <div className={`p-3 rounded-2xl border ${project.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-400">
                    {project.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6 pt-2 flex-grow">
                  <h3 className="text-xl font-bold font-heading text-zinc-900 dark:text-white mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-6 line-clamp-3">
                    {project.subtitle}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tags.slice(0, 3).map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[10px] px-2 py-0.5 rounded-md bg-primary/10 text-primary dark:text-primary-light font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 3 && (
                      <span className="text-[10px] px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-805 text-zinc-500 font-medium">
                        +{project.tags.length - 3} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Action button */}
                <div className="p-6 pt-0 mt-auto border-t border-zinc-200/20 dark:border-zinc-800/20">
                  <button
                    onClick={() => setActiveProject(project)}
                    className="w-full flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl border border-primary text-primary hover:bg-primary hover:text-white font-medium text-sm transition-all duration-200 cursor-pointer"
                  >
                    <Eye className="w-4 h-4" />
                    <span>View Details</span>
                  </button>
                </div>
              </div>
            )
          })}
        </div>

        {/* Project Details Modal */}
        {activeProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className="relative w-full max-w-3xl max-h-[85vh] overflow-y-auto rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 md:p-8 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
              
              {/* Close Button */}
              <button
                onClick={() => setActiveProject(null)}
                className="absolute top-4 right-4 p-2 rounded-xl text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-850 hover:text-zinc-850 dark:hover:text-white transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Header */}
              <div className="flex items-center space-x-4 mb-6">
                <div className={`p-4 rounded-2xl border ${activeProject.color}`}>
                  <activeProject.icon className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-2xl md:text-3xl font-extrabold font-heading text-zinc-900 dark:text-white">
                    {activeProject.title}
                  </h3>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">
                    {activeProject.subtitle}
                  </p>
                </div>
              </div>

              {/* Tech Stack list */}
              <div className="mb-6">
                <h4 className="text-xs font-semibold text-zinc-550 dark:text-zinc-400 uppercase tracking-wider mb-2">
                  Technology Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeProject.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-xs px-3 py-1 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-300 font-semibold border border-zinc-200/50 dark:border-zinc-800/50"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                {/* Description Bullets */}
                <div className="md:col-span-7 space-y-4">
                  <h4 className="text-xs font-semibold text-zinc-550 dark:text-zinc-400 uppercase tracking-wider">
                    Key Implementations
                  </h4>
                  <ul className="space-y-3">
                    {activeProject.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start space-x-2.5 text-sm text-zinc-600 dark:text-zinc-350 leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Simulated Interactive UI Preview */}
                <div className="md:col-span-5 space-y-4">
                  <h4 className="text-xs font-semibold text-zinc-550 dark:text-zinc-400 uppercase tracking-wider flex items-center space-x-1.5">
                    <Cpu className="w-3.5 h-3.5 text-secondary" />
                    <span>Interactive Preview</span>
                  </h4>
                  
                  <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-4 shadow-sm overflow-hidden">
                    <div className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider mb-3 pb-2 border-b border-zinc-200/50 dark:border-zinc-800/50">
                      {activeProject.demoPreview.title}
                    </div>

                    {/* Chat Bot Preview UI */}
                    {activeProject.demoPreview.type === 'chat' && (
                      <div className="space-y-3 text-xs">
                        {activeProject.demoPreview.messages.map((msg, mIdx) => (
                          <div
                            key={mIdx}
                            className={`flex flex-col p-2.5 rounded-xl max-w-[90%] ${
                              msg.sender === 'user'
                                ? 'bg-primary/10 text-primary-dark dark:text-primary-light self-end ml-auto'
                                : 'bg-white dark:bg-zinc-800 border border-zinc-200/50 dark:border-zinc-700/50 text-zinc-700 dark:text-zinc-350'
                            }`}
                          >
                            <span className="font-semibold text-[10px] mb-1 opacity-70">
                              {msg.sender === 'user' ? 'YOU' : 'YOJNA MITRA BOT'}
                            </span>
                            <p>{msg.text}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Summarizer Extension UI */}
                    {activeProject.demoPreview.type === 'summarizer' && (
                      <div className="space-y-3 text-xs">
                        <div className="p-2 rounded bg-zinc-200/40 dark:bg-zinc-800/40 text-zinc-500">
                          <span className="font-bold block text-[9px] mb-1">ORIGINAL WEB ARTICLE:</span>
                          <p className="line-clamp-3 italic">"{activeProject.demoPreview.original}"</p>
                        </div>
                        <div className="p-2.5 rounded-xl border border-cyan-500/20 bg-cyan-500/5 text-zinc-800 dark:text-zinc-300">
                          <span className="font-bold text-cyan-500 block text-[9px] mb-1">SUMMARIZED TEXT:</span>
                          <p>{activeProject.demoPreview.summary}</p>
                        </div>
                      </div>
                    )}

                    {/* Invoice Creator UI */}
                    {activeProject.demoPreview.type === 'invoice' && (
                      <div className="space-y-2 text-[10px] text-zinc-650 dark:text-zinc-350">
                        <div className="flex justify-between border-b border-zinc-200/50 dark:border-zinc-800/50 pb-2">
                          <span className="font-bold">INVOICE: {activeProject.demoPreview.invoiceNo}</span>
                          <span className="text-zinc-400">Date: 2026-06-18</span>
                        </div>
                        <table className="w-full text-left">
                          <thead>
                            <tr className="text-zinc-400">
                              <th className="font-medium">Item</th>
                              <th className="text-right font-medium">Qty</th>
                              <th className="text-right font-medium">Amt</th>
                            </tr>
                          </thead>
                          <tbody>
                            {activeProject.demoPreview.items.map((item, iIdx) => (
                              <tr key={iIdx} className="border-b border-zinc-200/20 dark:border-zinc-800/20">
                                <td className="py-1 max-w-[80px] truncate">{item.desc}</td>
                                <td className="text-right py-1">{item.qty}</td>
                                <td className="text-right py-1">${item.total}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                        <div className="flex justify-between font-bold text-zinc-900 dark:text-white pt-2 border-t border-zinc-200/50 dark:border-zinc-800/50">
                          <span>TOTAL (incl. GST):</span>
                          <span>${activeProject.demoPreview.total}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
