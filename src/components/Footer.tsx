import { Github, Linkedin, Mail, Terminal, Heart } from 'lucide-react'

interface FooterProps {
  darkMode: boolean
}

export default function Footer({ darkMode }: FooterProps) {
  return (
    <footer className={`relative border-t ${darkMode ? 'border-white/[0.05]' : 'border-slate-200'} py-12 px-6`}>
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-[#00f5ff]/10 border border-[#00f5ff]/20 flex items-center justify-center">
              <Terminal size={13} className="text-[#00f5ff]" />
            </div>
            <span className={`font-mono text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              wilson<span className="text-[#00f5ff]">.</span>dev
            </span>
          </div>

          {/* Center text */}
          <p className={`font-mono text-xs flex items-center gap-1.5 ${darkMode ? 'text-slate-600' : 'text-slate-400'}`}>
            built with <Heart size={10} className="text-[#00f5ff]" fill="currentColor" /> by Wilson Nshimiyimana
            <span className="mx-1 opacity-40">·</span>
            © {new Date().getFullYear()}
          </p>

          {/* Social links */}
          <div className="flex items-center gap-3">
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
                className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 ${
                  darkMode
                    ? 'bg-slate-800/40 hover:bg-[#00f5ff]/10 text-slate-500 hover:text-[#00f5ff] hover:border-[#00f5ff]/30'
                    : 'bg-slate-100 hover:bg-cyan-50 text-slate-400 hover:text-cyan-500'
                } border ${darkMode ? 'border-white/[0.05]' : 'border-slate-200'}`}
              >
                <Icon size={13} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
