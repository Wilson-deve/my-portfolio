import { useState, useEffect, useRef } from 'react'
import { Github, Linkedin, Mail, ChevronRight, Cpu } from 'lucide-react'

interface HeroProps {
  darkMode: boolean
}

const TYPED_WORDS = [
  'backend systems.',
  'distributed systems.',
  'real-time infrastructure.',
  'scalable APIs.',
  'event-driven architecture.',
]

function useTypewriter(words: string[], speed: number = 80, pause: number = 2000): string {
  const [text, setText] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const current = words[wordIndex % words.length]
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          setText(current.slice(0, text.length + 1))
          if (text.length === current.length) {
            setTimeout(() => setIsDeleting(true), pause)
          }
        } else {
          setText(current.slice(0, text.length - 1))
          if (text.length === 0) {
            setIsDeleting(false)
            setWordIndex((i) => i + 1)
          }
        }
      },
      isDeleting ? speed / 2 : speed
    )
    return () => clearTimeout(timeout)
  }, [text, isDeleting, wordIndex, words, speed, pause])

  return text
}

export default function Hero({ darkMode }: HeroProps) {
  const typed = useTypewriter(TYPED_WORDS)
  const heroRef = useRef<HTMLElement>(null)

  const scrollToSection = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-16"
    >
      {/* ── Background layers ── */}
      {/* Grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-100"
        style={{
          backgroundImage: `linear-gradient(rgba(0,245,255,0.03) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(0,245,255,0.03) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Radial glow top */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 80% 50% at 50% -5%, rgba(0,245,255,0.09) 0%, transparent 60%),
                       radial-gradient(ellipse 50% 30% at 80% 60%, rgba(59,130,246,0.06) 0%, transparent 55%)`,
        }}
      />

      {/* Animated orbs */}
      <div
        className="absolute top-32 left-[10%] w-64 h-64 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(0,245,255,0.06) 0%, transparent 70%)',
          animation: 'float 8s ease-in-out infinite',
          filter: 'blur(20px)',
        }}
      />
      <div
        className="absolute bottom-40 right-[8%] w-80 h-80 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(59,130,246,0.07) 0%, transparent 70%)',
          animation: 'float 10s ease-in-out infinite reverse',
          filter: 'blur(30px)',
        }}
      />

      {/* ── Content ── */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border mb-8"
          style={{
            background: 'rgba(0,245,255,0.04)',
            borderColor: 'rgba(0,245,255,0.15)',
            animation: 'fadeUp 0.6s ease forwards',
          }}
        >
          <div className="w-1.5 h-1.5 rounded-full bg-[#00f5ff] animate-pulse" />
          <span className="font-mono text-xs text-[#00f5ff]/70 tracking-widest uppercase">
            Available for opportunities
          </span>
        </div>

        {/* Name */}
        <h1
          className={`font-display font-bold leading-[0.95] tracking-[-0.04em] mb-6 ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`}
          style={{
            fontSize: 'clamp(3rem, 10vw, 7rem)',
            animation: 'fadeUp 0.7s 0.1s ease both',
          }}
        >
          Wilson
          <br />
          <span className="gradient-text">Nshimiyimana</span>
        </h1>

        {/* Title row */}
        <div
          className="flex items-center justify-center gap-3 mb-6"
          style={{ animation: 'fadeUp 0.7s 0.2s ease both' }}
        >
          <div className="h-px w-8 bg-[#00f5ff]/30" />
          <div className="flex items-center gap-2">
            <Cpu size={14} className="text-[#00f5ff]/60" />
            <span className="font-mono text-sm tracking-[0.15em] uppercase text-slate-400">
              Software Engineer
            </span>
          </div>
          <div className="h-px w-8 bg-[#00f5ff]/30" />
        </div>

        {/* Typewriter tagline */}
        <p
          className={`text-xl md:text-2xl font-light mb-10 ${
            darkMode ? 'text-slate-400' : 'text-slate-600'
          }`}
          style={{ animation: 'fadeUp 0.7s 0.3s ease both' }}
        >
          I build{' '}
          <span className={`font-medium ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>
            {typed}
          </span>
          <span className="cursor" />
        </p>

        {/* CTA Buttons */}
        <div
          className="flex flex-wrap items-center justify-center gap-4 mb-14"
          style={{ animation: 'fadeUp 0.7s 0.4s ease both' }}
        >
          <button
            onClick={() => scrollToSection('#projects')}
            className="btn-primary px-7 py-3.5 rounded-xl flex items-center gap-2 group"
          >
            View Projects
            <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
          </button>
          <button
            onClick={() => scrollToSection('#contact')}
            className="btn-secondary px-7 py-3.5 rounded-xl"
          >
            Contact Me
          </button>
        </div>

        {/* Social links */}
        <div
          className="flex items-center justify-center gap-4"
          style={{ animation: 'fadeUp 0.7s 0.5s ease both' }}
        >
          {[
            { icon: Github, href: 'https://github.com/Wilson-deve', label: 'GitHub' },
            { icon: Linkedin, href: 'https://www.linkedin.com/in/wilsondev26/', label: 'LinkedIn' },
            { icon: Mail, href: 'mailto:nshimiyimanawilson91@gmail.com', label: 'Email' },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 border ${
                darkMode
                  ? 'bg-slate-800/40 border-white/[0.07] text-slate-500 hover:text-[#00f5ff] hover:border-[#00f5ff]/30 hover:bg-[#00f5ff]/05'
                  : 'bg-white border-slate-200 text-slate-400 hover:text-cyan-500 hover:border-cyan-200'
              }`}
            >
              <Icon size={16} />
            </a>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ animation: 'fadeIn 1s 1s ease both' }}
      >
        <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-slate-600">
          scroll
        </span>
        <div
          className="w-px h-10 bg-gradient-to-b from-[#00f5ff]/30 to-transparent"
          style={{ animation: 'float 2s ease-in-out infinite' }}
        />
      </div>

      {/* Corner decorations */}
      {/* <div className="absolute top-24 left-6 font-mono text-[10px] text-slate-700 hidden lg:block select-none">
        <div>{'// rwandan engineer'}</div>
        <div>{'// kigali → world'}</div>
      </div>
      <div className="absolute top-24 right-6 font-mono text-[10px] text-slate-700 text-right hidden lg:block select-none">
        <div>v1.0.0</div>
        <div>{new Date().getFullYear()}</div>
      </div> */}
    </section>
  )
}
