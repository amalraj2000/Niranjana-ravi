import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay }}
    >
      {children}
    </motion.div>
  )
}

export function Section({ id, label, title, subtitle, children }: { id: string; label: string; title: string; subtitle?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
      <Reveal className="mb-12 max-w-2xl">
        <p className="font-mono text-xs tracking-widest text-accent">&gt; {label}</p>
        <h2 id={`${id}-title`} className="mt-3 text-3xl font-bold text-white sm:text-4xl">{title}</h2>
        {subtitle && <p className="mt-3 text-lg text-muted">{subtitle}</p>}
      </Reveal>
      {children}
    </section>
  )
}

export function Badge({ children, tone = 'muted' }: { children: ReactNode; tone?: 'muted' | 'accent' | 'cyan' }) {
  const tones = {
    muted: 'border-line text-muted',
    accent: 'border-accent/40 text-accent bg-accent/5',
    cyan: 'border-cyan/40 text-cyan bg-cyan/5',
  }
  return <span className={`inline-block whitespace-nowrap rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${tones[tone]}`}>{children}</span>
}

/** Link if href is set, otherwise a non-clickable "coming soon" label. */
export function MaybeLink({ href, children, className = '', pending = 'Link coming soon' }: { href: string; children: ReactNode; className?: string; pending?: string }) {
  if (href) {
    return <a href={href} target={/^(mailto|tel):/.test(href) ? undefined : '_blank'} rel="noopener noreferrer" className={className}>{children}</a>
  }
  return <span aria-disabled="true" title={pending} className={`${className} cursor-not-allowed opacity-50`}>{children}</span>
}

type IconProps = { size?: number; className?: string; 'aria-label'?: string }
export const Github = ({ size = 24, ...p }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" role={p['aria-label'] ? 'img' : undefined} aria-hidden={p['aria-label'] ? undefined : true} {...p}>
    <path d="M12 .5A11.5 11.5 0 0 0 .5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.19-1.49 3.15-1.18 3.15-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5Z" />
  </svg>
)
export const Linkedin = ({ size = 24, ...p }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" role={p['aria-label'] ? 'img' : undefined} aria-hidden={p['aria-label'] ? undefined : true} {...p}>
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
  </svg>
)
