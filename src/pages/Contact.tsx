import { useState } from 'react'
import type { FormEvent } from 'react'
import { useDocumentHead } from '../hooks/useDocumentHead'

type Status = 'idle' | 'no-backend'

export default function Contact() {
  useDocumentHead({
    title: 'Contact — HEIGHT MAX',
    description: 'Questions about the guide, the site, or the content on HEIGHT MAX? Get in touch.',
    canonicalPath: '/contact',
  })

  const [status, setStatus] = useState<Status>('idle')

  // No email backend is connected yet. This intentionally does not pretend to
  // send anything — wire this up to a real form service (e.g. Formspree,
  // Resend, or a serverless function) before launch, then replace this handler.
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('no-backend')
  }

  return (
    <section className="border-b border-line">
      <div className="container-content grid gap-16 py-20 md:grid-cols-2 md:py-28">
        <div>
          <p className="eyebrow mb-6">Contact</p>
          <h1 className="font-display text-5xl leading-[1.05] text-bone md:text-6xl">Let's talk.</h1>
          <p className="mt-7 max-w-sm text-[15px] leading-relaxed text-muted">
            Questions about the guide, something on the site that needs a closer look, or a correction to
            flag — all of it is welcome.
          </p>

          <div className="mt-12 border-t border-line pt-8">
            <p className="eyebrow mb-3">Email</p>
            {/* Placeholder — replace with a real, monitored inbox before launch. */}
            <a href="mailto:hello@heightmax.example" className="text-sm text-bone underline decoration-line underline-offset-4 hover:decoration-bone">
              heightmax265@gmail.com
            </a>
          </div>
        </div>

        <div>
          {status === 'no-backend' && (
            <div className="mb-8 border border-line bg-panel p-6 text-sm leading-relaxed text-muted">
              This form isn't connected to a mailbox yet. In the meantime, reach out directly at{' '}
              <a href="mailto:hello@heightmax.example" className="text-bone underline decoration-line underline-offset-4">
                hello@heightmax.example
              </a>
              .
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            <Field label="Name" name="name" type="text" autoComplete="name" required />
            <Field label="Email" name="email" type="email" autoComplete="email" required />
            <Field label="Subject" name="subject" type="text" />

            <div>
              <label htmlFor="message" className="eyebrow mb-3 block">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={6}
                className="w-full border border-line bg-transparent px-4 py-3 text-[15px] text-bone placeholder:text-muted/60 focus-visible:border-bone"
                placeholder="What's on your mind?"
              />
            </div>

            <button type="submit" className="btn-primary">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

function Field({
  label,
  name,
  type,
  autoComplete,
  required,
}: {
  label: string
  name: string
  type: string
  autoComplete?: string
  required?: boolean
}) {
  return (
    <div>
      <label htmlFor={name} className="eyebrow mb-3 block">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        required={required}
        className="w-full border border-line bg-transparent px-4 py-3 text-[15px] text-bone placeholder:text-muted/60 focus-visible:border-bone"
      />
    </div>
  )
}
