import SectionHeading from '../components/SectionHeading'
import EditorialSection from '../components/EditorialSection'
import CTASection from '../components/CTASection'
import AdPlaceholder from '../components/AdPlaceholder'
import { fundamentals } from '../data/content'
import { useDocumentHead } from '../hooks/useDocumentHead'

export default function Detail() {
  useDocumentHead({
    title: 'Understanding Physical Development — HEIGHT MAX',
    description:
      'Genetics, nutrition, sleep, movement, training and posture — a clear, honest breakdown of what actually influences physical development.',
    canonicalPath: '/detail',
  })

  return (
    <>
      <section className="border-b border-line">
        <div className="container-content py-24 md:py-32">
          <p className="eyebrow mb-6">Detail</p>
          <h1 className="max-w-3xl font-display text-5xl leading-[1.05] text-bone md:text-6xl">
            Your body isn't a limit.
            <br /> It's a system.
          </h1>
          <p className="mt-8 max-w-lg text-[15px] leading-relaxed text-muted">
            Understand the factors that influence physical development, movement, posture and physique —
            and which of them you can actually change.
          </p>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="container-content py-20 md:py-28">
          <SectionHeading eyebrow="The Fundamentals" title="Eight factors, in the order they matter." />
          <div className="mt-14">
            <EditorialSection items={fundamentals} />
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="container-content grid gap-14 py-20 md:grid-cols-2 md:py-28">
          <div>
            <SectionHeading eyebrow="Potential" title="Genetics sets the ceiling. Environment decides the distance to it." />
          </div>
          <div className="space-y-5 text-[15px] leading-relaxed text-muted">
            <p>
              Adult height is determined largely by genetics — most researchers put the genetic contribution
              at somewhere around 80%, with the rest shaped by environment during the growing years. That
              ceiling cannot be raised by diet, exercise, stretching, or supplements. Only surgical procedures
              can alter height after growth plates close, and that's a medical decision entirely outside the
              scope of this site.
            </p>
            <p>
              What environment does determine is how close someone gets to their own genetic potential —
              particularly between the early teenage years and the early twenties, while growth plates are
              still active. Undernutrition, poor sleep, and inactivity during this window can mean someone
              doesn't reach the height their genetics would otherwise allow. That's the part worth paying
              attention to.
            </p>
          </div>
        </div>
      </section>

      <AdPlaceholder slot="detail-mid" />

      <section className="border-b border-line">
        <div className="container-content grid gap-14 py-20 md:grid-cols-2 md:py-28">
          <div>
            <SectionHeading eyebrow="Development" title="Nutrition, sleep and recovery do the actual building." />
          </div>
          <div className="space-y-5 text-[15px] leading-relaxed text-muted">
            <p>
              Protein supplies the amino acids used to build tissue. Calcium and vitamin D support bone
              density — not bone length. Zinc and iron are both linked to hormonal signaling and oxygen
              delivery, and deficiencies in either have been associated with slowed development.
            </p>
            <p>
              Sleep is where growth hormone release is concentrated, making it the single strongest lever
              someone in their growing years can control. Recovery — the rest between training sessions — is
              when the body actually adapts to the load it was placed under, whether that load came from
              training, daily movement, or simply staying active.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="container-content grid gap-14 py-20 md:grid-cols-2 md:py-28">
          <div>
            <SectionHeading eyebrow="Movement" title="Bones adapt to load. That's Wolff's Law." />
          </div>
          <div className="space-y-5 text-[15px] leading-relaxed text-muted">
            <p>
              Bone tissue remodels itself in response to the mechanical stress placed on it — a principle
              known as Wolff's Law. Resistance training and weight-bearing activity increase bone density and
              strength through this process. They do not increase bone length in someone whose growth plates
              are still open, and they cannot in someone whose plates have closed.
            </p>
            <p>
              This is often misunderstood through examples like the Maasai jumping tradition, sometimes cited
              as a "height hack." In reality, the Maasai's height is attributed to genetics and diet — the
              jumping itself is simply a good real-world example of mechanical loading building explosive
              strength and bone density, not a method for increasing height.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="container-content grid gap-14 py-20 md:grid-cols-2 md:py-28">
          <div>
            <SectionHeading eyebrow="Posture" title="Posture doesn't add height. It changes how you carry it." />
          </div>
          <div className="space-y-5 text-[15px] leading-relaxed text-muted">
            <p>
              Forward head posture, rounded shoulders, and limited thoracic mobility can all make someone
              appear shorter and less athletic than their actual skeletal height. Correcting these patterns
              doesn't change that underlying height, but it does change how tall, upright and confident a
              person looks and feels.
            </p>
            <p>
              Pelvic position plays a role too, though it's easy to overstate — posture is influenced by many
              interacting factors, not one single alignment issue. Building core and back strength, along with
              basic mobility work, is generally a safer and more useful frame than chasing one "fix."
            </p>
          </div>
        </div>
      </section>

      <div className="container-content py-10">
        <p className="text-xs leading-relaxed text-muted/70">
          This page is for general education and does not constitute medical advice. If you have concerns
          about your growth or development, speak with a qualified healthcare provider.
        </p>
      </div>

      <CTASection
        eyebrow="Go Deeper"
        title="This is the short version."
        description="The full guide walks through each of these areas in detail, with practical routines you can actually follow."
        ctaLabel="View The Guide"
        ctaTo="/product"
      />
    </>
  )
}
