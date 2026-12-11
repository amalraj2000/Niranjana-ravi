import { journey } from '../data/content'
import { Badge, Reveal, Section } from './ui'

export default function Journey() {
  return (
    <Section id="journey" label="journey --roadmap" title="My Cybersecurity Learning Journey" subtitle="Milestones along the way. Statuses are updated honestly as I progress.">
      <ol className="relative ml-3 max-w-3xl border-l border-line">
        {journey.map((j) => (
          <li key={j.text} className="relative pb-6 pl-8 last:pb-0">
            <span className={`absolute -left-[7px] top-2 h-3.5 w-3.5 rounded-full border-2 border-bg ${j.status === 'Completed' ? 'bg-accent' : j.status === 'Learning' ? 'bg-cyan' : 'bg-line'}`} />
            <Reveal>
              <div className="card flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                <span className="text-white/90">{j.text}</span>
                <Badge tone={j.status === 'Completed' ? 'accent' : j.status === 'Learning' ? 'cyan' : 'muted'}>{j.status}</Badge>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
