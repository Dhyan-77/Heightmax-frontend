import LegalPageLayout from '../layouts/LegalPageLayout'
import { useDocumentHead } from '../hooks/useDocumentHead'

export default function Cookies() {
  useDocumentHead({
    title: 'Cookie Policy — HEIGHT MAX',
    description: 'How HEIGHT MAX uses cookies and similar technologies.',
    canonicalPath: '/cookies',
  })

  return (
    <LegalPageLayout title="Cookie Policy" updated="August 26, 2026">
      <div>
        <h2>What Cookies Are</h2>
        <p>
          Cookies are small text files stored on your device when you visit a website. They're used to make
          websites function properly, remember preferences, understand how visitors use the site, and, where
          applicable, support advertising.
        </p>
      </div>

      <div>
        <h2>Cookies We Use</h2>
        <ul>
          <li>
            <strong>Essential cookies</strong> — may be used when necessary for basic website functionality,
            security, navigation, or other essential features.
          </li>

          <li>
            <strong>Analytics cookies</strong> — HEIGHT MAX uses Google Analytics to understand how visitors
            interact with the Site. This may include information such as pages viewed, interactions,
            approximate geographic information, device and browser information, and other usage data.
          </li>

          <li>
            <strong>Advertising cookies</strong> — if Google AdSense is active on the Site, Google and its
            advertising partners may use cookies and similar technologies to display, measure, and
            personalize advertising. The use of these technologies may depend on your location and your
            privacy choices.
          </li>
        </ul>

        <p>
          Where applicable law requires consent before analytics or advertising cookies are used, HEIGHT MAX
          will use an appropriate consent mechanism to obtain and manage that consent.
        </p>
      </div>

      <div>
        <h2>Google Analytics</h2>
        <p>
          We use Google Analytics to understand how visitors use the Site and to improve its content,
          functionality, and overall experience. Google Analytics may collect information about your
          interactions with the Site through cookies and similar technologies.
        </p>

        <p>
          You can learn more about how Google uses information from sites and apps by visiting{' '}
          <a
            href="https://policies.google.com/technologies/partner-sites"
            target="_blank"
            rel="noreferrer"
            className="text-bone underline decoration-line underline-offset-4"
          >
            Google's privacy information
          </a>
          .
        </p>
      </div>

      <div>
        <h2>Google AdSense</h2>
        <p>
          If Google AdSense is enabled on the Site, Google and its advertising partners may use cookies and
          similar technologies to deliver and measure advertisements.
        </p>

        <p>
          Advertising may be personalized based on information such as your previous interactions with
          websites and advertising services. Depending on your location and applicable privacy laws, you may
          be presented with choices regarding personalized advertising and the use of cookies.
        </p>

        <p>
          You can manage certain advertising preferences through{' '}
          <a
            href="https://adssettings.google.com"
            target="_blank"
            rel="noreferrer"
            className="text-bone underline decoration-line underline-offset-4"
          >
            Google Ads Settings
          </a>
          .
        </p>
      </div>

      <div>
        <h2>Managing Cookies</h2>
        <p>
          Most web browsers allow you to block, delete, or manage cookies through their settings. You can
          choose to disable cookies, although doing so may affect the functionality of some websites.
        </p>

        <p>
          Where a cookie-consent mechanism is available on the Site, you can also use it to manage your
          applicable cookie and advertising preferences.
        </p>
      </div>

      <div>
        <h2>Third-Party Services</h2>
        <p>
          Some services used on the Site may place or access cookies or similar technologies on your device.
          These services may include Google Analytics and Google AdSense when those services are enabled.
        </p>

        <p>
          Third-party services operate according to their own privacy policies and terms. We recommend
          reviewing the applicable policies of these providers for more information about how they process
          information.
        </p>
      </div>

      <div>
        <h2>Changes to This Policy</h2>
        <p>
          We may update this Cookie Policy from time to time to reflect changes to the technologies and
          services used on the Site or changes to applicable legal requirements. Any updates will be posted
          on this page with a revised date.
        </p>
      </div>

      <div>
        <h2>Contact</h2>
       <p>
  Questions about this policy can be sent via the{' '}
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