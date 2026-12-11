import { ArrowLeft } from 'lucide-react'

function Duck() {
  const leg = (x: number, cls: string) => (
    <g className={`duck-leg ${cls}`}>
      <path d={`M${x} 112 L${x} 148`} stroke="#e8851a" strokeWidth="6" strokeLinecap="round" />
      <path d={`M${x - 6} 158 Q${x + 12} 150 ${x + 34} 158 Q${x + 10} 162 ${x - 6} 158Z`} fill="#f29a2e" stroke="#c46d0e" strokeWidth="1.5" strokeLinejoin="round" />
      <path d={`M${x} 150 L${x} 158 M${x + 14} 153 L${x + 18} 158`} stroke="#c46d0e" strokeWidth="1.5" strokeLinecap="round" />
    </g>
  )
  return (
    <svg viewBox="0 0 220 170" width="200" height="155" role="img" aria-label="A realistic mallard duck waddling">
      <defs>
        <linearGradient id="dBody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d6d0c4" /><stop offset=".6" stopColor="#a8a193" /><stop offset="1" stopColor="#7d776b" /></linearGradient>
        <linearGradient id="dChest" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9a5328" /><stop offset="1" stopColor="#5e2f14" /></linearGradient>
        <linearGradient id="dHead" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2f9a63" /><stop offset="1" stopColor="#0d4a2d" /></linearGradient>
        <linearGradient id="dBill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f0d23a" /><stop offset="1" stopColor="#c9a416" /></linearGradient>
      </defs>
      <ellipse className="duck-shadow" cx="108" cy="161" rx="70" ry="5" fill="#000" opacity=".4" />
      {leg(92, 'duck-leg-a')}
      <g className="duck-waddle">
        {/* tail curl */}
        <path d="M34 92 C20 84 12 74 8 66 C22 68 32 76 40 84Z" fill="#23262b" />
        <path d="M30 98 L8 92 C14 104 24 110 36 108Z" fill="#e9e6df" />
        {/* body */}
        <path d="M30 96 C28 70 70 62 112 66 C152 68 174 86 170 108 C166 132 120 140 80 136 C46 132 32 118 30 96Z" fill="url(#dBody)" />
        {/* feather texture */}
        <g stroke="#6f695d" strokeOpacity=".35" strokeWidth="1.2" fill="none" strokeLinecap="round">
          <path d="M52 112 q6 4 12 0 M70 120 q6 4 12 0 M90 124 q6 4 12 0 M110 122 q6 4 12 0 M60 100 q6 4 12 0 M120 112 q6 4 12 0" />
        </g>
        {/* chest */}
        <path d="M138 70 C168 78 178 102 162 122 C150 132 134 126 130 116 C148 104 150 86 138 70Z" fill="url(#dChest)" />
        {/* wing */}
        <g className="duck-wing">
          <path d="M58 94 C88 78 128 88 138 106 C112 122 76 120 58 94Z" fill="#9b9384" stroke="#6f695d" strokeWidth="1.2" />
          <path d="M96 104 C110 98 124 100 134 106 C122 113 108 113 96 104Z" fill="#2a5db0" />
          <path d="M96 104 C110 98 124 100 134 106" stroke="#fff" strokeWidth="2" fill="none" />
          <path d="M70 96 C90 88 110 92 122 102 M66 100 C86 96 104 100 112 108" stroke="#6f695d" strokeOpacity=".5" strokeWidth="1.2" fill="none" />
        </g>
        {/* neck + head */}
        <g className="duck-head">
          <path d="M146 84 C146 62 158 52 168 48 L192 58 C188 74 182 84 176 92 C164 98 152 94 146 84Z" fill="url(#dHead)" />
          <path d="M145 86 C158 94 172 92 178 86 L177 94 C166 100 152 98 144 92Z" fill="#f4f1ea" />
          <circle cx="178" cy="42" r="18" fill="url(#dHead)" />
          <path d="M166 34 C170 26 180 24 188 28" stroke="#6bd199" strokeOpacity=".5" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M190 38 C204 36 216 41 214 48 C208 55 194 54 189 51Z" fill="url(#dBill)" />
          <path d="M190 46 C200 47 208 47 213 47" stroke="#8a6d08" strokeWidth="1.2" fill="none" />
          <circle cx="202" cy="41" r="1.2" fill="#8a6d08" />
          <circle cx="184" cy="37" r="3.4" fill="#0a0d12" />
          <circle cx="185.2" cy="35.8" r="1.1" fill="#fff" />
        </g>
      </g>
      {leg(120, 'duck-leg-b')}
    </svg>
  )
}

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 text-center">
      <p className="font-mono text-xs tracking-widest text-accent">&gt; error 404 — route not found</p>
      <h1 className="mt-4 text-6xl font-bold text-white sm:text-8xl">4<span className="text-accent">0</span>4</h1>
      <p className="mt-4 max-w-md text-lg text-muted">This page wandered off. Even the duck couldn't find it.</p>
      <div className="relative mt-10 h-44 w-full max-w-3xl" aria-hidden="false">
        <div className="duck-walker absolute -bottom-2 left-0"><Duck /></div>
        <div className="absolute bottom-0 left-0 right-0 border-t border-dashed border-line" />
      </div>
      <a href="/" className="mt-10 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-bg transition hover:shadow-[0_0_28px_rgb(44_245_166/0.45)]">
        <ArrowLeft size={18} /> Back to Home
      </a>
    </main>
  )
}
