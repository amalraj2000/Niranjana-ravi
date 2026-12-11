import { ArrowLeft } from 'lucide-react'

function Duck() {
  return (
    <svg viewBox="0 0 120 110" width="120" height="110" role="img" aria-label="A cartoon duck walking">
      <g className="duck-bob">
        {/* legs */}
        <g className="duck-leg duck-leg-a"><line x1="50" y1="76" x2="50" y2="98" stroke="#ff9f1c" strokeWidth="5" strokeLinecap="round" /><path d="M50 98 h14" stroke="#ff9f1c" strokeWidth="5" strokeLinecap="round" /></g>
        <g className="duck-leg duck-leg-b"><line x1="68" y1="76" x2="68" y2="98" stroke="#ff9f1c" strokeWidth="5" strokeLinecap="round" /><path d="M68 98 h14" stroke="#ff9f1c" strokeWidth="5" strokeLinecap="round" /></g>
        {/* tail + body */}
        <path d="M26 52 L10 40 L30 66 Z" fill="#ffd23f" />
        <ellipse cx="56" cy="62" rx="34" ry="22" fill="#ffd23f" />
        <path d="M40 62 q14 20 34 4 q-12 6 -34 -4Z" fill="#f2b705" />
        {/* head */}
        <circle cx="86" cy="34" r="17" fill="#ffd23f" />
        <path d="M100 32 q18 2 16 9 q-8 5 -18 -1 Z" fill="#ff9f1c" />
        <circle cx="90" cy="30" r="2.6" fill="#0a0d12" />
      </g>
    </svg>
  )
}

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 text-center">
      <p className="font-mono text-xs tracking-widest text-accent">&gt; error 404 — route not found</p>
      <h1 className="mt-4 text-6xl font-bold text-white sm:text-8xl">4<span className="text-accent">0</span>4</h1>
      <p className="mt-4 max-w-md text-lg text-muted">This page wandered off. Even the duck couldn't find it.</p>
      <div className="relative mt-12 h-32 w-full max-w-3xl" aria-hidden="false">
        <div className="duck-walker absolute bottom-3 left-0"><Duck /></div>
        <div className="absolute bottom-0 left-0 right-0 border-t border-dashed border-line" />
      </div>
      <a href="/" className="mt-10 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-bg transition hover:shadow-[0_0_28px_rgb(44_245_166/0.45)]">
        <ArrowLeft size={18} /> Back to Home
      </a>
    </main>
  )
}
