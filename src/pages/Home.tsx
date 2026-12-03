import StatueSection from '../components/StatueSection'
import SectionHeading from '../components/SectionHeading'
import ProductPreview from '../components/ProductPreview'
import CTASection from '../components/CTASection'
import { whatWeCover } from '../data/content'
import { useDocumentHead } from '../hooks/useDocumentHead'

export default function Home() {
  useDocumentHead({
    title: 'HEIGHT MAX — Build the Best Version of Yourself',
    description:
      'A practical approach to physical development, movement, posture, fitness and better habits — grounded in realistic expectations, not miracle claims.',
    canonicalPath: '/',
  })

  return (
    <>
      <StatueSection />

      <section className="border-b border-line">
        <div className="container-content grid gap-14 py-24 md:grid-cols-[0.9fr_1.1fr] md:py-32">
          <SectionHeading eyebrow="The Approach" title="Realistic development, not miracle solutions." />
          <div className="space-y-5 text-[15px] leading-relaxed text-muted">
            <p>
              Genetics sets a ceiling for adult height. Nothing you eat, stretch, or do in the gym can raise
              that ceiling — only surgery can. What environment does control is how close someone gets to
              their own genetic potential during the years their body is still developing.
            </p>
            <p>
              HEIGHT MAX exists to explain that distinction clearly, and to focus on the parts of physical
              development that are actually within your control: nutrition, sleep, movement, training, posture
              and consistency.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="container-content py-24 md:py-32">
          <SectionHeading eyebrow="What We Cover" title="Eight areas, one system." align="center" />
          <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden border border-line sm:grid-cols-2 lg:grid-cols-4">
            {whatWeCover.map((item) => (
              <div key={item.title} className="border border-line bg-ink p-7 rounded-2xl">
                <h3 className="font-display text-xl text-bone">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProductPreview />

      <CTASection
        eyebrow="Start Where You Are"
        title="No hacks. Just what actually works."
        description="Learn the difference between what you can control and what you can't — and build habits around the parts that matter."
        ctaLabel="Explore the Guide"
        ctaTo="/product"
      />
    </>
  )
}
