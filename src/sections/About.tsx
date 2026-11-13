import { MapPin, Coffee, Server, Layers, Zap, Database } from 'lucide-react'

const INTERESTS = [
  { icon: Server,   label: 'Backend Architecture',  desc: 'High-throughput APIs and service layers'       },
  { icon: Layers,   label: 'Distributed Systems',   desc: 'Fault-tolerant, scalable infrastructure'       },
  { icon: Zap,      label: 'Real-Time Systems',     desc: 'WebSockets, event streaming, low latency'      },
  { icon: Database, label: 'Database Engineering',  desc: 'Query optimization, data modeling'             },
]

const STATS = [
  { value: '4+',   label: 'Years Coding'     },
  { value: '10+',  label: 'Projects Built'   },
  { value: '40%',  label: 'Query Speedup'    },
  { value: '50K+', label: 'Daily API Req.'   },
]

export default function About() {
  return (
    <section
      id="about"
      className="py-24 border-t border-zinc-200/80 dark:border-zinc-800/60"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-10">

        {/* ── Section label ── */}
        <div className="animate-on-scroll flex items-center gap-3 mb-12">
          <span className="font-mono text-xs text-zinc-400 dark:text-zinc-600 tracking-widest uppercase">01 /</span>
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">About</h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* ── Left: text ── */}
          <div className="space-y-5 animate-on-scroll">
            <div className="inline-flex items-center gap-1.5">
              <MapPin size={12} className="text-zinc-400 dark:text-zinc-500" />
              <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400 tracking-wider">
                Kigali, Rwanda
              </span>
            </div>

            <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              Computer &amp; Software Engineering graduate focused on systems that perform reliably at scale.
              I work at the intersection of throughput and correctness — building backends that handle concurrency,
              distributed state, and high request volumes without compromising consistency.
            </p>

            <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              My interest started with understanding the internet at the protocol level —
              message queues, consensus algorithms, I/O models. That turned into a practice of designing
              distributed systems, real-time event pipelines, and API architectures that hold up under load.
            </p>

            <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              Currently open to remote roles globally.
              Outside engineering: systems design reading, open-source contributions, database internals.
            </p>

            {/* Debug log */}
            <div className="flex items-start gap-3 p-4 rounded-lg
                            border border-zinc-200/80 dark:border-zinc-800/60
                            bg-zinc-50 dark:bg-white/[0.02] mt-2">
              <Coffee size={14} className="text-zinc-400 dark:text-zinc-500 mt-0.5 shrink-0" />
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                <span className="font-medium text-zinc-800 dark:text-zinc-300">Debug log: </span>
                Traced a production incident to an N+1 query generating 2,000 DB calls per request.
                One index and a query rewrite cut it to 3.
              </p>
            </div>
          </div>

          {/* ── Right: stats + interests ── */}
          <div className="space-y-8">

            {/* Stats */}
            <div
              className="grid grid-cols-2 gap-3 animate-on-scroll"
              style={{ transitionDelay: '80ms' }}
            >
              {STATS.map(({ value, label }) => (
                <div
                  key={label}
                  className="card p-4 group hover:-translate-y-0.5"
                >
                  <div className="font-sans text-2xl font-bold tracking-tight
                                  text-zinc-900 dark:text-zinc-100 mb-1">
                    {value}
                  </div>
                  <div className="font-mono text-xs text-zinc-500 dark:text-zinc-500 tracking-wide">
                    {label}
                  </div>
                </div>
              ))}
            </div>

            {/* Focus areas */}
            <div
              className="space-y-2 animate-on-scroll"
              style={{ transitionDelay: '160ms' }}
            >
              <h3 className="font-mono text-xs text-zinc-400 dark:text-zinc-600
                             tracking-widest uppercase mb-3">
                Focus Areas
              </h3>
              {INTERESTS.map(({ icon: Icon, label, desc }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 p-3 rounded-lg
                             border border-zinc-200/80 dark:border-zinc-800/60
                             hover:border-zinc-300 dark:hover:border-zinc-700
                             hover:bg-zinc-50 dark:hover:bg-white/[0.03]
                             transition-all duration-200 cursor-default"
                >
                  <Icon size={15} className="text-zinc-400 dark:text-zinc-500 shrink-0" />
                  <div>
                    <div className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
                      {label}
                    </div>
                    <div className="text-xs text-zinc-500 dark:text-zinc-500">{desc}</div>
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
