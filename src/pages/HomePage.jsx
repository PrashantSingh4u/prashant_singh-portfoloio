import Hero from '../components/Hero'
import About from '../components/About'
import Skills from '../components/Skills'
import Projects from '../components/Projects'
import Experience from '../components/Experience'
import LinkedInProfile from '../components/LinkedInProfile'
import Contact from '../components/Contact'

export default function HomePage() {
  return (
    <>
      <Hero />
      <About showMore />
      <Skills />
      <Projects />
      <Experience />
      <LinkedInProfile />
      <Contact />
    </>
  )
}
