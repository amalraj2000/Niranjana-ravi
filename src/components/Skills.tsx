import { Shield, Network, Terminal, Code2, Lock } from 'lucide-react'
import { skillGroups } from '../data/content'
import { Badge, Reveal, Section } from './ui'

const icons = { shield: Shield, network: Network, terminal: Terminal, code: Code2, lock: Lock }

export default function Skills() {
  return (
    <Section id="skills" label="skills --learning" title="Cybersecurity Skills" subtitle="Learning areas I'm actively developing. Levels are honest self-assessments and will be updated as I grow.">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g, i) => {
          const Icon = icons[g.icon as keyof typeof icons]
          return (
            <Reveal key={g.title} delay={(i % 3) * 0.08}>
              <article className="card h-full p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-line text-accent"><Icon size={20} aria-hidden="true" /></span>
                  <h3 className="font-semibold text-white">{g.title}</h3>
                </div>
                <ul className="mt-5 space-y-2.5">
                  {g.items.map((s) => (
                    <li key={s.name} className="flex items-start justify-between gap-3 text-sm text-muted">
                      <span>{s.name}</span>
                      <Badge tone={s.level === 'Practicing' ? 'accent' : s.level === 'Beginner' ? 'cyan' : 'muted'}>{s.level}</Badge>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
