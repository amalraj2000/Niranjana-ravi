import { ArrowLeft } from 'lucide-react'

const INK = '#1a1a1a'
const ORANGE = '#f2632a'

function Foot({ x, cls }: { x: number; cls: string }) {
  return (
    <g className={`duck-leg ${cls}`}>
      <path d={`M${x} 150 L${x} 168`} stroke={ORANGE} strokeWidth="7" strokeLinecap="round" />
      <path d={`M${x - 16} 178 Q${x - 6} 164 ${x + 6} 168 Q${x + 20} 172 ${x + 18} 180 Q${x} 184 ${x - 16} 178Z`} fill={ORANGE} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
    </g>
  )
}

function Duck() {
  return (
    <g>
      <ellipse className="duck-shadow" cx="85" cy="182" rx="48" ry="6" fill="#000" opacity=".18" />
      <Foot x={66} cls="duck-leg-a" />
      <g className="duck-waddle">
        {/* body + head */}
        <path d="M44 74 C28 102 30 140 56 156 C82 170 122 162 127 124 C130 92 120 66 112 44 C104 14 72 12 62 38 C58 52 50 62 44 74Z" fill="#fff" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
        {/* beak */}
        <path d="M112 36 C126 30 142 36 146 44 C134 54 118 54 110 48Z" fill={ORANGE} stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />
        {/* eye */}
        <circle cx="106" cy="33" r="3.8" fill={INK} />
        {/* wing */}
        <g className="duck-wing">
          <path d="M46 78 C22 80 18 112 34 132 C42 142 56 146 62 144 C50 126 48 102 54 88Z" fill="#fff" stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />
          <path d="M30 100 C38 100 42 104 44 110 M34 116 C40 116 46 120 48 126" stroke={INK} strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      </g>
      <Foot x={100} cls="duck-leg-b" />
    </g>
  )
}

function Tree({ x, h, color }: { x: number; h: number; color: string }) {
  return (
    <g>
      <rect x={x - 2.5} y={150} width="5" height={h} fill="#6b4a0f" />
      <ellipse cx={x} cy={110} rx="22" ry="52" fill={color} />
      <path d={`M${x} 70 L${x} 150`} stroke="#0e6648" strokeWidth="2" opacity=".6" />
    </g>
  )
}

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-5 py-10 text-center">
      <p className="font-mono text-xs tracking-widest text-accent">&gt; error 404 — route not found</p>
      <h1 className="mt-4 text-6xl font-bold text-white sm:text-8xl">4<span className="text-accent">0</span>4</h1>
      <p className="mt-4 max-w-md text-lg text-muted">This page wandered off. Even the duck couldn't find it.</p>
      <div className="mt-10 w-full max-w-2xl overflow-hidden rounded-2xl border border-line">
        <svg viewBox="0 0 600 300" className="block w-full" role="img" aria-label="A cartoon white duck waddling along a path between two trees">
          <rect width="600" height="300" fill="#f4d35e" />
          <polygon points="190,175 410,175 600,300 0,300" fill="#b78a16" />
          <Tree x={80} h={70} color="#1f9d6e" />
          <Tree x={525} h={90} color="#1a8a5f" />
          <g className="duck-walker">
            <g transform="translate(0 100)"><Duck /></g>
          </g>
        </svg>
      </div>
      <a href="/" className="mt-10 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-bg transition hover:shadow-[0_0_28px_rgb(44_245_166/0.45)]">
        <ArrowLeft size={18} /> Back to Home
      </a>
    </main>
  )
}
