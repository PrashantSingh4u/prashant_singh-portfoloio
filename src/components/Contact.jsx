import { useState } from 'react'
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle2, AlertCircle } from 'lucide-react'

// ==========================================
// 💡 CONFIGURATION: paste your free access key below!
// Get a key instantly at: https://web3forms.com/
// ==========================================
const WEB3FORMS_ACCESS_KEY = "2d949dc4-df4c-413e-a2f4-2f38e86919e1"

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState(null) // 'success', 'error', or 'key-missing'
  const [errors, setErrors] = useState({})

  const validate = () => {
    const tempErrors = {}
    if (!formData.name.trim()) tempErrors.name = 'Name is required'
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Invalid email address'
    }
    if (!formData.subject.trim()) tempErrors.subject = 'Subject is required'
    if (!formData.message.trim()) tempErrors.message = 'Message is required'
    setErrors(tempErrors)
    return Object.keys(tempErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    // Check if the user has replaced the default access key
    if (WEB3FORMS_ACCESS_KEY === "YOUR_ACCESS_KEY_HERE" || !WEB3FORMS_ACCESS_KEY.trim()) {
      setStatus('key-missing')
      return
    }

    setLoading(true)
    setStatus(null)

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          from_name: `Portfolio Visitor: ${formData.name}`,
          subject_line: `New message: ${formData.subject}`
        })
      })

      const result = await response.json()

      if (result.success) {
        setStatus('success')
        setFormData({ name: '', email: '', subject: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch (err) {
      console.error("Email submission error:", err)
      setStatus('error')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    // Clear error for that field when user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  return (
    <section id="contact" className="py-20 bg-transparent relative">
      <div className="w-[92%] max-w-5xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold font-heading text-zinc-900 dark:text-white mb-4">
            Get in <span className="text-gradient">Touch</span>
          </h2>
          <p className="text-zinc-400 text-sm md:text-base max-w-md mx-auto">
            Have an internship opportunity or a project in mind? Reach out and let's collaborate!
          </p>
          <div className="w-12 h-1 bg-primary mx-auto rounded-full mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-stretch">
          {/* Contact Details Info */}
          <div className="md:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <h3 className="text-xl font-bold font-heading text-zinc-900 dark:text-white">
                Contact Information
              </h3>
              <p className="text-sm text-zinc-405 dark:text-zinc-400 leading-relaxed">
                Feel free to email me, call me, or ping me on LinkedIn. I am generally responsive to queries within 24 hours.
              </p>
            </div>

            <div className="space-y-6 flex-grow py-6 md:py-0">
              {/* Email item */}
              <div className="flex items-center space-x-4">
                <div className="p-3.5 rounded-xl bg-primary/10 text-primary border border-primary/20 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-zinc-400 dark:text-zinc-550 uppercase tracking-wider">Email Me</div>
                  <a
                    href="mailto:singhprashant8593@gmail.com"
                    className="text-sm font-semibold text-zinc-800 dark:text-zinc-300 hover:text-primary transition-colors"
                  >
                    singhprashant8593@gmail.com
                  </a>
                </div>
              </div>

              {/* Phone item */}
              <div className="flex items-center space-x-4">
                <div className="p-3.5 rounded-xl bg-secondary/10 text-secondary border border-secondary/20 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-zinc-400 dark:text-zinc-550 uppercase tracking-wider">Call Me</div>
                  <a
                    href="tel:+919555990193"
                    className="text-sm font-semibold text-zinc-800 dark:text-zinc-300 hover:text-primary transition-colors"
                  >
                    +91-9555990193
                  </a>
                </div>
              </div>

              {/* Location item */}
              <div className="flex items-center space-x-4">
                <div className="p-3.5 rounded-xl bg-pink-505/10 text-pink-500 border border-pink-500/20 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-zinc-400 dark:text-zinc-550 uppercase tracking-wider">Location</div>
                  <div className="text-sm font-semibold text-zinc-800 dark:text-zinc-300">
                    Lucknow, Uttar Pradesh, India
                  </div>
                </div>
              </div>
            </div>

            {/* Access Key reminder alert */}
            {WEB3FORMS_ACCESS_KEY === "YOUR_ACCESS_KEY_HERE" && (
              <div className="p-4 rounded-xl border border-amber-500/20 bg-amber-500/5 text-amber-500 text-xs flex items-start space-x-2.5">
                <AlertCircle className="w-4.5 h-4.5 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold">Setup Required:</span> Paste your Web3Forms key in <code className="bg-zinc-800 px-1 py-0.5 rounded text-[10px] text-zinc-200">Contact.jsx</code> on line 9 to receive submissions directly.
                </div>
              </div>
            )}
          </div>

          {/* Contact Form Card */}
          <div className="md:col-span-7">
            <div className="p-6 md:p-8 rounded-2xl border border-zinc-200/50 dark:border-zinc-800/50 glass shadow-sm">
              
              {status === 'success' ? (
                <div className="flex flex-col items-center justify-center text-center py-12 space-y-4 animate-in fade-in duration-300">
                  <CheckCircle2 className="w-16 h-16 text-emerald-500 animate-bounce" />
                  <h3 className="text-xl font-bold font-heading text-zinc-900 dark:text-white">Message Sent Successfully!</h3>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-xs">
                    Thank you! Your message has been sent. Prashant will receive it in his inbox and respond to you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  
                  {status === 'key-missing' && (
                    <div className="p-3.5 rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-500 text-xs flex items-center space-x-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>Form disabled: Paste your Web3Forms key on line 9 of <code className="bg-zinc-800/50 px-1 py-0.5 rounded font-mono">Contact.jsx</code> to enable emails.</span>
                    </div>
                  )}

                  {status === 'error' && (
                    <div className="p-3.5 rounded-xl border border-red-500/30 bg-red-500/10 text-red-500 text-xs flex items-center space-x-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>Failed to send. Please check your internet connection or email setting.</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name input */}
                    <div className="space-y-1.5">
                      <label htmlFor="name" className="text-xs font-semibold text-zinc-700 dark:text-zinc-350">
                        Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={`w-full px-4 py-2.5 rounded-xl border bg-white dark:bg-zinc-900/50 text-zinc-800 dark:text-white text-sm outline-none transition-all duration-200 focus:border-primary ${
                          errors.name ? 'border-red-500' : 'border-zinc-200/50 dark:border-zinc-805'
                        }`}
                        placeholder="John Doe"
                      />
                      {errors.name && <span className="text-[10px] text-red-500 font-medium">{errors.name}</span>}
                    </div>

                    {/* Email input */}
                    <div className="space-y-1.5">
                      <label htmlFor="email" className="text-xs font-semibold text-zinc-700 dark:text-zinc-350">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full px-4 py-2.5 rounded-xl border bg-white dark:bg-zinc-900/50 text-zinc-800 dark:text-white text-sm outline-none transition-all duration-200 focus:border-primary ${
                          errors.email ? 'border-red-500' : 'border-zinc-200/50 dark:border-zinc-805'
                        }`}
                        placeholder="john@example.com"
                      />
                      {errors.email && <span className="text-[10px] text-red-500 font-medium">{errors.email}</span>}
                    </div>
                  </div>

                  {/* Subject input */}
                  <div className="space-y-1.5">
                    <label htmlFor="subject" className="text-xs font-semibold text-zinc-700 dark:text-zinc-350">
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className={`w-full px-4 py-2.5 rounded-xl border bg-white dark:bg-zinc-900/50 text-zinc-800 dark:text-white text-sm outline-none transition-all duration-200 focus:border-primary ${
                        errors.subject ? 'border-red-500' : 'border-zinc-200/50 dark:border-zinc-805'
                      }`}
                      placeholder="Collaboration opportunity..."
                    />
                    {errors.subject && <span className="text-[10px] text-red-500 font-medium">{errors.subject}</span>}
                  </div>

                  {/* Message input */}
                  <div className="space-y-1.5">
                    <label htmlFor="message" className="text-xs font-semibold text-zinc-700 dark:text-zinc-350">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows="4"
                      className={`w-full px-4 py-2.5 rounded-xl border bg-white dark:bg-zinc-900/50 text-zinc-805 dark:text-white text-sm outline-none transition-all duration-200 focus:border-primary resize-none ${
                        errors.message ? 'border-red-500' : 'border-zinc-200/50 dark:border-zinc-805'
                      }`}
                      placeholder="Write your message here..."
                    />
                    {errors.message && <span className="text-[10px] text-red-500 font-medium">{errors.message}</span>}
                  </div>

                  {/* Submit button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center space-x-2 px-6 py-3 rounded-xl bg-primary hover:bg-primary-dark disabled:bg-primary/50 text-white font-medium text-sm transition-all duration-200 shadow cursor-pointer mt-2"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending message...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
