import { Code2, Package, Wrench, BookOpen } from 'lucide-react'

interface SkillsProps {
  darkMode: boolean
}

interface SkillCategory {
  icon: React.ElementType
  label: string
  color: string
  skills: string[]
}

interface SkillPillProps {
  skill: string
  color: string
  darkMode: boolean
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    icon: Code2,
    label: 'Languages',
    color: '#00f5ff',
    skills: ['JavaScript', 'TypeScript', 'Python', 'Java', 'C / C++', 'SQL', 'Bash / Shell'],
  },
  {
    icon: Package,
    label: 'Frameworks & Libraries',
    color: '#3b82f6',
    skills: ['Node.js', 'Express.js', 'React', 'Next.js', 'FastAPI', 'Spring Boot', 'Socket.io', 'Prisma ORM'],
  },
  {
    icon: Wrench,
    label: 'Tools & Infrastructure',
    color: '#8b5cf6',
    skills: ['Git & GitHub', 'Docker', 'Kubernetes', 'PostgreSQL', 'MySQL', 'Redis', 'REST APIs', 'GraphQL', 'CI / CD', 'Linux', 'Nginx'],
  },
  {
    icon: BookOpen,
    label: 'Concepts & Practices',
    color: '#10b981',
    skills: ['Distributed Systems', 'Microservices', 'Event-Driven Architecture', 'System Design', 'Real-Time Systems', 'Database Optimization', 'API Design', 'Agile / Scrum'],
  },
]

function SkillPill({ skill, color, darkMode }: SkillPillProps) {
  return (
    <span
      className={`skill-pill inline-flex items-center ${
        darkMode ? '' : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-cyan-300 hover:bg-cyan-50 hover:text-cyan-700'
      }`}
     style={{ '--pill-color': color } as React.CSSProperties}
    >
      {skill}
    </span>
  )
}

export default function Skills({ darkMode }: SkillsProps) {
  return (
    <section id="skills" className="relative py-28 px-6 overflow-hidden">
      {/* Background subtle glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(59,130,246,0.04) 0%, transparent 70%)',
        }}
      />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#3b82f6]/20 to-transparent" />

      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <div className="animate-on-scroll flex items-center gap-3 mb-16">
          <span className="font-mono text-xs text-[#3b82f6]/70 tracking-widest uppercase">02 /</span>
          <h2 className={`section-heading text-4xl md:text-5xl ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Skills
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-[#3b82f6]/20 to-transparent ml-4 hidden sm:block" />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {SKILL_CATEGORIES.map(({ icon: Icon, label, color, skills }, catIndex) => (
            <div
              key={label}
              className={`animate-on-scroll p-7 rounded-2xl border project-card ${
                darkMode
                  ? 'border-white/[0.06]'
                  : 'bg-white border-slate-200'
              }`}
              style={{ transitionDelay: `${catIndex * 80}ms` }}
            >
              {/* Card header */}
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center"
                  style={{ background: `${color}15`, border: `1px solid ${color}25` }}
                >
                  <Icon size={15} style={{ color }} />
                </div>
                <h3
                  className={`font-display font-semibold text-base tracking-tight ${
                    darkMode ? 'text-slate-200' : 'text-slate-800'
                  }`}
                >
                  {label}
                </h3>
                <span className="ml-auto font-mono text-xs text-slate-600">
                  {skills.length} skills
                </span>
              </div>

              {/* Divider */}
              <div
                className="h-px mb-5"
                style={{ background: `linear-gradient(to right, ${color}20, transparent)` }}
              />

              {/* Pills */}
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <SkillPill key={skill} skill={skill} color={color} darkMode={darkMode} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div className="animate-on-scroll text-center mt-12">
          <p className={`font-mono text-xs ${darkMode ? 'text-slate-600' : 'text-slate-400'}`}>
            {'// always learning · always building'}
          </p>
        </div>
      </div>
    </section>
  )
}
