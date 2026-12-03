import type { ReactNode } from 'react'

interface LegalPageLayoutProps {
  title: string
  updated?: string
  children: ReactNode
}

export default function LegalPageLayout({ title, updated, children }: LegalPageLayoutProps) {
  return (
    <article className="container-content max-w-[760px] py-20 md:py-28">
      <p className="eyebrow mb-5">Legal</p>
      <h1 className="font-display text-4xl leading-tight text-bone md:text-5xl">{title}</h1>
      {updated && <p className="mt-4 text-xs text-muted">Last updated: {updated}</p>}
      <div className="legal-prose mt-12 space-y-8">{children}</div>
    </article>
  )
}
