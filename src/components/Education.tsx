import { GraduationCap, School, BookMarked } from 'lucide-react'
import { education } from '../data/content'
import { Badge, Reveal, Section } from './ui'

const icons = [GraduationCap, School, BookMarked]

export default function Education() {
  return (
    <Section id="education" label="education --timeline" title="Education" subtitle="My academic path so far.">
      <ol className="relative ml-4 border-l border-line">
        {education.map((e, i) => {
          const Icon = icons[i]
          return (
            <li key={e.level} className="relative pb-10 pl-8 last:pb-0">
              <span className="absolute -left-[17px] top-1 flex h-8 w-8 items-center justify-center rounded-full border border-accent/50 bg-bg text-accent"><Icon size={16} aria-hidden="true" /></span>
              <Reveal>
                <article className="card p-6">
                  <div className="flex flex-wrap items-center gap-3">
                    <Badge tone="accent">{e.period}</Badge>
                    {e.current && <Badge tone="cyan">In progress</Badge>}
                  </div>
                  <p className="mt-3 font-mono text-xs tracking-widest text-muted">{e.level.toUpperCase()}</p>
                  <h3 className="mt-1 text-xl font-semibold text-white">{e.title}</h3>
                  <p className="mt-2 text-muted">{e.note}</p>
                  <dl className="mt-4 space-y-1 text-sm">
                    {e.details.map(([k, v]) => (
                      <div key={k} className="flex gap-2"><dt className="text-muted">{k}:</dt><dd className="font-mono text-white/80">{v}</dd></div>
                    ))}
                  </dl>
                </article>
              </Reveal>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}
