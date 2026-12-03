# HEIGHT MAX

A premium, museum-editorial website for the HEIGHT MAX physical-development guide, built with React, TypeScript, Vite, Tailwind CSS, and React Router.

## Getting started

This project was built in a sandbox with no network access, so dependencies are **not** installed yet. On your own machine, with internet access:

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (typically `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## What's here

```
src/
  components/   Reusable UI: Navbar, Footer, Button, SectionHeading, StatueSection,
                EditorialSection, ProductPreview, CTASection, AdPlaceholder
  layouts/      MainLayout (header/footer shell), LegalPageLayout (legal page shell)
  pages/        Home, Detail, Product, Contact, About, and all legal pages, plus NotFound
  data/         nav.ts (navigation links), content.ts (chapter/content data — sourced
                directly from the ebook, nothing invented)
  hooks/        useDocumentHead — sets per-page <title>, meta description, canonical
                URL and Open Graph/Twitter tags without a routing-aware Helmet library
public/
  statue-placeholder.svg   Abstract stand-in for the hero statue photograph
  favicon.svg, robots.txt, sitemap.xml
```

## Before you launch

A few things are intentionally left as placeholders rather than invented — replace these before going live:

- **Statue photograph** — swap `/public/statue-placeholder.svg` for a real photograph per the brand's image direction (dark classical statue, dramatic side lighting, circular ring light, black background). Update the `<img src>` in `src/components/StatueSection.tsx`.
- **Ebook cover** — replace the placeholder boxes in `src/components/ProductPreview.tsx` and `src/pages/Product.tsx` with the real cover image.
- **Checkout** — the `Get The Guide` button on the Product page links to `#checkout`. Point it at your real payment provider (Gumroad, Stripe Checkout, etc.) once one is chosen.
- **Contact form** — `src/pages/Contact.tsx` has a complete, styled form that intentionally does not pretend to send email yet, since no backend is connected. Wire it to a form service (Formspree, Resend, a serverless function) or your own backend, then remove the "not connected" notice.
- **Contact email** — replace `hello@heightmax.example` in `src/pages/Contact.tsx`.
- **Social preview image** — `index.html` references `/og-image.jpg` for link previews (Open Graph/Twitter). Add a real 1200×630 image at `public/og-image.jpg`.
- **Domain** — replace `https://www.heightmax.example` in `index.html`, `src/hooks/useDocumentHead.ts`, `public/robots.txt`, and `public/sitemap.xml` with your real domain.
- **Legal pages** — every page under `/privacy`, `/terms`, `/disclaimer`, `/cookies`, `/affiliate-disclosure` has `[Placeholder — ...]` tags marking business-specific details (legal entity name, refund policy, jurisdiction, dates) that were deliberately left blank rather than invented. Have these reviewed by a qualified legal professional before publishing.
- **About page** — `src/pages/About.tsx` has a placeholder for author/team background. Do not state credentials that can't be verified.
- **AdSense** — `src/components/AdPlaceholder.tsx` is a clearly labeled reserved slot. When you're approved, replace its contents with the real `<ins>` unit — do not add ad code anywhere else. Add the AdSense verification `<meta>` tag to `index.html` where noted in a comment.
- **Analytics/consent** — no analytics or cookie-consent tooling is wired in yet. If you add Google Analytics, AdSense, or any tracking, add a real consent banner for regions that require it (see the placeholder note in the Cookie Policy page).

## Design system

- **Colors** — near-black background (`ink` #0A0A0A), slightly-elevated panel (`panel` #141414), warm off-white text (`bone` #F5F3EF), muted warm-gray secondary text (`muted` #8A8A85), hairline borders at low opacity (`line`, `lineStrong`).
- **Type** — Cormorant Garamond (serif display, editorial/museum feel) for headlines, Inter for body and UI text, JetBrains Mono for small-caps "eyebrow" labels and numbered index markers.
- **Signature motif** — the circular ring-light behind the statue is echoed elsewhere as a quiet structural idea (thin hairline rules, numbered editorial lists) rather than repeating the statue image itself.
- **Motion** — a single fade-up reveal on load and a slow ring-pulse on the hero image; everything else is static. `prefers-reduced-motion` is respected globally.

## Content integrity

All educational content (Detail and Product pages) is written directly from the ebook's actual chapters and guardrails: genetics sets the height ceiling, environment determines how close someone gets to it, and no food/exercise/stretch/supplement is ever described as increasing adult height. No fake testimonials, reviews, or statistics are used anywhere on the site.
