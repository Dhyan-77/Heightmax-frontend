import Button from '../components/Button'
import { useDocumentHead } from '../hooks/useDocumentHead'

export default function NotFound() {
  useDocumentHead({
    title: 'Page Not Found — HEIGHT MAX',
    description: 'The page you were looking for doesn\'t exist.',
    canonicalPath: '/404',
  })

  return (
    <section className="flex min-h-[70vh] items-center justify-center border-b border-line">
      <div className="container-content flex flex-col items-center py-24 text-center">
        <p className="eyebrow mb-6">404</p>
        <h1 className="font-display text-5xl leading-[1.05] text-bone md:text-6xl">
          This page doesn't exist.
        </h1>
        <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-muted">
          The page you're looking for may have moved or never existed. Here's how to find your way back.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button to="/">Back to Home</Button>
          <Button to="/detail" variant="ghost">
            Explore Detail →
          </Button>
        </div>
      </div>
    </section>
  )
}
