import { useState, useRef, useEffect } from 'react'
import { MessageSquareCode, X, Send, Bot, User, Loader2, Sparkles } from 'lucide-react'

const initialMessages = [
  {
    id: 'welcome',
    text: "Hi there! I am Prashant's AI Assistant. Ask me anything about his skills, education, GPA, projects, or hireability!",
    sender: 'bot'
  }
]

const quickQueries = [
  { label: 'What is his B.Tech GPA?', value: 'gpa' },
  { label: 'Tell me about Yojna Mitra', value: 'yojna' },
  { label: 'What are his top skills?', value: 'skills' },
  { label: 'Are you open to internships?', value: 'hire' }
]

const responsesMap = {
  gpa: "Prashant is pursuing his Bachelor of Technology in Computer Science Engineering at Babu Banarasi Das University (Lucknow) and has maintained a strong GPA of 7.8!",
  yojna: "Yojna Mitra is an AI-powered platform Prashant built to help users check eligibility for government schemes. It uses React.js, Node.js, PostgreSQL, NLP, and features a chatbot integrated with the Gemini API and multilingual support via Google Translate API.",
  skills: "Prashant's top skills include:\n• Languages: Python, JavaScript, C++, PHP, SQL, Java\n• Web: React.js, Node.js, Express.js, HTML/CSS\n• Back-end: Django, PostgreSQL, MySQL, SQLite, MongoDB\n• Tools: Git/GitHub, Docker, VS Code, Postman",
  hire: "Yes! Prashant is actively seeking software engineering internships and project collaborations. He is set to graduate in July 2027. You can contact him at singhprashant8593@gmail.com or +91-9555990193.",
  summarizer: "The AI Blog Summarizer is a Chrome extension Prashant developed. It uses JavaScript, Chrome Extension APIs, and NLP techniques to extract content and create summaries of lengthy articles.",
  invoice: "The Invoice Generator is an automated billing web application built with React, Node, and MySQL. It features real-time tax calculations, PDF receipt exports, and Gemini API utilities.",
  education: "Prashant studies Computer Science Engineering at Babu Banarasi Das University (2023-2027). Previously, he studied at HAL School Korwa, Amethi, scoring 72% in intermediate (Class XII) and 87.6% in high school (Class X).",
  hackathon: "Prashant won the BBDU Kalpathon Hackathon (in collaboration with IEEE), placed in the Top 5 at the Ivedx Code Hackathon, and was a zonal finalist in the IIT Patna Hackathon.",
  nss: "Prashant is an active National Service Scheme (NSS) volunteer contributing to community drives, and he organized a Virtual Lab Workshop with IIT Kanpur in 2025.",
  default: "I'm not fully sure about that specific detail, but Prashant is a highly motivated CS undergrad with expertise in React, Node, SQL, and AI chatbot integrations. You can check his GitHub (PrashantSingh4u) or mail him at singhprashant8593@gmail.com!"
}

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState(initialMessages)
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  const getBotResponse = (query) => {
    const q = query.toLowerCase()
    if (q.includes('gpa') || q.includes('grade') || q.includes('pointer')) return responsesMap.gpa
    if (q.includes('yojna') || q.includes('mitra') || q.includes('government')) return responsesMap.yojna
    if (q.includes('skill') || q.includes('framework') || q.includes('language') || q.includes('stack')) return responsesMap.skills
    if (q.includes('hire') || q.includes('intern') || q.includes('job') || q.includes('work') || q.includes('offer')) return responsesMap.hire
    if (q.includes('summar') || q.includes('chrome') || q.includes('extension')) return responsesMap.summarizer
    if (q.includes('invoice') || q.includes('billing') || q.includes('receipt')) return responsesMap.invoice
    if (q.includes('education') || q.includes('college') || q.includes('university') || q.includes('school')) return responsesMap.education
    if (q.includes('hackathon') || q.includes('award') || q.includes('win') || q.includes('kalpathon')) return responsesMap.hackathon
    if (q.includes('nss') || q.includes('volunteer') || q.includes('kanpur')) return responsesMap.nss
    return responsesMap.default
  }

  const handleSendMessage = (text, isQuick = false) => {
    if (!text.trim()) return

    // User Message
    const userMsg = { id: Date.now().toString(), text, sender: 'user' }
    setMessages((prev) => [...prev, userMsg])
    setInputValue('')

    // Simulate typing latency
    setIsTyping(true)
    setTimeout(() => {
      setIsTyping(false)
      const botResponseText = isQuick ? responsesMap[text] : getBotResponse(text)
      const botMsg = { id: (Date.now() + 1).toString(), text: botResponseText, sender: 'bot' }
      setMessages((prev) => [...prev, botMsg])
    }, 1000)
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-4 rounded-full bg-primary hover:bg-primary-dark text-white shadow-xl hover:shadow-2xl transition-all duration-300 scale-100 hover:scale-105 active:scale-95 cursor-pointer glow-hover"
        aria-label="Ask AI Assistant"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageSquareCode className="w-6 h-6" />}
      </button>

      {/* Chatbox Window */}
      {isOpen && (
        <div className="w-[90vw] sm:w-[360px] h-[450px] rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-2xl flex flex-col overflow-hidden mb-4 animate-in fade-in slide-in-from-bottom-5 duration-200">
          
          {/* Header */}
          <div className="p-4 bg-gradient-to-r from-primary to-secondary text-white flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <Bot className="w-5 h-5 animate-pulse" />
              <div>
                <h3 className="font-bold text-sm font-heading leading-tight">Prashant's Assistant</h3>
                <div className="flex items-center space-x-1 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  <span className="text-[10px] text-zinc-100 font-semibold uppercase tracking-wider">AI Simulation Online</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-lg hover:bg-white/20 text-white/80 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-grow p-4 overflow-y-auto space-y-4 bg-zinc-50/50 dark:bg-zinc-900/10">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex items-start space-x-2 max-w-[85%] ${
                  msg.sender === 'user' ? 'ml-auto flex-row-reverse space-x-reverse' : ''
                }`}
              >
                {/* Avatar Icon */}
                <div
                  className={`p-1.5 rounded-lg shrink-0 mt-0.5 ${
                    msg.sender === 'user'
                      ? 'bg-primary/10 text-primary'
                      : 'bg-zinc-200 dark:bg-zinc-850 text-zinc-700 dark:text-zinc-350'
                  }`}
                >
                  {msg.sender === 'user' ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
                </div>

                {/* Bubble */}
                <div
                  className={`p-3 rounded-2xl text-xs leading-relaxed whitespace-pre-line ${
                    msg.sender === 'user'
                      ? 'bg-primary text-white font-medium rounded-tr-none'
                      : 'bg-white dark:bg-zinc-900 border border-zinc-205 dark:border-zinc-800 text-zinc-805 dark:text-zinc-300 rounded-tl-none shadow-sm'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex items-center space-x-2 max-w-[85%]">
                <div className="p-1.5 rounded-lg bg-zinc-200 dark:bg-zinc-850 text-zinc-750 shrink-0">
                  <Bot className="w-3.5 h-3.5" />
                </div>
                <div className="p-3 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-205 dark:border-zinc-800 rounded-tl-none flex items-center space-x-1.5">
                  <Loader2 className="w-3.5 h-3.5 text-zinc-400 animate-spin" />
                  <span className="text-[10px] text-zinc-400 font-semibold uppercase tracking-wider">Thinking...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Queries container */}
          {messages.length === 1 && (
            <div className="px-4 py-2 bg-zinc-50 dark:bg-zinc-900/30 border-t border-zinc-100 dark:border-zinc-800/50">
              <div className="text-[9px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider mb-2 flex items-center space-x-1">
                <Sparkles className="w-2.5 h-2.5 text-secondary" />
                <span>Quick Questions</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {quickQueries.map((query, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(query.value, true)}
                    className="text-[10px] px-2.5 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-350 hover:bg-primary/10 hover:text-primary dark:hover:bg-primary/20 hover:border-primary/30 transition-all duration-200 text-left cursor-pointer"
                  >
                    {query.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Message Input Panel */}
          <form
            onSubmit={(e) => {
              e.preventDefault()
              handleSendMessage(inputValue)
            }}
            className="p-3 border-t border-zinc-200/50 dark:border-zinc-800 bg-white dark:bg-zinc-950 flex items-center space-x-2"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask about Prashant..."
              className="flex-grow px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-800 dark:text-white text-xs outline-none focus:border-primary transition-colors"
            />
            <button
              type="submit"
              disabled={!inputValue.trim() || isTyping}
              className="p-2 rounded-xl bg-primary hover:bg-primary-dark disabled:bg-primary/50 text-white transition-colors cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}
    </div>
  )
}
