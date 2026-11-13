import { Github, ExternalLink, ArrowUpRight } from 'lucide-react'

interface Project {
  number: string
  title: string
  subtitle: string
  description: string
  tech: string[]
  github: string
  live: string | null
  featured: boolean
}

const PROJECTS: Project[] = [
  {
    number: '01',
    title: 'RealSync',
    subtitle: 'Real-Time Collaboration Engine',
    description:
      'Distributed platform for concurrent document editing with conflict resolution via Operational Transformation. Maintains consistency across nodes under simultaneous writes using Redis Pub/Sub for event fanout and PostgreSQL for durable state.',
    tech: ['Node.js', 'Socket.io', 'Redis Pub/Sub', 'PostgreSQL', 'Docker'],
    github: 'https://github.com/Wilson-deve',
    live: 'https://realsync.app',
    featured: true,
  },
  {
    number: '02',
    title: 'FlowQueue',
    subtitle: 'Distributed Task Queue System',
    description:
      'Fault-tolerant background job processor with retry logic, dead-letter queues, priority scheduling, and a real-time monitoring dashboard. Supports job fanout, concurrency control, and horizontal scaling via Redis-backed worker pools.',
    tech: ['TypeScript', 'Node.js', 'Redis', 'PostgreSQL', 'Docker', 'Prisma'],
    github: 'https://github.com/Wilson-deve',
    live: null,
    featured: true,
  },
  {
    number: '03',
    title: 'NexAPI',
    subtitle: 'API Gateway for Microservices',
    description:
      'High-performance gateway with JWT auth, rate limiting, circuit breaking, request proxying, and distributed structured logging. Per-route middleware composition enables independent policy enforcement across upstream services.',
    tech: ['Node.js', 'Express', 'Redis', 'PostgreSQL', 'JWT', 'Docker'],
    github: 'https://github.com/Wilson-deve',
    live: 'https://nexapi.dev',
    featured: false,
  },
  {
    number: '04',
    title: 'DataPulse',
    subtitle: 'Real-Time Analytics Dashboard',
    description:
      'Event-driven analytics platform streaming live metrics via WebSockets and SSE. Implements time-series aggregation, alerting rules with dynamic threshold management, and custom chart components backed by a Prisma/PostgreSQL pipeline.',
    tech: ['Next.js', 'React', 'TypeScript', 'WebSockets', 'Prisma', 'PostgreSQL'],
    github: 'https://github.com/Wilson-deve',
    live: 'https://datapulse.app',
    featured: false,
  },
]

function TechBadge({ label }: { label: string }) {
  return (
    <span
      className="inline-flex items-center font-mono text-[10px] px-2 py-0.5 rounded
                 border border-zinc-200/90 dark:border-zinc-800/70
                 text-zinc-500 dark:text-zinc-500
                 bg-zinc-50 dark:bg-white/[0.03]"
    >
      {label}
    </span>
  )
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <div
      className="animate-on-scroll card flex flex-col h-full group"
      style={{ transitionDelay: `${index * 60}ms` }}
    >
      <div className="p-6 flex flex-col flex-1">

        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center gap-2 mb-0.5">
              <h3 className="font-sans font-semibold text-base tracking-tight
                             text-zinc-900 dark:text-zinc-100">
                {project.title}
              </h3>
              {project.featured && (
                <span
                  className="font-mono text-[9px] px-1.5 py-0.5 rounded
                             border border-emerald-500/20 dark:border-emerald-500/20
                             bg-emerald-500/10 text-emerald-700 dark:text-emerald-400
                             tracking-widest uppercase"
                >
                  featured
                </span>
              )}
            </div>
            <p className="font-mono text-xs text-zinc-500 dark:text-zinc-500">
              {project.subtitle}
            </p>
          </div>
          <span className="font-mono text-xs text-zinc-300 dark:text-zinc-700 ml-3 shrink-0">
            {project.number}
          </span>
        </div>

        {/* Divider */}
        <div className="h-px bg-zinc-100 dark:bg-white/[0.05] mb-4" />

        {/* Description */}
        <p className="text-sm leading-relaxed flex-1 mb-5 text-zinc-600 dark:text-zinc-400">
          {project.description}
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tech.map((t) => (
            <TechBadge key={t} label={t} />
          ))}
        </div>

        {/* Links */}
        <div className="flex items-center gap-3 mt-auto pt-3
                        border-t border-zinc-100 dark:border-white/[0.05]">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-mono
                       text-zinc-500 dark:text-zinc-500
                       hover:text-zinc-900 dark:hover:text-zinc-200
                       transition-colors duration-150 group/gh"
          >
            <Github size={13} className="group-hover/gh:scale-110 transition-transform duration-150" />
            Source
          </a>

          {project.live && (
            <>
              <span className="w-px h-3 bg-zinc-200 dark:bg-zinc-700" />
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-xs font-mono
                           text-zinc-500 dark:text-zinc-500
                           hover:text-zinc-900 dark:hover:text-zinc-200
                           transition-colors duration-150 group/link"
              >
                <ExternalLink size={12} />
                Live Demo
                <ArrowUpRight
                  size={10}
                  className="opacity-0 group-hover/link:opacity-100
                             group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5
                             transition-all duration-150"
                />
              </a>
            </>
          )}
        </div>

      </div>
    </div>
  )
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-24 border-t border-zinc-200/80 dark:border-zinc-800/60"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-10">

        {/* ── Section label ── */}
        <div className="animate-on-scroll flex items-center gap-3 mb-3">
          <span className="font-mono text-xs text-zinc-400 dark:text-zinc-600 tracking-widest uppercase">03 /</span>
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">Projects</h2>
        </div>

        <p
          className="animate-on-scroll font-mono text-xs text-zinc-400 dark:text-zinc-600 mb-10"
          style={{ transitionDelay: '60ms' }}
        >
          {'// backends, distributed systems, and infra'}
        </p>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-4">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>

        {/* GitHub CTA */}
        <div className="animate-on-scroll mt-10">
          <a
            href="https://github.com/Wilson-deve"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-mono
                       text-zinc-500 dark:text-zinc-500
                       border border-zinc-200/90 dark:border-zinc-800/70
                       px-5 py-2.5 rounded-lg
                       hover:text-zinc-900 dark:hover:text-zinc-200
                       hover:border-zinc-400 dark:hover:border-zinc-600
                       hover:bg-zinc-50 dark:hover:bg-white/[0.03]
                       transition-all duration-200 group"
          >
            <Github size={14} />
            View all projects on GitHub
            <ArrowUpRight
              size={12}
              className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"
            />
          </a>
        </div>

      </div>
    </section>
  )
}
