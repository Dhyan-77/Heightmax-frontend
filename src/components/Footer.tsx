import { Link } from 'react-router-dom'
import { footerNav, legalNav } from '../data/nav'

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-content grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr] md:py-20">
        <div>
          <p className="font-display text-2xl text-bone">HEIGHT MAX</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
            An honest, science-grounded resource on physical development, posture, movement and habits
            for the teenage and young-adult years — built on realistic expectations, not miracle claims.
          </p>
          <div className="mt-6 flex gap-5">
            <a href="#" className="text-xs uppercase tracking-widest2 text-muted hover:text-bone" aria-label="Instagram">Instagram</a>
            <a href="#" className="text-xs uppercase tracking-widest2 text-muted hover:text-bone" aria-label="YouTube">YouTube</a>
          </div>
        </div>

        <div>
          <p className="eyebrow mb-5">Navigate</p>
          <ul className="flex flex-col gap-3">
            {footerNav.map((item) => (
              <li key={item.path}>
                <Link to={item.path} className="text-sm text-muted transition-colors hover:text-bone">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-5">Legal</p>
          <ul className="flex flex-col gap-3">
            {legalNav.map((item) => (
              <li key={item.path}>
                <Link to={item.path} className="text-sm text-muted transition-colors hover:text-bone">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-line py-6">
        <p className="container-content text-xs text-muted">© 2026 HEIGHT MAX. All rights reserved.</p>
      </div>
    </footer>
  )
}
