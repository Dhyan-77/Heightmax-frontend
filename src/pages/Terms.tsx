import LegalPageLayout from '../layouts/LegalPageLayout'
import { useDocumentHead } from '../hooks/useDocumentHead'

export default function Terms() {
  useDocumentHead({
    title: 'Terms of Service — HEIGHT MAX',
    description: 'The terms that govern your use of the HEIGHT MAX website and digital guide.',
    canonicalPath: '/terms',
  })

  return (
    <LegalPageLayout title="Terms of Service" updated="August 26, 2026">
      <p>
        These Terms of Service ("Terms") govern your use of HEIGHT MAX (the "Site") and any digital
        products sold through it, including the Height &amp; Physique Guide (the "Guide"). By accessing
        or using the Site, you agree to these Terms.
      </p>

      <div>
        <h2>Who Operates This Site</h2>
        <p>
          HEIGHT MAX is operated by <strong>Dhyan Shetty</strong>.
          For questions regarding these Terms, please contact us at{' '}
          <a
            href="mailto:heightmax265@gmail.com"
            className="text-bone underline decoration-line underline-offset-4"
          >
            heightmax265@gmail.com
          </a>
          .
        </p>
      </div>

      <div>
        <h2>Use of the Site</h2>
        <p>
          You may use this Site for lawful purposes and in accordance with these Terms. You agree not to
          misuse the Site, attempt to interfere with its operation, or use its content for unlawful
          purposes.
        </p>
      </div>

      <div>
        <h2>Educational Information</h2>
        <p>
          The information provided on this Site and in the Guide is intended for general educational and
          informational purposes only. It is not medical advice, diagnosis, treatment, or a substitute for
          advice from a qualified healthcare or fitness professional.
        </p>
      </div>

      <div>
        <h2>Digital Products</h2>
        <ul>
          <li>
            The Height &amp; Physique Guide is a digital product delivered electronically. No physical
            product will be shipped.
          </li>
          <li>
            Access to the Guide is provided after successful payment through our third-party payment
            provider, SuperProfile.
          </li>
          <li>
            The Guide is intended for personal use only and may not be copied, resold, redistributed,
            uploaded, or shared publicly without permission.
          </li>
        </ul>
      </div>

      <div>
        <h2>Payment</h2>
        <p>
          Payments for digital products are processed through our third-party payment provider,
          <strong> SuperProfile</strong>.
        </p>
      </div>

      <div>
        <h2>Refunds and Cancellations</h2>
        <p>
          Because the Guide is a digital product delivered electronically, purchases are generally
          non-refundable once access to the digital product has been provided, except where a refund is
          required by applicable law or where a genuine technical issue prevents access to the purchased
          product.
        </p>

        <p>
          If you experience a problem accessing the Guide after purchase, please contact us at{' '}
          <a
            href="mailto:heightmax265@gmail.com"
            className="text-bone underline decoration-line underline-offset-4"
          >
            heightmax265@gmail.com
          </a>{' '}
          and we will review the issue.
        </p>
      </div>

      <div>
        <h2>No Guaranteed Results</h2>
        <p>
          The Site and Guide discuss physical development, including factors such as genetics, nutrition,
          sleep, movement, training, and posture. Individual results vary from person to person.
        </p>

        <p>
          Nothing on this Site or in the Guide guarantees an increase in height, a specific physical
          appearance, or any other particular result. In particular, exercises, stretches, supplements, or
          nutrition cannot lengthen the bones of an adult after growth plates have fused.
        </p>
      </div>

      <div>
        <h2>Health and Safety</h2>
        <p>
          You are responsible for determining whether any exercise, activity, or recommendation is
          appropriate for you. If you have a medical condition, injury, or other health concern, consult a
          qualified healthcare professional before beginning a new exercise or nutrition program.
        </p>
      </div>

      <div>
        <h2>Intellectual Property</h2>
        <p>
          Unless otherwise stated, the content on this Site and in the Guide, including text, graphics,
          images, branding, layout, and other materials, belongs to{' '}
          <strong>Dhyan Shetty</strong>.
        </p>

        <p>
          You may access and use the Guide for your own personal use. You may not reproduce, distribute,
          modify, sell, sublicense, or publicly share any portion of the Guide or Site content without
          prior written permission.
        </p>
      </div>

      <div>
        <h2>Third-Party Links and Services</h2>
        <p>
          The Site may contain links to third-party websites, services, products, or platforms. We are not
          responsible for the content, availability, policies, or practices of third-party services.
        </p>

        <p>
          Payments and certain website functions may also be provided by third-party services and may be
          subject to their own terms and privacy policies.
        </p>
      </div>

      <div>
        <h2>Limitation of Liability</h2>
        <p>
          To the fullest extent permitted by applicable law, HEIGHT MAX and its operator shall not be
          responsible for indirect, incidental, consequential, or other damages arising from your use of
          the Site or Guide.
        </p>

        <p>
          The Site and Guide are provided for general informational and educational purposes and are
          provided without guarantees regarding individual results.
        </p>
      </div>

      <div>
        <h2>Changes to These Terms</h2>
        <p>
          We may update these Terms from time to time. Any changes will be reflected by updating the date
          shown at the top of this page. Your continued use of the Site after changes are published
          constitutes acceptance of the updated Terms.
        </p>
      </div>

      <div>
        <h2>Contact</h2>
        <p>
          If you have questions about these Terms, please contact us through the{' '}
          <a
            href="/contact"
            className="text-bone underline decoration-line underline-offset-4"
          >
            contact page
          </a>{' '}
          or at{' '}
          <a
            href="mailto:heightmax265@gmail.com"
            className="text-bone underline decoration-line underline-offset-4"
          >
            heightmax265@gmail.com
          </a>
          .
        </p>
      </div>
    </LegalPageLayout>
  )
}