import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = ['Home', 'About', 'Education', 'Skills', 'Projects', 'Contact']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="glass sticky top-0 z-50 border-x-0 border-t-0">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#home" className="font-display text-xl font-bold text-white">NR<span className="text-accent">.</span></a>
        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l}><a href={`#${l.toLowerCase()}`} className="text-sm text-muted transition hover:text-white">{l}</a></li>
          ))}
        </ul>
        <a href="#contact" className="hidden rounded-full bg-accent px-5 py-2 text-sm font-semibold text-bg transition hover:shadow-[0_0_24px_rgb(44_245_166/0.45)] md:block">Let's Connect</a>
        <button className="md:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <ul id="mobile-menu" className="border-t border-line px-5 py-4 md:hidden">
          {links.map((l) => (
            <li key={l}><a onClick={() => setOpen(false)} href={`#${l.toLowerCase()}`} className="block py-2.5 text-muted hover:text-white">{l}</a></li>
          ))}
          <li className="pt-3"><a onClick={() => setOpen(false)} href="#contact" className="block rounded-full bg-accent py-2.5 text-center font-semibold text-bg">Let's Connect</a></li>
        </ul>
      )}
    </header>
  )
}
