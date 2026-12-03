import SectionHeading from '../components/SectionHeading'
import CTASection from '../components/CTASection'
import { useDocumentHead } from '../hooks/useDocumentHead'

export default function About() {
  useDocumentHead({
    title: 'About — HEIGHT MAX',
    description:
      'What HEIGHT MAX is, why it exists, and the philosophy behind it: realistic physical development, not miracle claims.',
    canonicalPath: '/about',
  })

  return (
    <>
      <section className="border-b border-line">
        <div className="container-content py-20 md:py-28">
          <p className="eyebrow mb-6">About</p>
          <h1 className="max-w-2xl font-display text-5xl leading-[1.05] text-bone md:text-6xl">
            An honest resource, not a sales pitch.
          </h1>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="container-content grid gap-14 py-20 md:grid-cols-2 md:py-28">
          <SectionHeading eyebrow="What This Is" title="A resource on physical development for the teenage and young-adult years." />
          <div className="space-y-5 text-[15px] leading-relaxed text-muted">
            <p>
              HEIGHT MAX is a website and companion guide about physical development — genetics, nutrition,
              sleep, movement, training, and posture — aimed at teens and young adults roughly between the
              ages of 14 and 22, when the body is still developing.
            </p>
            <p>
              It exists because most content aimed at this audience about height and physique either
              overpromises ("hacks" and "secrets" with no basis in biology) or underexplains (generic advice
              with no reasoning behind it). This site tries to do neither.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="container-content grid gap-14 py-20 md:grid-cols-2 md:py-28">
          <SectionHeading eyebrow="The Philosophy" title="Genetics sets the ceiling. Everything here is about the distance to it." />
          <div className="space-y-5 text-[15px] leading-relaxed text-muted">
            <p>
              Adult height has a genetic ceiling that cannot be changed by anything covered on this site —
              not food, not exercise, not stretching, not supplements. Only surgery can alter height after
              growth plates close, and that's outside the scope of what's discussed here.
            </p>
            <p>
              What is within someone's control is how close they get to their own genetic potential during
              their growing years, and how they carry themselves — through posture, movement, and general
              physical condition — regardless of where that ceiling happens to be. That distinction is the
              whole premise of this site.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="container-content py-20 md:py-28">
          <SectionHeading eyebrow="Who's Behind This" title="A note on credentials." />
          <div className="mt-8 max-w-2xl space-y-5 text-[15px] leading-relaxed text-muted">
            <p>
              <span className="placeholder-tag">Placeholder</span> — add a real author or team bio here,
              including any relevant background, before publishing. Do not state credentials, qualifications,
              or affiliations that can't be verified.
            </p>
            <p>
              Where content references research or established physiological mechanisms (such as bone
              remodeling or growth hormone signaling), it's written for general education and is not a
              substitute for guidance from a qualified healthcare provider.
            </p>
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Read More"
        title="See what the site actually covers."
        ctaLabel="Go to Detail"
        ctaTo="/detail"
      />
    </>
  )
}
