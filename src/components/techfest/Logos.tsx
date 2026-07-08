export function TechfestLogo({ className = "h-9" }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="Techfest Logo"
      data-logo-placeholder="techfest"
      className={`${className} inline-flex items-center gap-2 px-2 py-1 border border-[color:var(--neon)]/40 rounded-sm`}
      style={{ boxShadow: "0 0 10px rgba(57,255,20,0.25)" }}
    >
      <svg viewBox="0 0 40 40" className="h-full w-auto" fill="none">
        <path d="M4 6h32 M20 6v28 M8 34l12-14 12 14" stroke="#39FF14" strokeWidth="3" strokeLinecap="square"
          style={{ filter: "drop-shadow(0 0 3px #39FF14)" }} />
      </svg>
      <span className="font-display font-black tracking-widest text-[0.95rem] text-neon">TECHFEST</span>
    </div>
  );
}

export function IITBLogo({ className = "h-9" }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="IIT Bombay Logo"
      data-logo-placeholder="iitb"
      className={`${className} inline-flex items-center gap-2`}
    >
      <svg viewBox="0 0 40 40" className="h-full w-auto" fill="none" aria-hidden="true">
        <circle cx="20" cy="20" r="17" stroke="#F2F2F2" strokeWidth="1.5" />
        <circle cx="20" cy="20" r="12" stroke="#F2F2F2" strokeWidth="1" opacity="0.6" />
        <path d="M20 8 L24 20 L20 32 L16 20 Z" fill="#F2F2F2" opacity="0.85" />
        <circle cx="20" cy="20" r="2" fill="#39FF14" />
      </svg>
      <div className="flex flex-col leading-tight">
        <span className="font-heading font-bold text-[0.75rem] tracking-widest text-[color:var(--foreground)]">IIT BOMBAY</span>
        <span className="font-mono-hud text-[0.55rem] text-[color:var(--muted-foreground)]">EST · 1958</span>
      </div>
    </div>
  );
}
