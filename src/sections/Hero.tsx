import { useState, useEffect } from 'react'
import {
  Github,
  Linkedin,
  Mail,
  ChevronRight,
  ArrowUpRight,
  FileCode,
  Layers,
  Terminal,
} from 'lucide-react'

type TabKey = 'overview' | 'stack' | 'architecture'

const SOCIAL_LINKS = [
  { icon: Github,   href: 'https://github.com/Wilson-deve',              label: 'GitHub'   },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/wilsondev26/',    label: 'LinkedIn' },
  { icon: Mail,     href: 'mailto:nshimiyimanawilson91@gmail.com',       label: 'Email'    },
]

export default function Hero() {
  const [activeTab, setActiveTab] = useState<TabKey>('overview')
  const [kigaliTime, setKigaliTime] = useState<string>('')

  useEffect(() => {
    const updateTime = () => {
      try {
        const now = new Date()
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Africa/Kigali',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(now)
        setKigaliTime(`${formatted} CAT · UTC+2`)
      } catch {
        setKigaliTime('Kigali · UTC+2')
      }
    }

    updateTime()
    const timer = setInterval(updateTime, 1000)
    return () => clearInterval(timer)
  }, [])

  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="hero"
      className="min-h-[calc(100vh-3.5rem)] flex items-center pt-16 pb-20 lg:py-28"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* ── Left Column (lg:col-span-7) ── */}
          <div className="lg:col-span-7 flex flex-col justify-center">

            {/* Availability badge */}
            <div
              className="inline-flex items-center gap-2 mb-8 px-3 py-1 rounded-full w-fit
                         border border-emerald-500/20 bg-emerald-500/10"
              style={{ animation: 'fadeUp 0.5s ease-out forwards' }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400" />
              <span className="font-mono text-xs text-emerald-700 dark:text-emerald-400 tracking-wide">
                Open to opportunities
              </span>
            </div>

            {/* Name */}
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight
                         text-zinc-900 dark:text-zinc-50 mb-5 leading-[1.05]"
              style={{ animation: 'fadeUp 0.5s 0.07s ease-out both' }}
            >
              Wilson Nshimiyimana
            </h1>

            {/* Role subtitle */}
            <p
              className="font-mono text-sm sm:text-base text-zinc-500 dark:text-zinc-400 mb-6 tracking-wide"
              style={{ animation: 'fadeUp 0.5s 0.14s ease-out both' }}
            >
              Software Engineer · Backend &amp; Distributed Systems · Kigali, Rwanda
            </p>

            {/* Static 2-sentence engineering bio */}
            <p
              className="text-base sm:text-lg leading-relaxed text-zinc-600 dark:text-zinc-400 mb-10 max-w-xl"
              style={{ animation: 'fadeUp 0.5s 0.21s ease-out both' }}
            >
              I design and build backend systems that hold up under load — distributed event pipelines,
              scalable API gateways, and real-time collaboration infrastructure.
              My work is focused on correctness under concurrency, operational predictability, and sustainable throughput at scale.
            </p>

            {/* CTA Buttons */}
            <div
              className="flex flex-wrap items-center gap-3 mb-12"
              style={{ animation: 'fadeUp 0.5s 0.28s ease-out both' }}
            >
              <button
                onClick={() => scrollTo('#projects')}
                className="btn-primary px-5 py-2.5 rounded-lg gap-1.5 group cursor-pointer"
              >
                View Projects
                <ChevronRight
                  size={15}
                  className="group-hover:translate-x-0.5 transition-transform duration-200"
                />
              </button>
              <button
                onClick={() => scrollTo('#contact')}
                className="btn-secondary px-5 py-2.5 rounded-lg gap-1.5 group cursor-pointer"
              >
                Get in Touch
                <ArrowUpRight
                  size={14}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"
                />
              </button>
            </div>

            {/* Social links */}
            <div
              className="flex items-center gap-2.5"
              style={{ animation: 'fadeUp 0.5s 0.35s ease-out both' }}
            >
              {SOCIAL_LINKS.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg border border-zinc-200 dark:border-zinc-800
                             flex items-center justify-center
                             text-zinc-500 dark:text-zinc-400
                             hover:text-zinc-900 dark:hover:text-zinc-100
                             hover:border-zinc-400 dark:hover:border-zinc-600
                             hover:bg-zinc-100 dark:hover:bg-white/[0.04]
                             transition-all duration-200"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>

          </div>

          {/* ── Right Column (lg:col-span-5): Interactive System Spec Card ── */}
          <div
            className="lg:col-span-5 w-full"
            style={{ animation: 'fadeUp 0.5s 0.2s ease-out both' }}
          >
            <div
              className="bg-[#14171D] border border-zinc-800/80 border-t-white/10
                         rounded-xl overflow-hidden shadow-2xl transition-all duration-200"
            >
              {/* Window Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-[#101217] border-b border-zinc-800/70">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-700/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-700/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-700/70" />
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[11px] text-zinc-400">
                  <Terminal size={12} className="text-zinc-500" />
                  <span>wilson@kigali:~/systems</span>
                </div>
              </div>

              {/* Tab Selector Bar */}
              <div className="flex items-center px-2 pt-2 bg-[#101217] border-b border-zinc-800/70 gap-1 overflow-x-auto scrollbar-none">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-t-md font-mono text-xs transition-colors duration-150 cursor-pointer ${
                    activeTab === 'overview'
                      ? 'bg-[#14171D] text-emerald-400 border-t border-x border-zinc-700/70'
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40'
                  }`}
                >
                  <FileCode size={12} className={activeTab === 'overview' ? 'text-emerald-400' : 'text-zinc-500'} />
                  overview.json
                </button>

                <button
                  onClick={() => setActiveTab('stack')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-t-md font-mono text-xs transition-colors duration-150 cursor-pointer ${
                    activeTab === 'stack'
                      ? 'bg-[#14171D] text-emerald-400 border-t border-x border-zinc-700/70'
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40'
                  }`}
                >
                  <FileCode size={12} className={activeTab === 'stack' ? 'text-emerald-400' : 'text-zinc-500'} />
                  stack.ts
                </button>

                <button
                  onClick={() => setActiveTab('architecture')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-t-md font-mono text-xs transition-colors duration-150 cursor-pointer ${
                    activeTab === 'architecture'
                      ? 'bg-[#14171D] text-emerald-400 border-t border-x border-zinc-700/70'
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40'
                  }`}
                >
                  <Layers size={12} className={activeTab === 'architecture' ? 'text-emerald-400' : 'text-zinc-500'} />
                  architecture
                </button>
              </div>

              {/* Tab Content Display */}
              <div className="p-4 sm:p-5 font-mono text-xs min-h-[300px] flex flex-col justify-between overflow-x-auto text-zinc-300">
                {activeTab === 'overview' && (
                  <div className="space-y-1 leading-relaxed">
                    <p className="text-zinc-500 select-none">{'// system spec & focus'}</p>
                    <p><span className="text-zinc-500">{'{'}</span></p>
                    <p className="pl-4">
                      <span className="text-zinc-400">"engineer"</span>: <span className="text-emerald-400">"Wilson Nshimiyimana"</span>,
                    </p>
                    <p className="pl-4">
                      <span className="text-zinc-400">"role"</span>: <span className="text-emerald-400">"Backend &amp; Distributed Systems"</span>,
                    </p>
                    <p className="pl-4">
                      <span className="text-zinc-400">"location"</span>: <span className="text-emerald-400">"Kigali, Rwanda (UTC+2)"</span>,
                    </p>
                    <p className="pl-4">
                      <span className="text-zinc-400">"status"</span>: <span className="text-emerald-400">"available_for_hire"</span>,
                    </p>
                    <p className="pl-4">
                      <span className="text-zinc-400">"focus_areas"</span>: <span className="text-zinc-500">[</span>
                    </p>
                    <p className="pl-8 text-zinc-300">
                      <span className="text-emerald-400">"High-throughput APIs"</span>,
                    </p>
                    <p className="pl-8 text-zinc-300">
                      <span className="text-emerald-400">"Distributed task queues"</span>,
                    </p>
                    <p className="pl-8 text-zinc-300">
                      <span className="text-emerald-400">"Real-time event pipelines"</span>
                    </p>
                    <p className="pl-4 text-zinc-500">{']'},</p>
                    <p className="pl-4">
                      <span className="text-zinc-400">"metrics"</span>: <span className="text-zinc-500">{'{'}</span>
                    </p>
                    <p className="pl-8">
                      <span className="text-zinc-400">"query_optimization"</span>: <span className="text-amber-400">"+40%"</span>,
                    </p>
                    <p className="pl-8">
                      <span className="text-zinc-400">"daily_throughput"</span>: <span className="text-amber-400">"50K+ req"</span>,
                    </p>
                    <p className="pl-8">
                      <span className="text-zinc-400">"target_p99"</span>: <span className="text-amber-400">"&lt; 50ms"</span>
                    </p>
                    <p className="pl-4 text-zinc-500">{'}'}</p>
                    <p className="text-zinc-500">{'}'}</p>
                  </div>
                )}

                {activeTab === 'stack' && (
                  <div className="space-y-3 leading-relaxed">
                    <p className="text-zinc-500 select-none">{'// core production stack'}</p>
                    <div className="space-y-2">
                      <div>
                        <span className="text-zinc-500">languages: </span>
                        <span className="text-emerald-400">TypeScript</span>,{' '}
                        <span className="text-emerald-400">Go</span>,{' '}
                        <span className="text-emerald-400">Python</span>,{' '}
                        <span className="text-emerald-400">SQL</span>
                      </div>
                      <div>
                        <span className="text-zinc-500">backends: </span>
                        <span className="text-zinc-200">Node.js</span>,{' '}
                        <span className="text-zinc-200">Express</span>,{' '}
                        <span className="text-zinc-200">FastAPI</span>,{' '}
                        <span className="text-zinc-200">Socket.io</span>
                      </div>
                      <div>
                        <span className="text-zinc-500">data_stores: </span>
                        <span className="text-amber-400">PostgreSQL</span>,{' '}
                        <span className="text-amber-400">Redis Pub/Sub</span>,{' '}
                        <span className="text-amber-400">Prisma ORM</span>
                      </div>
                      <div>
                        <span className="text-zinc-500">messaging: </span>
                        <span className="text-zinc-200">Apache Kafka</span>,{' '}
                        <span className="text-zinc-200">WebSockets</span>,{' '}
                        <span className="text-zinc-200">SSE</span>
                      </div>
                      <div>
                        <span className="text-zinc-500">infra_tools: </span>
                        <span className="text-zinc-200">Docker</span>,{' '}
                        <span className="text-zinc-200">Kubernetes</span>,{' '}
                        <span className="text-zinc-200">Linux</span>,{' '}
                        <span className="text-zinc-200">CI/CD</span>
                      </div>
                    </div>
                    <div className="pt-2 text-[11px] text-zinc-500 border-t border-zinc-800/60">
                      {'// strictly typed · containerized · horizontally scalable'}
                    </div>
                  </div>
                )}

                {activeTab === 'architecture' && (
                  <div className="space-y-3 text-xs leading-relaxed">
                    <p className="text-zinc-500 select-none">{'// system design principles'}</p>
                    <div className="space-y-2.5">
                      <div className="p-2 rounded bg-zinc-900/50 border border-zinc-800/60">
                        <div className="text-emerald-400 font-medium">01 / High Availability</div>
                        <div className="text-zinc-400 text-[11px]">
                          Zero-single-point-of-failure topologies with circuit breakers and automated health checks.
                        </div>
                      </div>
                      <div className="p-2 rounded bg-zinc-900/50 border border-zinc-800/60">
                        <div className="text-emerald-400 font-medium">02 / Concurrency &amp; State</div>
                        <div className="text-zinc-400 text-[11px]">
                          Conflict resolution via Operational Transformation &amp; distributed locking via Redis.
                        </div>
                      </div>
                      <div className="p-2 rounded bg-zinc-900/50 border border-zinc-800/60">
                        <div className="text-emerald-400 font-medium">03 / Low Latency Caching</div>
                        <div className="text-zinc-400 text-[11px]">
                          Cache-aside multi-layer caching ensuring sub-10ms reads on high-frequency queries.
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Status Bar Footer */}
              <div className="flex items-center justify-between px-4 py-2.5 bg-[#101217] border-t border-zinc-800/80 font-mono text-[11px]">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                  <span className="text-emerald-400">All systems operational</span>
                </div>
                <div className="text-zinc-500">
                  {kigaliTime || 'Kigali · UTC+2'}
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
