import { useEffect } from 'react'
import { motion } from 'framer-motion'
import ScrollProgress from './components/ScrollProgress'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import AIAssistant from './components/AIAssistant'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import SkillsPage from './pages/SkillsPage'
import ProjectsPage from './pages/ProjectsPage'
import ExperiencePage from './pages/ExperiencePage'
import LinkedInPage from './pages/LinkedInPage'
import ContactPage from './pages/ContactPage'
import NotFoundPage from './pages/NotFoundPage'
import { useRouter } from './router-context'
import { pages, siteUrl } from './data'

const routes = {
  '/': HomePage,
  '/about': AboutPage,
  '/skills': SkillsPage,
  '/projects': ProjectsPage,
  '/experience': ExperiencePage,
  '/linkedin': LinkedInPage,
  '/contact': ContactPage,
}

export default function App() {
  const { path } = useRouter()
  const Page = routes[path] ?? NotFoundPage

  useEffect(() => {
    const page = pages.find((p) => p.path === path)
    document.title = page ? page.title : 'Page not found | Prashant Singh'
    // Keep the prerendered head tags in step when navigating inside the site.
    if (page) {
      document.querySelector('meta[name="description"]')?.setAttribute('content', page.description)
      document.querySelector('link[rel="canonical"]')?.setAttribute('href', siteUrl + (page.path === '/' ? '/' : page.path))
    }
  }, [path])

  return (
    <div className="relative isolate min-h-screen overflow-x-clip">
      <ScrollProgress />
      <Navbar />
      {/* Opacity only: a transform here would trap the fixed-position project modal. */}
      <motion.main key={path} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }}>
        <Page />
      </motion.main>
      <Footer />
      <AIAssistant />
    </div>
  )
}
