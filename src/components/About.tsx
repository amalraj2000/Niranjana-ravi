import { Shield, Bug, BookOpen } from 'lucide-react'
import { Reveal, Section } from './ui'

const interests = [
  { icon: Shield, title: 'Cybersecurity', text: 'Learning about digital threats, vulnerabilities, and security best practices.' },
  { icon: Bug, title: 'Ethical Hacking', text: 'Exploring authorized security testing and responsible vulnerability discovery.' },
  { icon: BookOpen, title: 'Continuous Learning', text: 'Developing technical knowledge through hands-on practice and structured learning.' },
]

export default function About() {
  return (
    <Section id="about" label="about --me" title="About Me" subtitle="Curiosity Today. Security Expertise Tomorrow.">
      <div className="grid items-center gap-10 md:grid-cols-[auto_1fr]">
      <Reveal>
        <img src="/niranjana.jpg" alt="Portrait of Niranjana Ravi" width={800} height={800} loading="lazy" className="mx-auto h-64 w-64 rounded-2xl border border-accent/30 object-cover object-top shadow-[0_0_50px_-15px_rgb(44_245_166/0.4)] sm:h-72 sm:w-72" />
      </Reveal>
      <Reveal className="max-w-3xl space-y-5 text-lg leading-relaxed text-muted">
        <p>I am Niranjana Ravi, a B.Sc. Computer Science student with a strong interest in cybersecurity and digital protection. I enjoy learning how computer systems, networks, and applications work, and I want to understand how vulnerabilities can be identified and prevented responsibly.</p>
        <p>My goal is to develop practical cybersecurity skills, explore security tools, strengthen my technical foundation, and work toward becoming a cybersecurity professional.</p>
      </Reveal>
      </div>
      <p className="mb-4 mt-12 font-mono text-xs tracking-widest text-muted">AREAS OF INTEREST</p>
      <div className="grid gap-5 sm:grid-cols-3">
        {interests.map(({ icon: Icon, title, text }, i) => (
          <Reveal key={title} delay={i * 0.08}>
            <article className="card h-full p-6">
              <Icon className="text-accent" size={26} aria-hidden="true" />
              <h3 className="mt-4 text-lg font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
