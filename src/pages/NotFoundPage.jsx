import { ArrowLeft } from 'lucide-react'
import { Link } from '../router'

export default function NotFoundPage() {
  return (
    <section className="grid min-h-[80vh] place-items-center px-5 pt-24 text-center">
      <div>
        <p className="font-heading text-8xl font-black text-brand">404</p>
        <h1 className="mt-2 text-3xl font-extrabold">This page doesn&apos;t exist</h1>
        <p className="mt-2 text-zinc-600">The link may be broken, or the page may have moved.</p>
        <Link to="/" className="btn-primary mt-7">
          <ArrowLeft className="h-4 w-4" /> Back to home
        </Link>
      </div>
    </section>
  )
}
