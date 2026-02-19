import { useState, useEffect } from 'react'
import { Moon, Sun, Menu, X, Terminal } from 'lucide-react'

interface NavbarProps {
  darkMode: boolean
  setDarkMode: (value: boolean) => void
  activeSection: string
}

const NAV_LINKS = [
  { label: 'about', href: '#about' },
  { label: 'skills', href: '#skills' },
  { label: 'projects', href: '#projects' },
  { label: 'experience', href: '#experience' },
  { label: 'contact', href: '#contact' },
]

export default function Navbar({ darkMode, setDarkMode, activeSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setMobileOpen(false)
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? darkMode
              ? 'bg-[#020817]/90 backdrop-blur-xl border-b border-white/[0.05]'
              : 'bg-white/90 backdrop-blur-xl border-b border-slate-200/80 shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e: React.MouseEvent<HTMLAnchorElement>) => handleNavClick(e, '#hero')}
            className="flex items-center gap-2 group"
          >
            <div className="w-7 h-7 rounded-md bg-[#00f5ff]/10 border border-[#00f5ff]/20 flex items-center justify-center group-hover:bg-[#00f5ff]/20 transition-all duration-300">
              <Terminal size={13} className="text-[#00f5ff]" />
            </div>
            <span
              className={`font-mono text-sm font-medium tracking-tight ${
                darkMode ? 'text-slate-300' : 'text-slate-700'
              }`}
            >
              wilson<span className="text-[#00f5ff]">.</span>dev
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                onClick={(e: React.MouseEvent<HTMLAnchorElement>) => handleNavClick(e, href)}
                className={`nav-link text-xs tracking-widest uppercase transition-colors duration-200 ${
                  activeSection === href.replace('#', '')
                    ? 'text-[#00f5ff]'
                    : darkMode
                    ? 'text-slate-500 hover:text-slate-200'
                    : 'text-slate-400 hover:text-slate-800'
                }`}
              >
                {activeSection === href.replace('#', '') && (
                  <span className="text-[#00f5ff] mr-1.5 text-[8px]">◆</span>
                )}
                {label}
              </a>
            ))}
          </nav>

          {/* Right controls */}
          <div className="flex items-center gap-3">
            {/* Dark mode toggle */}
            <button
              onClick={( ) => setDarkMode(!darkMode)}
              className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 ${
                darkMode
                  ? 'bg-slate-800/60 hover:bg-slate-700/60 text-slate-400 hover:text-amber-300'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-amber-500'
              }`}
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun size={14} /> : <Moon size={14} />}
            </button>

            {/* CTA */}
            <a
              href="#contact"
              onClick={(e: React.MouseEvent<HTMLAnchorElement>) => handleNavClick(e, '#contact')}
              className="hidden md:block btn-primary px-4 py-2 rounded-lg text-xs"
            >
              hire me
            </a>

            {/* Mobile burger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`md:hidden w-8 h-8 rounded-lg flex items-center justify-center ${
                darkMode ? 'bg-slate-800/60 text-slate-400' : 'bg-slate-100 text-slate-600'
              }`}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile nav overlay */}
      <div
        className={`md:hidden fixed inset-0 z-40 mobile-nav transition-all duration-400 flex flex-col ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Top spacer for header */}
        <div className="h-16" />
        <div className="flex-1 flex flex-col items-center justify-center gap-8 pb-16">
          {NAV_LINKS.map(({ label, href }, i) => (
            <a
              key={label}
              href={href}
              onClick={(e: React.MouseEvent<HTMLAnchorElement>) => handleNavClick(e, href)}
              className="font-display text-4xl font-bold text-slate-300 hover:text-[#00f5ff] transition-colors duration-200 tracking-tight"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              {label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e: React.MouseEvent<HTMLAnchorElement>) => handleNavClick(e, '#contact')}
            className="btn-primary px-8 py-3 rounded-xl text-sm mt-4"
          >
            hire me
          </a>
        </div>
      </div>
    </>
  )
}
