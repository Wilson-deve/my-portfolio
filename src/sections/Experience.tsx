import { GraduationCap, Briefcase, Code2, Calendar, MapPin, CheckCircle2 } from 'lucide-react'

interface ExperienceProps {
  darkMode: boolean
}

interface TimelineEntry {
  type: string
  icon: React.ElementType
  color: string
  title: string
  company: string
  location: string
  period: string
  description: string
  bullets: string[]
  tech: string[]
}

interface TimelineItemProps {
  item: TimelineEntry
  darkMode: boolean
  index: number
}

const TIMELINE: TimelineEntry[] = [
  {
    type: 'work',
    icon: Briefcase,
    color: '#00f5ff',
    title: 'Backend Engineering Intern',
    company: 'TechStartup Ltd',
    location: 'Kigali, Rwanda',
    period: 'June 2023 — September 2023',
    description: 'Contributed to a fast-growing SaaS product used by thousands of customers.',
    bullets: [
      'Developed and maintained RESTful APIs serving 50,000+ requests per day',
      'Optimized PostgreSQL queries reducing average response time by 40%',
      'Implemented CI/CD pipelines using GitHub Actions and Docker containers',
      'Collaborated across product, frontend, and DevOps teams using Agile/Scrum',
    ],
    tech: ['Node.js', 'Express', 'PostgreSQL', 'Docker', 'GitHub Actions'],
  },
  {
    type: 'project',
    icon: Code2,
    color: '#8b5cf6',
    title: 'Academic Project: P2P File Distribution System',
    company: 'University of Rwanda',
    location: 'Academic',
    period: '2023',
    description: 'Capstone systems project exploring peer-to-peer networking fundamentals.',
    bullets: [
      'Designed and built a decentralized P2P file-sharing system from scratch',
      'Implemented DHT-based node discovery and distributed file retrieval',
      'Achieved fault-tolerance across node failures using replication strategies',
      'Implemented multi-threaded I/O model for concurrent peer connections',
    ],
    tech: ['Python', 'Socket Programming', 'DHT', 'Multi-threading'],
  },
  {
    type: 'education',
    icon: GraduationCap,
    color: '#10b981',
    title: 'B.Sc. Computer & Software Engineering',
    company: 'University of Rwanda — CST',
    location: 'Kigali, Rwanda',
    period: 'Graduated 2024',
    description: 'Four-year program with focus on systems, software architecture, and algorithms.',
    bullets: [
      'Operating Systems & Computer Architecture',
      'Distributed Systems & Computer Networks',
      'Database Engineering & System Design',
      'Algorithms, Data Structures & Software Architecture',
    ],
    tech: ['Systems', 'Architecture', 'Networks', 'Algorithms'],
  },
]

function TimelineItem({ item, darkMode, index }: TimelineItemProps) {
  const { icon: Icon, color, title, company, location, period, description, bullets, tech } = item

  return (
    <div
      className="animate-on-scroll relative flex gap-6"
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Left connector */}
      <div className="flex flex-col items-center gap-0">
        {/* Icon dot */}
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 z-10 border"
          style={{
            background: `${color}12`,
            borderColor: `${color}25`,
          }}
        >
          <Icon size={16} style={{ color }} />
        </div>
        {/* Vertical line */}
        {index < TIMELINE.length - 1 && (
          <div
            className="w-px flex-1 mt-2"
            style={{ background: `linear-gradient(to bottom, ${color}30, transparent)`, minHeight: '40px' }}
          />
        )}
      </div>

      {/* Card */}
      <div
        className={`flex-1 pb-12 ${index === TIMELINE.length - 1 ? 'pb-0' : ''}`}
      >
        <div
          className={`p-6 rounded-2xl border transition-all duration-300 hover:border-opacity-40 ${
            darkMode
              ? 'bg-white/[0.02] border-white/[0.06] hover:bg-white/[0.04]'
              : 'bg-white border-slate-200 shadow-sm hover:shadow-md'
          }`}
          style={{ '--hover-border': color } as React.CSSProperties}
        >
          {/* Header */}
          <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
            <div>
              <h3 className={`font-display font-bold text-lg tracking-tight leading-tight mb-1 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                {title}
              </h3>
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className="font-semibold text-sm"
                  style={{ color }}
                >
                  {company}
                </span>
                <span className={`flex items-center gap-1 font-mono text-xs ${darkMode ? 'text-slate-600' : 'text-slate-400'}`}>
                  <MapPin size={10} />
                  {location}
                </span>
              </div>
            </div>
            <div className={`flex items-center gap-1.5 font-mono text-xs px-2.5 py-1 rounded-lg ${
              darkMode ? 'bg-white/[0.04] text-slate-500' : 'bg-slate-100 text-slate-500'
            }`}>
              <Calendar size={10} />
              {period}
            </div>
          </div>

          {/* Description */}
          <p className={`text-sm mb-4 ${darkMode ? 'text-slate-500' : 'text-slate-500'}`}>
            {description}
          </p>

          {/* Bullets */}
          <ul className="space-y-2 mb-5">
            {bullets.map((b, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <CheckCircle2 size={13} className="shrink-0 mt-0.5" style={{ color: `${color}80` }} />
                <span className={`text-sm leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                  {b}
                </span>
              </li>
            ))}
          </ul>

          {/* Tech */}
          <div className="flex flex-wrap gap-1.5">
            {tech.map((t) => (
              <span
                key={t}
                className="font-mono text-[10px] px-2 py-0.5 rounded-md border"
                style={{
                  background: `${color}08`,
                  borderColor: `${color}20`,
                  color: `${color}bb`,
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Experience({ darkMode }: ExperienceProps) {
  return (
    <section id="experience" className="relative py-28 px-6 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#10b981]/20 to-transparent" />

      <div className="max-w-4xl mx-auto">
        {/* Section label */}
        <div className="animate-on-scroll flex items-center gap-3 mb-16">
          <span className="font-mono text-xs text-[#10b981]/70 tracking-widest uppercase">04 /</span>
          <h2 className={`section-heading text-4xl md:text-5xl ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Experience
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-[#10b981]/20 to-transparent ml-4 hidden sm:block" />
        </div>

        {/* Timeline */}
        <div>
          {TIMELINE.map((item, i) => (
            <TimelineItem key={item.title} item={item} darkMode={darkMode} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
