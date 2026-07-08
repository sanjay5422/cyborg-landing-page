import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { TechfestLogo, IITBLogo } from "./Logos";

const NAV = [
  { label: "About", href: "#about" },
  { label: "Events", href: "#events" },
  { label: "Competitions", href: "#events" },
  { label: "Exhibitions", href: "#events" },
  { label: "Speakers", href: "#speakers" },
  { label: "Schedule", href: "#schedule" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-[color:var(--background)]/85 backdrop-blur-md border-b border-[color:var(--neon)]/20" : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 h-16 lg:h-20 flex items-center gap-4">
        {/* co-branding */}
        <Link to="/" className="flex items-center gap-3 shrink-0" aria-label="Techfest, IIT Bombay home">
          <TechfestLogo className="h-9 sm:h-10" />
          <div className="hidden sm:block w-px h-8 bg-[color:var(--neon)]/30" aria-hidden="true" />
          <div className="hidden sm:block">
            <IITBLogo className="h-9" />
          </div>
        </Link>

        {/* nav */}
        <nav className="hidden lg:flex items-center gap-1 ml-auto" aria-label="Primary">
          {NAV.map((n) => (
            <a
              key={n.label}
              href={n.href}
              className="px-3 py-2 font-heading text-sm uppercase tracking-widest text-[color:var(--muted-foreground)] hover:text-neon transition-colors"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <a
          href="#register"
          className="btn-neon btn-neon-hover hidden sm:inline-flex ml-auto lg:ml-2 text-xs px-4 py-2.5"
        >
          Register Now
        </a>

        {/* hamburger */}
        <button
          className="lg:hidden ml-auto p-2 border border-[color:var(--neon)]/40 text-neon"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M6 6l12 12M18 6l-12 12" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {/* mobile panel */}
      {open && (
        <div className="lg:hidden border-t border-[color:var(--neon)]/20 bg-[color:var(--background)]/95 backdrop-blur-md">
          <div className="px-4 py-4 flex flex-col gap-1">
            {NAV.map((n) => (
              <a
                key={n.label}
                href={n.href}
                onClick={() => setOpen(false)}
                className="px-3 py-3 font-heading uppercase tracking-widest text-sm text-[color:var(--foreground)] border-b border-[color:var(--border)]"
              >
                {n.label}
              </a>
            ))}
            <a href="#register" onClick={() => setOpen(false)} className="btn-neon btn-neon-hover mt-3 self-start">
              Register Now
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
