export function HudGraphic({ className = "" }: { className?: string }) {
  return (
    <div className={`relative aspect-square w-full max-w-[560px] mx-auto ${className}`} aria-hidden="true">
      {/* outer ring */}
      <svg viewBox="0 0 400 400" className="absolute inset-0 anim-spin-slow">
        <defs>
          <filter id="glowGreen" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        <circle cx="200" cy="200" r="188" fill="none" stroke="#39FF14" strokeOpacity="0.35" strokeWidth="1" />
        <circle cx="200" cy="200" r="188" fill="none" stroke="#39FF14" strokeWidth="1.5"
          strokeDasharray="6 14 40 14 8 14 60 14" filter="url(#glowGreen)" />
        {/* tick marks */}
        {Array.from({ length: 60 }).map((_, i) => {
          const a = (i * 6 * Math.PI) / 180;
          const r1 = 176, r2 = i % 5 === 0 ? 164 : 170;
          const x1 = 200 + Math.cos(a) * r1;
          const y1 = 200 + Math.sin(a) * r1;
          const x2 = 200 + Math.cos(a) * r2;
          const y2 = 200 + Math.sin(a) * r2;
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#39FF14" strokeOpacity={i % 5 === 0 ? 0.9 : 0.4} strokeWidth="1" />;
        })}
      </svg>

      {/* mid ring reverse */}
      <svg viewBox="0 0 400 400" className="absolute inset-6 anim-spin-rev">
        <circle cx="200" cy="200" r="140" fill="none" stroke="#4FC3F7" strokeOpacity="0.6" strokeWidth="1"
          strokeDasharray="2 6" />
        <circle cx="200" cy="200" r="120" fill="none" stroke="#4FC3F7" strokeOpacity="0.35" strokeWidth="1" />
        <g stroke="#4FC3F7" strokeWidth="2" strokeLinecap="round">
          <line x1="200" y1="40" x2="200" y2="70" />
          <line x1="200" y1="330" x2="200" y2="360" />
          <line x1="40" y1="200" x2="70" y2="200" />
          <line x1="330" y1="200" x2="360" y2="200" />
        </g>
      </svg>

      {/* inner geometry */}
      <svg viewBox="0 0 400 400" className="absolute inset-16 anim-spin-fast">
        <polygon points="200,80 320,200 200,320 80,200" fill="none" stroke="#39FF14" strokeOpacity="0.7" strokeWidth="1.2" />
        <polygon points="200,120 280,200 200,280 120,200" fill="none" stroke="#4FC3F7" strokeOpacity="0.5" strokeWidth="1" />
        <circle cx="200" cy="200" r="60" fill="none" stroke="#39FF14" strokeOpacity="0.9" strokeWidth="1.5" />
      </svg>

      {/* crosshair static */}
      <svg viewBox="0 0 400 400" className="absolute inset-0">
        <g stroke="#39FF14" strokeOpacity="0.25" strokeWidth="1" strokeDasharray="4 6">
          <line x1="0" y1="200" x2="400" y2="200" />
          <line x1="200" y1="0" x2="200" y2="400" />
        </g>
        {/* corner brackets */}
        <g stroke="#39FF14" strokeWidth="2" fill="none">
          <polyline points="20,60 20,20 60,20" />
          <polyline points="340,20 380,20 380,60" />
          <polyline points="380,340 380,380 340,380" />
          <polyline points="60,380 20,380 20,340" />
        </g>
        {/* HUD text labels */}
        <g fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#4FC3F7" opacity="0.85">
          <text x="30" y="42">SYS.ONLINE</text>
          <text x="300" y="42">27.0</text>
          <text x="30" y="370">LAT 19.13°N</text>
          <text x="300" y="370">LON 72.92°E</text>
        </g>
        <g fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#39FF14" opacity="0.7">
          <text x="205" y="115">TARGET</text>
          <text x="205" y="295">LOCKED</text>
        </g>
      </svg>

      {/* pulsing red core */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="relative">
          <div className="h-4 w-4 rounded-full bg-[color:var(--alert)] anim-pulse-dot" />
          <div className="absolute inset-0 h-4 w-4 rounded-full border border-[color:var(--alert)] scale-[3] opacity-40" />
        </div>
      </div>
    </div>
  );
}

export function PulseDivider() {
  return (
    <div className="relative w-full h-6 my-2" aria-hidden="true">
      <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-[color:var(--neon-soft)] to-transparent" />
      <svg viewBox="0 0 800 24" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
        <path
          d="M0 12 L180 12 L200 4 L220 20 L240 8 L260 16 L280 12 L800 12"
          fill="none"
          stroke="#39FF14"
          strokeWidth="1.5"
          strokeLinecap="round"
          className="anim-ecg"
          style={{ filter: "drop-shadow(0 0 4px #39FF14)" }}
        />
      </svg>
    </div>
  );
}
