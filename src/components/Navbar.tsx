import { useState, useEffect } from 'react'
import { Moon, Sun, Menu, X } from 'lucide-react'

interface NavbarProps {
  darkMode: boolean
  setDarkMode: (value: boolean) => void
  activeSection: string
}

const NAV_LINKS = [
  { label: 'about',    href: '#about'    },
  { label: 'skills',   href: '#skills'   },
  { label: 'projects', href: '#projects' },
  { label: 'contact',  href: '#contact'  },
]

export default function Navbar({ darkMode, setDarkMode, activeSection }: NavbarProps) {
  const [scrolled,    setScrolled]    = useState(false)
  const [mobileOpen,  setMobileOpen]  = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setMobileOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'navbar-scrolled' : 'bg-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 sm:px-10 h-14 flex items-center justify-between">

          {/* ── Logo ── */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            className="font-mono text-sm font-medium
                       text-zinc-800 dark:text-zinc-200
                       hover:text-zinc-600 dark:hover:text-zinc-400
                       transition-colors duration-200"
          >
            wilson<span className="text-emerald-600 dark:text-emerald-400">.</span>dev
          </a>

          {/* ── Desktop nav ── */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map(({ label, href }) => {
              const isActive = activeSection === href.replace('#', '')
              return (
                <a
                  key={label}
                  href={href}
                  onClick={(e) => handleNavClick(e, href)}
                  className={`relative font-mono text-xs px-3 py-1.5 rounded-md tracking-wide
                              transition-all duration-200 ${
                    isActive
                      ? 'text-zinc-900 dark:text-zinc-100 bg-zinc-100/80 dark:bg-white/[0.07]'
                      : 'text-zinc-500 dark:text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-300 hover:bg-zinc-100/60 dark:hover:bg-white/[0.04]'
                  }`}
                >
                  {isActive && (
                    <span className="absolute left-1.5 top-1/2 -translate-y-1/2
                                     w-1 h-1 rounded-full bg-emerald-500 dark:bg-emerald-400" />
                  )}
                  <span className={isActive ? 'ml-2' : ''}>{label}</span>
                </a>
              )
            })}
          </nav>

          {/* ── Right controls ── */}
          <div className="flex items-center gap-2">

            {/* Theme toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="w-8 h-8 rounded-md
                         border border-zinc-200 dark:border-zinc-800
                         flex items-center justify-center
                         text-zinc-500 dark:text-zinc-400
                         hover:text-zinc-900 dark:hover:text-zinc-100
                         hover:border-zinc-400 dark:hover:border-zinc-600
                         hover:bg-zinc-100 dark:hover:bg-white/[0.05]
                         transition-all duration-200"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun size={14} /> : <Moon size={14} />}
            </button>

            {/* Hire me CTA */}
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="hidden md:inline-flex btn-primary px-3.5 py-1.5 rounded-md text-xs"
            >
              Hire me
            </a>

            {/* Mobile burger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden w-8 h-8 rounded-md
                         border border-zinc-200 dark:border-zinc-800
                         flex items-center justify-center
                         text-zinc-500 dark:text-zinc-400
                         hover:border-zinc-400 dark:hover:border-zinc-600
                         transition-all duration-200"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>
      </header>

      {/* ── Mobile nav overlay ── */}
      <div
        className={`md:hidden fixed inset-0 z-40 mobile-nav flex flex-col
                    transition-opacity duration-200 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Header spacer */}
        <div className="h-14 border-b border-zinc-200/80 dark:border-zinc-800/60" />
        <div className="flex-1 flex flex-col items-start justify-center gap-4 px-8 pb-16">
          {NAV_LINKS.map(({ label, href }) => {
            const isActive = activeSection === href.replace('#', '')
            return (
              <a
                key={label}
                href={href}
                onClick={(e) => handleNavClick(e, href)}
                className={`font-sans text-3xl font-semibold tracking-tight
                            transition-colors duration-200 ${
                  isActive
                    ? 'text-zinc-900 dark:text-zinc-100'
                    : 'text-zinc-400 dark:text-zinc-600 hover:text-zinc-700 dark:hover:text-zinc-300'
                }`}
              >
                {label}
              </a>
            )
          })}
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="btn-primary mt-4 px-6 py-2.5 rounded-lg text-sm"
          >
            Hire me
          </a>
        </div>
      </div>
    </>
  )
}
