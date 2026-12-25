import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { PROFILE } from '../data/profile'

const NAV_ITEMS = [
  { label: 'Projects', targetId: 'section-projects' },
  { label: 'Publications', targetId: 'section-publications' },
  { label: 'More Projects', targetId: 'section-more-projects' },
  { label: 'About', targetId: 'section-about' },
]

export function Navbar() {
  const location = useLocation()
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleSectionClick = (targetId: string) => {
    setMobileOpen(false)
    const scrollToTarget = () => {
      const el = document.getElementById(targetId)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }

    if (location.pathname !== '/') {
      navigate('/')
      window.setTimeout(scrollToTarget, 80)
    } else {
      scrollToTarget()
    }
  }

  const handleBrandClick = () => {
    setMobileOpen(false)
    if (location.pathname !== '/') {
      navigate('/')
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0B0F17]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <button
          type="button"
          onClick={handleBrandClick}
          className="text-left text-[15px] font-semibold tracking-tight text-white transition-opacity duration-150 hover:opacity-80"
        >
          Aloysius Paul Widjaja
        </button>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.targetId}
              type="button"
              onClick={() => handleSectionClick(item.targetId)}
              className="text-sm font-medium text-slate-300 transition-colors duration-150 hover:text-white"
            >
              {item.label}
            </button>
          ))}
          <a
            href={PROFILE.cvPath}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-teal-400 transition-colors duration-150 hover:text-teal-300"
          >
            CV
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((o) => !o)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white md:hidden"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <nav
          className="border-t border-white/10 bg-[#0B0F17] px-5 py-3 md:hidden"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.targetId}
                type="button"
                onClick={() => handleSectionClick(item.targetId)}
                className="rounded-lg px-2 py-2.5 text-left text-sm font-medium text-slate-300 transition-colors duration-150 hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </button>
            ))}
            <a
              href={PROFILE.cvPath}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-2 py-2.5 text-sm font-medium text-teal-400 transition-colors duration-150 hover:bg-white/10 hover:text-teal-300"
            >
              CV
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
