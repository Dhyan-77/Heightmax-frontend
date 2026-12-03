import LegalPageLayout from '../layouts/LegalPageLayout'
import { useDocumentHead } from '../hooks/useDocumentHead'

export default function AffiliateDisclosure() {
  useDocumentHead({
    title: 'Affiliate Disclosure — HEIGHT MAX',
    description: 'Disclosure of any affiliate or commission-based relationships referenced on HEIGHT MAX.',
    canonicalPath: '/affiliate-disclosure',
  })

  return (
    <LegalPageLayout title="Affiliate Disclosure" updated="[Placeholder — insert date of publication]">
      <div>
        <h2>Current Status</h2>
        <p>
          HEIGHT MAX does not currently participate in any affiliate programs. This page exists for
          transparency and will be updated if that changes.
        </p>
      </div>

      <div>
        <h2>If Affiliate Links Are Added</h2>
        <p>
          Should this Site link to third-party products or services through affiliate links in the future,
          we will disclose that clearly at the point the link appears, and this page will be updated to
          reflect which relationships are active.
        </p>
        <p>An affiliate link means we may earn a commission if you make a purchase through it, at no extra cost to you. This never affects the honesty of the information provided on this Site — the guardrails on this Site (no unsupported height claims, no fabricated results) apply regardless of any commercial relationship.</p>
      </div>

      <div>
        <h2>Contact</h2>
        <p>
          Questions about this disclosure can be sent via the{' '}
          <a href="/contact" className="text-bone underline decoration-line underline-offset-4">
            contact page
          </a>
          .
        </p>
      </div>
    </LegalPageLayout>
  )
}
