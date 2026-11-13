import { Code2, Package, Wrench, BookOpen } from 'lucide-react'

interface SkillCategory {
  icon: React.ElementType
  label: string
  skills: string[]
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    icon: Code2,
    label: 'Languages',
    skills: ['JavaScript', 'TypeScript', 'Python', 'Java', 'C / C++', 'SQL', 'Bash / Shell'],
  },
  {
    icon: Package,
    label: 'Frameworks & Libraries',
    skills: ['Node.js', 'Express.js', 'React', 'Next.js', 'FastAPI', 'Spring Boot', 'Socket.io', 'Prisma ORM'],
  },
  {
    icon: Wrench,
    label: 'Tools & Infrastructure',
    skills: ['Git & GitHub', 'Docker', 'Kubernetes', 'PostgreSQL', 'MySQL', 'Redis', 'REST APIs', 'GraphQL', 'CI / CD', 'Linux', 'Nginx'],
  },
  {
    icon: BookOpen,
    label: 'Concepts & Practices',
    skills: ['Distributed Systems', 'Microservices', 'Event-Driven Architecture', 'System Design', 'Real-Time Systems', 'Database Optimization', 'API Design', 'Agile / Scrum'],
  },
]

function SkillTag({ skill }: { skill: string }) {
  return (
    <span
      className="inline-flex items-center font-mono text-xs px-2.5 py-1 rounded-md
                 border border-zinc-200/90 dark:border-zinc-800/70
                 bg-zinc-50 dark:bg-white/[0.03]
                 text-zinc-600 dark:text-zinc-400
                 hover:border-zinc-400 dark:hover:border-zinc-600
                 hover:text-zinc-900 dark:hover:text-zinc-200
                 transition-all duration-150 whitespace-nowrap cursor-default"
    >
      {skill}
    </span>
  )
}

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-24 border-t border-zinc-200/80 dark:border-zinc-800/60"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-10">

        {/* ── Section label ── */}
        <div className="animate-on-scroll flex items-center gap-3 mb-12">
          <span className="font-mono text-xs text-zinc-400 dark:text-zinc-600 tracking-widest uppercase">02 /</span>
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">Skills</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {SKILL_CATEGORIES.map(({ icon: Icon, label, skills }, catIndex) => (
            <div
              key={label}
              className="animate-on-scroll card p-5"
              style={{ transitionDelay: `${catIndex * 60}ms` }}
            >
              {/* Card header */}
              <div className="flex items-center gap-2.5 mb-4">
                <Icon size={15} className="text-zinc-500 dark:text-zinc-400" />
                <h3 className="font-sans font-medium text-sm tracking-tight
                               text-zinc-800 dark:text-zinc-200">
                  {label}
                </h3>
                <span className="ml-auto font-mono text-xs text-zinc-400 dark:text-zinc-600">
                  {skills.length}
                </span>
              </div>

              {/* Divider */}
              <div className="h-px bg-zinc-100 dark:bg-white/[0.05] mb-4" />

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5">
                {skills.map((skill) => (
                  <SkillTag key={skill} skill={skill} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Footer note */}
        <div className="animate-on-scroll mt-10">
          <p className="font-mono text-xs text-zinc-400 dark:text-zinc-600">
            {'// always learning · always building'}
          </p>
        </div>

      </div>
    </section>
  )
}
