import { useEffect, useState } from 'react'
import { ArrowRight, ShieldCheck } from 'lucide-react'
import { profile } from '../data/content'

const lines = ['$ whoami', 'niranjana — cs student', '$ nmap --learn security', 'status: curious, ethical, growing']

function Terminal() {
  const [text, setText] = useState('')
  useEffect(() => {
    const full = lines.join('\n')
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setText(full); return }
    let i = 0
    const t = setInterval(() => { i++; setText(full.slice(0, i)); if (i >= full.length) clearInterval(t) }, 45)
    return () => clearInterval(t)
  }, [])
  return (
    <div className="glass absolute -bottom-6 -left-2 w-64 rounded-xl p-3 shadow-2xl sm:-left-8 sm:w-72" aria-hidden="true">
      <div className="mb-2 flex gap-1.5">{[0, 1, 2].map((i) => <span key={i} className="h-2.5 w-2.5 rounded-full bg-line" />)}</div>
      <pre className="cursor min-h-[5.5rem] whitespace-pre-wrap font-mono text-xs leading-5 text-accent/90">{text}</pre>
    </div>
  )
}

function ShieldArt() {
  const nodes = [[60, 70], [340, 60], [370, 230], [40, 260], [200, 380], [330, 360]]
  return (
    <svg viewBox="0 0 400 420" role="img" aria-label="Abstract glowing shield surrounded by network connections" className="w-full">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2cf5a6" /><stop offset="1" stopColor="#38d5ff" /></linearGradient>
        <radialGradient id="glow"><stop offset="0" stopColor="#2cf5a6" stopOpacity=".28" /><stop offset="1" stopColor="#2cf5a6" stopOpacity="0" /></radialGradient>
      </defs>
      <circle cx="200" cy="210" r="190" fill="url(#glow)" className="pulse-glow" />
      {[1, 2].map((r) => <circle key={r} cx="200" cy="210" r={90 + r * 50} fill="none" stroke="#1f2733" strokeDasharray="3 6" />)}
      {nodes.map(([x, y], i) => (
        <g key={i}>
          <line x1="200" y1="210" x2={x} y2={y} stroke="url(#g)" strokeOpacity=".3" />
          <circle cx={x} cy={y} r="6" fill="#0a0d12" stroke="#2cf5a6" strokeWidth="1.5" />
        </g>
      ))}
      <path d="M200 120 L270 148 V215 C270 258 238 288 200 304 C162 288 130 258 130 215 V148 Z" fill="#11151c" stroke="url(#g)" strokeWidth="2.5" />
      <path d="M200 140 L252 161 V214 C252 246 229 270 200 283 C171 270 148 246 148 214 V161 Z" fill="none" stroke="#2cf5a6" strokeOpacity=".25" />
      <rect x="180" y="205" width="40" height="32" rx="5" fill="none" stroke="#2cf5a6" strokeWidth="2.5" />
      <path d="M187 205 v-10 a13 13 0 0 1 26 0 v10" fill="none" stroke="#2cf5a6" strokeWidth="2.5" />
      <circle cx="200" cy="221" r="3.5" fill="#2cf5a6" />
    </svg>
  )
}

export default function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-16 md:grid-cols-2 md:pt-24">
      <div>
        <p className="font-mono text-xs tracking-widest text-accent">{profile.eyebrow}</p>
        <h1 id="hero-title" className="mt-5 text-4xl font-bold leading-[1.1] text-white sm:text-5xl lg:text-6xl">
          Securing the <span className="text-accent">Digital World</span>, One Step at a Time.
        </h1>
        <p className="mt-8 font-display text-3xl font-semibold text-white sm:text-4xl">
          Hi, I'm <span className="text-accent">Niranjana Ravi</span>
        </p>
        <p className="mt-3 max-w-xl text-lg leading-relaxed text-muted">
          A Computer Science student passionate about cybersecurity, digital safety, ethical hacking, and understanding how to protect systems from evolving cyber threats. I'm building my knowledge and practical skills to pursue a career in cybersecurity.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-bg transition hover:shadow-[0_0_28px_rgb(44_245_166/0.45)]">Explore My Portfolio <ArrowRight size={18} /></a>
          <a href="#contact" className="rounded-full border border-line px-6 py-3 font-semibold text-white transition hover:border-accent hover:text-accent">Get In Touch</a>
        </div>
        <p className="mt-6 font-mono text-xs text-muted">{profile.tagline}</p>
      </div>
      <div className="relative mx-auto w-full max-w-md pb-6">
        <div className="float"><ShieldArt /></div>
        <div className="glass absolute right-0 top-4 rounded-xl px-4 py-3 sm:-right-4">
          <p className="flex items-center gap-1.5 font-mono text-[10px] tracking-widest text-accent"><ShieldCheck size={12} /> CAREER GOAL</p>
          <p className="mt-1 text-sm font-semibold text-white">{profile.careerGoal}</p>
        </div>
        <Terminal />
      </div>
    </section>
  )
}
