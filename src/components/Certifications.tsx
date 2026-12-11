import { Award } from 'lucide-react'
import { certifications, roadmap } from '../data/content'
import { Badge, MaybeLink, Reveal, Section } from './ui'

export default function Certifications() {
  return (
    <Section id="certifications" label="certs --planned" title="Certifications" subtitle="No credentials earned yet. These are placeholders for future certifications.">
      <div className="grid gap-5 md:grid-cols-3">
        {certifications.map((c, i) => (
          <Reveal key={i} delay={i * 0.08}>
            <article className="card h-full border-dashed p-6">
              <div className="flex items-center justify-between">
                <Award className="text-accent" aria-hidden="true" />
                <Badge tone={c.status === 'Earned' ? 'accent' : c.status === 'In Progress' ? 'cyan' : 'muted'}>{c.status}</Badge>
              </div>
              <h3 className="mt-4 font-semibold text-white">{c.name}</h3>
              <p className="mt-1 text-sm text-muted">{c.org}</p>
              <p className="mt-1 font-mono text-xs text-muted">{c.date}</p>
              <MaybeLink href={c.url} pending="Credential URL not added yet" className="mt-4 inline-block text-sm text-accent underline">Credential URL</MaybeLink>
            </article>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-10">
        <p className="font-mono text-xs tracking-widest text-muted">LEARNING ROADMAP (CONSIDERING)</p>
        <ul className="mt-3 flex flex-wrap gap-2">{roadmap.map((r) => <li key={r}><Badge>{r}</Badge></li>)}</ul>
      </Reveal>
    </Section>
  )
}
