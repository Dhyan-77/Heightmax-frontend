import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { mainNav } from '../data/nav'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/90 backdrop-blur">
      <div className="container-content flex h-[76px] items-center justify-between">
        <Link to="/" className="font-display text-[20px] font-semibold tracking-[0.04em] text-bone" onClick={() => setOpen(false)}>
          HEIGHT MAX
        </Link>

        <nav className="hidden items-center gap-10 md:flex" aria-label="Primary">
          {mainNav.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `text-[13px] font-body uppercase tracking-[0.16em] transition-colors duration-300 ${
                  isActive ? 'text-bone' : 'text-muted hover:text-bone'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <button
          className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`h-px w-6 bg-bone transition-transform duration-300 ${open ? 'translate-y-[6.5px] rotate-45' : ''}`} />
          <span className={`h-px w-6 bg-bone transition-opacity duration-300 ${open ? 'opacity-0' : 'opacity-100'}`} />
          <span className={`h-px w-6 bg-bone transition-transform duration-300 ${open ? '-translate-y-[6.5px] -rotate-45' : ''}`} />
        </button>
      </div>

      {open && (
        <nav className="border-t border-line px-6 py-8 md:hidden" aria-label="Mobile">
          <ul className="flex flex-col gap-6">
            {mainNav.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `font-display text-3xl ${isActive ? 'text-bone' : 'text-muted'}`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
