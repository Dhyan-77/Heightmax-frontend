import LegalPageLayout from '../layouts/LegalPageLayout'
import { useDocumentHead } from '../hooks/useDocumentHead'

export default function Disclaimer() {
  useDocumentHead({
    title: 'Disclaimer — HEIGHT MAX',
    description: 'Important context on the educational nature of HEIGHT MAX and the limits of what it can promise.',
    canonicalPath: '/disclaimer',
  })

  return (
    <LegalPageLayout title="Disclaimer" updated="[Placeholder — insert date of publication]">
      <div>
        <h2>Educational Content Only</h2>
        <p>
          HEIGHT MAX provides general educational information about physical development, genetics,
          nutrition, sleep, movement, training, and posture. Nothing on this Site or in the Height &amp;
          Physique Guide constitutes medical advice, and nothing here is intended to diagnose, treat, cure,
          or prevent any condition.
        </p>
      </div>

      <div>
        <h2>No Height-Increase Guarantee</h2>
        <p>
          Adult height is determined primarily by genetics, which establishes a ceiling that cannot be
          changed through diet, exercise, stretching, supplements, or any other method described on this
          Site or in the Guide. Only surgical procedures can alter height after growth plates have closed,
          and that decision is entirely outside the scope of this Site. Environmental factors such as
          nutrition, sleep, and activity can influence how close someone gets to their own genetic potential
          during the growing years — they do not raise that potential.
        </p>
        <p>
          Any content describing bone remodeling, growth hormone, posture, or mobility refers to bone
          density, bone strength, appearance, or comfort — never to an increase in skeletal height beyond
          genetic potential.
        </p>
      </div>

      <div>
        <h2>Consult a Professional</h2>
        <p>
          If you have concerns about your growth, development, nutrition, or any medical condition, speak
          with a qualified healthcare provider. This Site is not a substitute for professional medical,
          nutritional, or psychological advice, diagnosis, or treatment.
        </p>
      </div>

      <div>
        <h2>Individual Results Vary</h2>
        <p>
          References to research, physiological mechanisms, or general patterns are provided for
          understanding, not as a promise of individual outcomes. We do not use testimonials, reviews, or
          statistics that cannot be substantiated.
        </p>
      </div>

      <div>
        <h2>External Links</h2>
        <p>
          This Site may link to third-party resources for further reading. We don't control and aren't
          responsible for the content of external sites.
        </p>
      </div>

      <div>
        <h2>Contact</h2>
        <p>
          Questions about this disclaimer can be sent via the{' '}
          <a href="/contact" className="text-bone underline decoration-line underline-offset-4">
            contact page
          </a>
          .
        </p>
      </div>
    </LegalPageLayout>
  )
}
