import Button from './Button'

interface CTASectionProps {
  eyebrow?: string
  title: string
  description?: string
  ctaLabel: string
  /** Internal route, e.g. "/product". Use ctaHref instead for anchors or external links. */
  ctaTo?: string
  /** Anchor (e.g. "#checkout") or external URL. Takes precedence over ctaTo. */
  ctaHref?: string
}

export default function CTASection({ eyebrow, title, description, ctaLabel, ctaTo, ctaHref }: CTASectionProps) {
  return (
    <section className="border-b border-line">
      <div className="container-content flex flex-col items-center py-24 text-center md:py-32">
        {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}
        <h2 className="max-w-2xl font-display text-4xl leading-[1.1] text-bone md:text-5xl">{title}</h2>
        {description && <p className="mt-6 max-w-md text-[15px] leading-relaxed text-muted">{description}</p>}
        <div className="mt-10">
          {ctaHref ? <Button href={ctaHref}>{ctaLabel}</Button> : <Button to={ctaTo}>{ctaLabel}</Button>}
        </div>
      </div>
    </section>
  )
}
