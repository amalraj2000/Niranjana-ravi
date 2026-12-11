import { ArrowUpRight, ShieldAlert } from 'lucide-react'
import { useState } from 'react'
import { projects } from '../data/content'
import { Badge, Github, MaybeLink, Reveal, Section } from './ui'

export default function Projects() {
  const [open, setOpen] = useState<string | null>(null)
  return (
    <Section id="projects" label="projects --list" title="Projects & Practical Learning" subtitle="Turning Knowledge Into Hands-On Experience.">
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.id} delay={(i % 2) * 0.08}>
            <article className="card flex h-full flex-col overflow-hidden">
              <div className="relative flex h-28 items-center justify-between border-b border-line bg-[linear-gradient(135deg,rgb(44_245_166/0.08),rgb(56_213_255/0.05))] px-6">
                <span className="font-display text-5xl font-bold text-white/10">{p.id}</span>
                <ShieldAlert className="text-accent/70" size={34} aria-hidden="true" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <Badge tone={p.status === 'In Progress' ? 'cyan' : p.status === 'Completed' ? 'accent' : 'muted'}>{p.status}</Badge>
                <h3 className="mt-3 text-xl font-semibold text-white">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.description}</p>
                {open === p.id && (
                  <p className="mt-3 rounded-lg border border-line bg-bg p-3 text-sm text-muted">
                    {p.details ? <>Full write-up: <a className="text-accent underline" href={p.details} target="_blank" rel="noopener noreferrer">view details</a>.</> : 'Status: not built yet. A write-up, screenshots and results will be added here once this project is completed.'}
                    {p.note && <span className="mt-2 block text-cyan">Note: {p.note}</span>}
                  </p>
                )}
                <div className="mt-4 flex flex-wrap gap-2">{p.tags.map((t) => <Badge key={t}>{t}</Badge>)}</div>
                <div className="mt-auto flex gap-3 pt-6">
                  <button onClick={() => setOpen(open === p.id ? null : p.id)} aria-expanded={open === p.id} className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-sm text-white transition hover:border-accent hover:text-accent">
                    Project Details <ArrowUpRight size={14} />
                  </button>
                  <MaybeLink href={p.github} pending="GitHub repository not available yet" className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-sm text-white transition hover:border-accent hover:text-accent">
                    <Github size={14} /> GitHub
                  </MaybeLink>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
