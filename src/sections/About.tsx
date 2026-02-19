import { MapPin, Coffee, Layers, Zap, Server, Database } from 'lucide-react'

interface AboutProps {
  darkMode: boolean
}

const INTERESTS = [
  { icon: Server, label: 'Backend Architecture', desc: 'High-throughput APIs and service layers' },
  { icon: Layers, label: 'Distributed Systems', desc: 'Fault-tolerant, scalable infrastructure' },
  { icon: Zap, label: 'Real-Time Systems', desc: 'WebSockets, event streaming, low latency' },
  { icon: Database, label: 'Database Engineering', desc: 'Query optimization, data modeling' },
]

const STATS = [
  { value: '4+', label: 'Years Coding' },
  { value: '10+', label: 'Projects Built' },
  { value: '40%', label: 'Faster Queries' },
  { value: '50K+', label: 'Daily API Req.' },
]

export default function About({ darkMode }: AboutProps) {
  return (
    <section id="about" className="relative py-28 px-6 overflow-hidden">
      {/* Section border top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00f5ff]/20 to-transparent" />

      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <div className="animate-on-scroll flex items-center gap-3 mb-16">
          <span className="font-mono text-xs text-[#00f5ff]/60 tracking-widest uppercase">01 /</span>
          <h2 className={`section-heading text-4xl md:text-5xl ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            About Me
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-[#00f5ff]/20 to-transparent ml-4 hidden sm:block" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left — text */}
          <div className="space-y-6 animate-on-scroll">
            {/* Location badge */}
            <div className="inline-flex items-center gap-1.5">
              <MapPin size={12} className="text-[#00f5ff]/60" />
              <span className="font-mono text-xs text-slate-500 tracking-wider">Kigali, Rwanda</span>
            </div>

            <p className={`text-lg leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
              I'm a <span className={`font-semibold ${darkMode ? 'text-white' : 'text-slate-900'}`}>Computer & Software Engineering</span> graduate with a deep passion for building
              systems that work reliably at scale. I thrive at the intersection of performance
              and resilience — crafting backends that don't just handle load, they{' '}
              <span className="text-[#00f5ff] font-medium">embrace it</span>.
            </p>

            <p className={`text-base leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              My journey started with curiosity about how the internet actually works underneath —
              the message queues, the consensus algorithms, the I/O models. That curiosity turned
              into a craft. Today, I design and build distributed systems, real-time event pipelines,
              and scalable API architectures.
            </p>

            <p className={`text-base leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              When I'm not engineering software, I'm reading about systems design, contributing to
              open-source, or exploring new database internals. Currently based in Kigali and open
              to remote opportunities worldwide.
            </p>

            {/* Fun fact */}
            <div
              className={`flex items-start gap-3 p-4 rounded-xl border mt-2 ${
                darkMode
                  ? 'bg-[#00f5ff]/[0.03] border-[#00f5ff]/10'
                  : 'bg-cyan-50/50 border-cyan-100'
              }`}
            >
              <Coffee size={15} className="text-[#00f5ff]/60 mt-0.5 shrink-0" />
              <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                <span className={`font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>Fun fact:</span>{' '}
                I once traced a production bug to an N+1 query that was making 2,000 DB calls
                per request. Fixing it was oddly satisfying.
              </p>
            </div>
          </div>

          {/* Right — stats + interests */}
          <div className="space-y-8">
            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4 animate-on-scroll" style={{ transitionDelay: '100ms' }}>
              {STATS.map(({ value, label }) => (
                <div
                  key={label}
                  className={`p-5 rounded-2xl border project-card ${
                    darkMode ? '' : 'bg-white border-slate-200'
                  }`}
                >
                  <div className="gradient-text font-display text-3xl font-bold mb-1">{value}</div>
                  <div className={`font-mono text-xs tracking-wider ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                    {label}
                  </div>
                </div>
              ))}
            </div>

            {/* Interests */}
            <div className="space-y-3 animate-on-scroll" style={{ transitionDelay: '200ms' }}>
              <h3 className={`font-mono text-xs tracking-widest uppercase mb-4 ${darkMode ? 'text-slate-600' : 'text-slate-400'}`}>
                Core Interests
              </h3>
              {INTERESTS.map(({ icon: Icon, label, desc }) => (
                <div
                  key={label}
                  className={`flex items-center gap-4 p-3.5 rounded-xl border transition-all duration-300 cursor-default group ${
                    darkMode
                      ? 'border-white/[0.05] hover:border-[#00f5ff]/20 hover:bg-[#00f5ff]/[0.03]'
                      : 'border-slate-100 hover:border-cyan-200 hover:bg-cyan-50/40 bg-white'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                    darkMode ? 'bg-[#00f5ff]/10' : 'bg-cyan-100'
                  }`}>
                    <Icon size={14} className="text-[#00f5ff]" />
                  </div>
                  <div>
                    <div className={`text-sm font-medium ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>{label}</div>
                    <div className={`text-xs ${darkMode ? 'text-slate-600' : 'text-slate-400'}`}>{desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
