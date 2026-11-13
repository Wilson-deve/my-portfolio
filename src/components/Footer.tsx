import { Github, Linkedin, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200/80 dark:border-zinc-800/60 py-10">
      <div className="max-w-6xl mx-auto px-6 sm:px-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-5">
          {/* Logo */}
          <span className="font-mono text-sm text-zinc-600 dark:text-zinc-400">
            wilson<span className="text-emerald-600 dark:text-emerald-500">.</span>dev
          </span>

          {/* Center text */}
          <p className="font-mono text-xs text-zinc-400 dark:text-zinc-600">
            © {new Date().getFullYear()} Wilson Nshimiyimana
          </p>

          {/* Social links */}
          <div className="flex items-center gap-2">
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
                className="w-8 h-8 rounded-md border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors duration-150"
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
