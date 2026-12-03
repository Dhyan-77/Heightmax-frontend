import Button from '../components/Button'
import SectionHeading from '../components/SectionHeading'
import EditorialSection from '../components/EditorialSection'
import CTASection from '../components/CTASection'
import { tableOfContents, whatYouGet } from '../data/content'
import { useDocumentHead } from '../hooks/useDocumentHead'

export default function Product() {
  useDocumentHead({
    title: 'The Height & Physique Guide — HEIGHT MAX',
    description:
      'A practical, honest guide to physical development, posture, movement and habit-building for teens and young adults. $1.99.',
    canonicalPath: '/product',
  })

  return (
    <>
      <section className="border-b border-line">
        <div className="container-content grid items-center gap-14 py-20 md:grid-cols-2 md:py-28">
          <div>
            <p className="eyebrow mb-6">The Guide</p>
            <h1 className="font-display text-5xl leading-[1.05] text-bone md:text-6xl">
              The Height &amp; Physique Guide
            </h1>
            <p className="mt-7 max-w-md text-[15px] leading-relaxed text-muted">
              A practical guide to understanding physical development, building better habits, improving
              movement and making the most of your individual potential.
            </p>
            <p className="mt-8 font-display text-3xl text-bone">$6.99</p>
            <div className="mt-8">
              {/* This links to an external payment provider once configured. No fake checkout is implemented. */}
              <Button href="https://superprofile.bio/vp/height-max-—-the-practical-guide-to-maximizing-your-height-potential">Get The Guide →</Button>
            </div>
          </div>

          <div className="flex justify-center">
            {/* Replace with the real ebook cover image, e.g. /ebook-cover.jpg */}
            <div className="flex aspect-[3/4] w-full max-w-[320px] items-center justify-center border border-line bg-panel">
            <img
            src = "/product.png"/>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="container-content py-20 md:py-28">
          <SectionHeading eyebrow="What's Inside" title="Eight chapters, start to finish." />
          <div className="mt-14">
            <EditorialSection items={tableOfContents} />
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="container-content grid gap-14 py-20 md:grid-cols-2 md:py-28">
          <SectionHeading eyebrow="Why This Guide Exists" title="Most height content sells hope. This one sells clarity." />
          <div className="space-y-5 text-[15px] leading-relaxed text-muted">
            <p>
              This guide exists because most content aimed at teens and young adults about height either
              overpromises or oversimplifies — "hacks," "secrets," and exercises claimed to add inches with no
              basis in how bone growth actually works.
            </p>
            <p>
              This is the opposite approach: a clear explanation of what genetics actually controls, what
              environment actually controls, and what to focus on during the years that window is still open —
              without the hype.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="container-content py-20 md:py-28">
          <SectionHeading eyebrow="What You Get" title="Inside the guide." />
          <ul className="mt-12 grid gap-px overflow-hidden border border-line sm:grid-cols-2">
            {whatYouGet.map((item) => (
              <li key={item} className="border border-line bg-ink p-6 text-sm leading-relaxed text-muted">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="container-content max-w-[760px] py-16 md:py-20">
          <p className="eyebrow mb-4">Important Disclaimer</p>
          <p className="text-sm leading-relaxed text-muted">
            This guide does not guarantee any increase in adult height. No exercise, food, supplement, or
            routine described in it can raise your genetic height ceiling — only surgical intervention can,
            and that decision is entirely outside the scope of this material. This guide is educational and is
            not a substitute for professional medical advice. If you have specific concerns about your growth
            or development, consult a qualified healthcare provider.
          </p>
        </div>
      </section>

      <div id="checkout" />
      <CTASection
        title="Ready when you are."
        description="Checkout is handled by an external payment provider. This button will link there once it's connected."
        ctaLabel="Get The Guide →"
        ctaHref="#checkout"
      />
    </>
  )
}
