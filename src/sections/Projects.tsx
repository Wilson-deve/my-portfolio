import { Github, ExternalLink, ArrowUpRight } from 'lucide-react'

interface ProjectProps {
  darkMode: boolean
}

interface Project {
  number: string
  title: string
  subtitle: string
  description: string
  tech: string[]
  github: string
  live: string | null
  featured: boolean
  color: string
  icon: string
}

interface ProjectCardProps {
  project: Project
  darkMode: boolean
  index: number
}

interface TechBadgeProps {
  label: string
  darkMode: boolean
}

const PROJECTS: Project[] = [
  {
    number: '01',
    title: 'RealSync',
    subtitle: 'Real-Time Collaboration Engine',
    description:
      'A distributed, low-latency collaboration platform enabling multiple users to edit documents simultaneously with conflict resolution via Operational Transformation. Handles concurrent edits across nodes without data loss.',
    tech: ['Node.js', 'Socket.io', 'Redis Pub/Sub', 'PostgreSQL', 'Docker'],
    github: 'https://github.com/Wilson-deve',
    live: 'https://realsync.app',
    featured: true,
    color: '#00f5ff',
    icon: '⚡',
  },
  {
    number: '02',
    title: 'FlowQueue',
    subtitle: 'Distributed Task Queue System',
    description:
      'A fault-tolerant, horizontally scalable background job processing system with retry logic, dead-letter queues, priority scheduling, and a real-time monitoring dashboard. Handles job fanout and concurrency control.',
    tech: ['TypeScript', 'Node.js', 'Redis', 'PostgreSQL', 'Docker', 'Prisma'],
    github: 'https://github.com/Wilson-deve',
    live: null,
    featured: true,
    color: '#3b82f6',
    icon: '🔁',
  },
  {
    number: '03',
    title: 'NexAPI',
    subtitle: 'Scalable API Gateway',
    description:
      'A high-performance API gateway with JWT authentication, rate limiting, request proxying, distributed logging, circuit-breaking, and per-route middleware composition — designed for microservices environments.',
    tech: ['Node.js', 'Express', 'Redis', 'PostgreSQL', 'JWT', 'Docker'],
    github: 'https://github.com/Wilson-deve',
    live: 'https://nexapi.dev',
    featured: false,
    color: '#8b5cf6',
    icon: '🔀',
  },
  {
    number: '04',
    title: 'DataPulse',
    subtitle: 'Real-Time Analytics Dashboard',
    description:
      'An event-driven analytics platform streaming live metrics via WebSockets. Features custom chart components, SSE-based data pipelines, time-series aggregation, and alerting rules with dynamic threshold management.',
    tech: ['Next.js', 'React', 'TypeScript', 'WebSockets', 'Prisma', 'PostgreSQL'],
    github: 'https://github.com/Wilson-deve',
    live: 'https://datapulse.app',
    featured: false,
    color: '#10b981',
    icon: '📊',
  },
]

function TechBadge({ label, darkMode }: TechBadgeProps) {
  return (
    <span
      className={`inline-flex items-center font-mono text-[10px] px-2 py-0.5 rounded-md border ${
        darkMode
          ? 'border-white/[0.07] text-slate-400 bg-white/[0.03]'
          : 'border-slate-200 text-slate-500 bg-slate-50'
      }`}
    >
      {label}
    </span>
  )
}

function ProjectCard({ project, darkMode, index }: ProjectCardProps) {
  return (
    <div
      className={`animate-on-scroll project-card group relative flex flex-col h-full ${
        darkMode ? '' : 'bg-white border-slate-200 shadow-sm'
      }`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      {/* Color accent top bar */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px] rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `linear-gradient(to right, ${project.color}, transparent)` }}
      />

      <div className="p-7 flex flex-col flex-1">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{project.icon}</span>
            <div>
              <div className="flex items-center gap-2">
                <h3
                  className={`font-display font-bold text-lg tracking-tight ${
                    darkMode ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  {project.title}
                </h3>
                {project.featured && (
                  <span
                    className="font-mono text-[9px] px-1.5 py-0.5 rounded tracking-widest uppercase"
                    style={{
                      background: `${project.color}15`,
                      color: project.color,
                      border: `1px solid ${project.color}30`,
                    }}
                  >
                    featured
                  </span>
                )}
              </div>
              <p className={`font-mono text-xs ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                {project.subtitle}
              </p>
            </div>
          </div>
          <span className={`font-mono text-xs ${darkMode ? 'text-slate-700' : 'text-slate-300'}`}>
            {project.number}
          </span>
        </div>

        {/* Divider */}
        <div
          className="h-px mb-4"
          style={{ background: `linear-gradient(to right, ${project.color}20, transparent)` }}
        />

        {/* Description */}
        <p className={`text-sm leading-relaxed flex-1 mb-5 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
          {project.description}
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.tech.map((t) => (
           <TechBadge key={t} label={t} darkMode={darkMode} />
          ))}
        </div>

        {/* Links */}
        <div className="flex items-center gap-3 mt-auto">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center gap-1.5 text-xs font-mono transition-colors duration-200 ${
              darkMode
                ? 'text-slate-500 hover:text-slate-200'
                : 'text-slate-400 hover:text-slate-700'
            }`}
          >
            <Github size={13} />
            Source
          </a>

          {project.live && (
            <>
              <span className={`w-1 h-1 rounded-full ${darkMode ? 'bg-slate-700' : 'bg-slate-200'}`} />
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-mono group/link"
                style={{ color: project.color }}
              >
                <ExternalLink size={12} />
                Live Demo
                <ArrowUpRight
                  size={10}
                  className="opacity-0 group-hover/link:opacity-100 -translate-y-0.5 translate-x-0.5 transition-all duration-200"
                />
              </a>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default function Projects({ darkMode }: ProjectProps) {
  return (
    <section id="projects" className="relative py-28 px-6 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#8b5cf6]/20 to-transparent" />

      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <div className="animate-on-scroll flex items-center gap-3 mb-4">
          <span className="font-mono text-xs text-[#8b5cf6]/70 tracking-widest uppercase">03 /</span>
          <h2 className={`section-heading text-4xl md:text-5xl ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Projects
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-[#8b5cf6]/20 to-transparent ml-4 hidden sm:block" />
        </div>

        <p className={`animate-on-scroll mb-14 text-sm ${darkMode ? 'text-slate-500' : 'text-slate-400'} font-mono`} style={{ transitionDelay: '80ms' }}>
          {`// things I've built — backends, systems, and infra`}
        </p>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.title} project={project} darkMode={darkMode} index={i} />
          ))}
        </div>

        {/* GitHub CTA */}
        <div className="animate-on-scroll text-center mt-14">
          <a
            href="https://github.com/Wilson-deve"
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 text-sm font-mono transition-all duration-300 border px-6 py-3 rounded-xl ${
              darkMode
                ? 'text-slate-400 border-white/[0.07] hover:text-white hover:border-white/20'
                : 'text-slate-500 border-slate-200 hover:text-slate-900 hover:border-slate-400 bg-white'
            }`}
          >
            <Github size={14} />
            View all projects on GitHub
            <ArrowUpRight size={12} />
          </a>
        </div>
      </div>
    </section>
  )
}
