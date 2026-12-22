import ScrollProgress from './components/ScrollProgress'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import LinkedInProfile from './components/LinkedInProfile'
import Contact from './components/Contact'
import Footer from './components/Footer'
import AIAssistant from './components/AIAssistant'

export default function App() {
  return (
    <div className="relative isolate min-h-screen overflow-x-clip">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <LinkedInProfile />
        <Contact />
      </main>
      <Footer />
      <AIAssistant />
    </div>
  )
}
