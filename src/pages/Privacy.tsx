import LegalPageLayout from '../layouts/LegalPageLayout'
import { useDocumentHead } from '../hooks/useDocumentHead'

export default function Privacy() {
  useDocumentHead({
    title: 'Privacy Policy — HEIGHT MAX',
    description:
      'Privacy Policy explaining how HEIGHT MAX collects, uses, and protects information.',
    canonicalPath: '/privacy',
  })

  return (
    <LegalPageLayout
      title="Privacy Policy"
      updated="August 26, 2026"
    >
      <p>
        This Privacy Policy explains how HEIGHT MAX ("we," "our," "us," or
        "the site") collects, uses, and protects information when you visit
        and use this website.
      </p>

      <p>
        This policy applies to{' '}
        <strong>https://heightmaxed.netlify.app</strong>.
      </p>

      <div>
        <h2>Who We Are</h2>

        <p>
          HEIGHT MAX is operated by{' '}
          <strong>Dhyan Shetty</strong>.
        </p>

        <p>
          If you have questions about this Privacy Policy or how your
          information is handled, you can contact us at{' '}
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
        <h2>Information We Collect</h2>

        <p>
          The information we collect depends on how you interact with the
          website.
        </p>

        <h3>Information You Provide</h3>

        <p>
          If you contact us through the website, we may collect information
          such as your name, email address, and the contents of your message.
          We use this information only for the purpose of responding to your
          request and communicating with you.
        </p>

        <h3>Information Collected Automatically</h3>

        <p>
          When you visit the website, certain technical information may be
          collected automatically. This may include your IP address,
          browser type, device type, operating system, referring pages,
          pages visited, approximate location, and information about how you
          interact with the website.
        </p>

        <p>
          We use Google Analytics to help us understand how visitors use the
          website, such as which pages are viewed and how visitors navigate
          the site. Google Analytics may use cookies and similar technologies
          to collect this information.
        </p>
      </div>

      <div>
        <h2>Cookies and Similar Technologies</h2>

        <p>
          Our website may use cookies and similar technologies for essential
          website functionality, analytics, advertising, and other purposes
          described in our{' '}
          <a
            href="/cookies"
            className="text-bone underline decoration-line underline-offset-4"
          >
            Cookie Policy
          </a>
          .
        </p>

        <p>
          Cookies may be placed by us or by third-party services that operate
          on our behalf or provide services used by the website.
        </p>
      </div>

      <div>
        <h2>Google AdSense and Advertising</h2>

        <p>
          If Google AdSense is enabled on this website, Google and its
          advertising partners may use cookies, web beacons, IP addresses,
          and similar technologies to provide, measure, and improve
          advertising.
        </p>

        <p>
          Third-party vendors, including Google, may use cookies to serve
          advertisements based on a user's prior visits to this website or
          other websites.
        </p>

        <p>
          Google may use information collected through advertising
          technologies to help determine which advertisements are shown to
          users. Depending on applicable settings and consent, advertisements
          may be personalized based on information such as previous visits,
          interests, or interactions.
        </p>

        <p>
          Users can manage their Google advertising personalization settings
          through{' '}
          <a
            href="https://adssettings.google.com/"
            target="_blank"
            rel="noreferrer"
            className="text-bone underline decoration-line underline-offset-4"
          >
            Google Ads Settings
          </a>
          .
        </p>

        <p>
          Google also provides information about how it uses data when
          advertising on partner websites. You can learn more through{' '}
          <a
            href="https://policies.google.com/technologies/partner-sites"
            target="_blank"
            rel="noreferrer"
            className="text-bone underline decoration-line underline-offset-4"
          >
            Google's partner-site data policy
          </a>
          .
        </p>
      </div>

      <div>
        <h2>How We Use Information</h2>

        <p>
          Information collected through the website may be used to:
        </p>

        <ul>
          <li>Operate and maintain the website.</li>
          <li>Respond to messages and requests.</li>
          <li>Understand how visitors use the website.</li>
          <li>Improve website content, performance, and user experience.</li>
          <li>Measure website traffic and engagement.</li>
          <li>Display advertising where applicable.</li>
          <li>Detect, prevent, and address technical or security issues.</li>
          <li>Comply with applicable legal obligations.</li>
        </ul>

        <p>
          We do not sell personal information to third parties.
        </p>
      </div>

      <div>
        <h2>Third-Party Services</h2>

        <p>
          We may use third-party services to operate, analyze, secure,
          advertise on, or provide functionality for the website.
        </p>

        <p>
          Depending on the services currently enabled on the website, these
          may include:
        </p>

        <ul>
          <li>
            <strong>Google Analytics</strong> — website analytics and
            measurement.
          </li>

          <li>
            <strong>Google AdSense</strong> — advertising and advertising
            measurement, where enabled.
          </li>

          <li>
            <strong>Netlify</strong> — website hosting and delivery of
            website content.
          </li>

          <li>
            <strong>SuperProfile</strong> — payment processing and digital
            product delivery, where applicable.
          </li>
        </ul>

        <p>
          These services may process information according to their own
          privacy policies and terms.
        </p>
      </div>

      <div>
        <h2>Data Retention</h2>

        <p>
          We retain information only for as long as reasonably necessary for
          the purposes described in this Privacy Policy, including responding
          to requests, maintaining business and security records, complying
          with legal obligations, and resolving disputes.
        </p>

        <p>
          The retention periods of information processed by third-party
          services such as Google Analytics, Google AdSense, Netlify, or
          SuperProfile are governed by those services' respective policies
          and settings.
        </p>
      </div>

      <div>
        <h2>Your Choices and Rights</h2>

        <p>
          Depending on where you live, you may have rights regarding your
          personal information, including rights to request access,
          correction, deletion, restriction, or other forms of control over
          your information.
        </p>

        <p>
          You may also control certain cookies through your browser settings
          and manage Google advertising personalization through{' '}
          <a
            href="https://adssettings.google.com/"
            target="_blank"
            rel="noreferrer"
            className="text-bone underline decoration-line underline-offset-4"
          >
            Google Ads Settings
          </a>
          .
        </p>

        <p>
          To make a privacy-related request, contact us at{' '}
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
        <h2>Children's Privacy</h2>

        <p>
          HEIGHT MAX is intended for teenagers and adults interested in
          physical development, fitness, movement, posture, and related
          topics. The website is not directed toward children under 13, and
          we do not knowingly collect personal information from children
          under 13.
        </p>

        <p>
          If you believe that a child has provided personal information to
          us, please contact us so that we can review and delete the
          information where appropriate.
        </p>
      </div>

      <div>
        <h2>Data Security</h2>

        <p>
          We take reasonable measures to protect information handled through
          the website. However, no method of transmission or storage over the
          internet can be guaranteed to be completely secure.
        </p>
      </div>

      <div>
        <h2>Changes to This Privacy Policy</h2>

        <p>
          We may update this Privacy Policy from time to time to reflect
          changes to our website, services, technology, or legal
          requirements.
        </p>

        <p>
          When we make changes, we will update the date shown at the top of
          this page. We encourage visitors to review this page periodically.
        </p>
      </div>

      <div>
        <h2>Contact</h2>

        <p>
          If you have questions about this Privacy Policy, you can contact
          us through our{' '}
          <a
            href="/contact"
            className="text-bone underline decoration-line underline-offset-4"
          >
            Contact page
          </a>{' '}
          or by email at{' '}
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