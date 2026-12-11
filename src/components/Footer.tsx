import { contact, profile } from '../data/content'
import { Github, Linkedin, MaybeLink } from './ui'

const links = ['Home', 'About', 'Education', 'Skills', 'Projects', 'Contact']

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="font-display text-lg font-semibold text-white">{profile.name}</p>
          <p className="text-sm text-muted">Aspiring Cybersecurity Professional</p>
          <p className="mt-4 font-mono text-xs text-accent">Learning. Building. Securing.</p>
        </div>
        <nav aria-label="Footer"><ul className="flex flex-wrap gap-x-6 gap-y-2">{links.map((l) => <li key={l}><a className="text-sm text-muted hover:text-white" href={`#${l.toLowerCase()}`}>{l}</a></li>)}</ul></nav>
        <div className="flex gap-4 text-muted">
          <MaybeLink href={contact.linkedin} pending="LinkedIn coming soon" className="hover:text-white"><Linkedin aria-label="LinkedIn" /></MaybeLink>
          <MaybeLink href={contact.github} pending="GitHub coming soon" className="hover:text-white"><Github aria-label="GitHub" /></MaybeLink>
        </div>
      </div>
      <p className="border-t border-line py-5 text-center text-xs text-muted">© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
    </footer>
  )
}
