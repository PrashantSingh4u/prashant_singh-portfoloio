import PageHeader from '../components/PageHeader'
import Contact from '../components/Contact'

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's"
        accent="talk"
        intro="Email, call, or use the form below, whichever is easiest for you. Messages from the form land straight in my inbox."
      />
      <Contact />
    </>
  )
}
