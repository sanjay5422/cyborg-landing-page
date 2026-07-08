import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/techfest/Navbar";
import { HudGraphic, PulseDivider } from "@/components/techfest/HudGraphic";
import { Countdown } from "@/components/techfest/Countdown";
import { TechfestLogo, IITBLogo } from "@/components/techfest/Logos";

export const Route = createFileRoute("/")({
  component: Index,
});

const STATS = [
  { v: "180K+", l: "Footfall" },
  { v: "2500+", l: "Colleges" },
  { v: "27+", l: "Years" },
  { v: "20+", l: "Countries" },
];

const EVENTS = [
  {
    name: "Robowars",
    tag: "COMBAT",
    desc: "Armored bots clash in a caged arena. Last machine standing takes the crown.",
    icon: (
      <path d="M6 10h4v-3h4v3h4v10h-12z M9 14h2 M13 14h2" />
    ),
  },
  {
    name: "Drone Challenge",
    tag: "AERIAL",
    desc: "Pilot autonomous and manual drones through precision obstacle circuits.",
    icon: <path d="M4 6l4 4M20 6l-4 4M4 18l4-4M20 18l-4-4M9 12h6M12 9v6" />,
  },
  {
    name: "AUV Challenge",
    tag: "SUBSURFACE",
    desc: "Underwater autonomous vehicles navigate depth, currents, and mission tasks.",
    icon: <path d="M3 12h4l3-4h4l3 4h4 M3 16h18 M8 12v2 M16 12v2" />,
  },
  {
    name: "Coding Championships",
    tag: "ALGORITHMIC",
    desc: "Algorithmic battle royale. Fastest, cleanest, most elegant solution wins.",
    icon: <path d="M8 8l-4 4 4 4 M16 8l4 4-4 4 M14 6l-4 12" />,
  },
  {
    name: "Esports Arena",
    tag: "COMPETITIVE",
    desc: "Multi-title tournament stage — FPS, MOBA, and strategy on the main deck.",
    icon: <path d="M4 10h16v6h-16z M8 13h2 M9 12v2 M14 13h1 M16 13h1 M15 12v2 M17 12v2" />,
  },
  {
    name: "International Exhibition",
    tag: "SHOWCASE",
    desc: "Cutting-edge tech from research labs, startups, and defense partners worldwide.",
    icon: <path d="M4 4h16v14h-16z M4 18l4 3 M20 18l-4 3 M8 8h8 M8 12h5" />,
  },
];

const SPEAKERS = [
  { name: "Dr. Aria Vance", role: "AI Research Lead · DeepMind", tag: "AI" },
  { name: "Cmdr. R. Kulkarni", role: "Former ISRO Mission Director", tag: "SPACE" },
  { name: "Prof. Kenji Sato", role: "Quantum Systems · MIT", tag: "QUANTUM" },
  { name: "Elena Marchetti", role: "CTO · Applied Robotics", tag: "ROBOTICS" },
  { name: "Air Marshal (Retd) V. Rao", role: "Defence Aerospace Strategy", tag: "DEFENSE" },
  { name: "Dr. Nadia Osei", role: "Neuroengineering · ETH Zürich", tag: "NEURO" },
];

const SCHEDULE = [
  {
    day: "DAY 01",
    date: "27 DEC",
    theme: "Ignition",
    current: false,
    items: [
      { t: "10:00", label: "Opening Ceremony · Main Deck", type: "keynote" },
      { t: "12:30", label: "Robowars — Qualifiers", type: "comp" },
      { t: "15:00", label: "Lecture: The Cyborg Frontier", type: "talk" },
      { t: "19:00", label: "Drone Light Show", type: "show" },
    ],
  },
  {
    day: "DAY 02",
    date: "28 DEC",
    theme: "Convergence",
    current: true,
    items: [
      { t: "09:30", label: "AUV Challenge · Finals", type: "comp" },
      { t: "12:00", label: "International Exhibition Opens", type: "show" },
      { t: "16:00", label: "Panel: Human × Machine", type: "talk" },
      { t: "21:00", label: "Esports Grand Finals", type: "comp" },
    ],
  },
  {
    day: "DAY 03",
    date: "29 DEC",
    theme: "Ascension",
    current: false,
    items: [
      { t: "10:00", label: "Robowars — Grand Final", type: "comp" },
      { t: "13:00", label: "Keynote: Beyond Earth", type: "keynote" },
      { t: "17:00", label: "Award Ceremony", type: "keynote" },
      { t: "20:00", label: "Closing Concert", type: "show" },
    ],
  },
];

function Index() {
  const eventDate = new Date();
  eventDate.setDate(eventDate.getDate() + 45);
  eventDate.setHours(10, 0, 0, 0);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main id="main">
        {/* HERO */}
        <section
          id="hero"
          className="relative pt-28 lg:pt-36 pb-20 overflow-hidden"
          aria-labelledby="hero-heading"
        >
          {/* backgrounds */}
          <div className="absolute inset-0 hud-grid-bg opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" aria-hidden="true" />
          <div className="absolute inset-0 scanlines opacity-40" aria-hidden="true" />
          <div className="absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full bg-[color:var(--neon)]/10 blur-[120px]" aria-hidden="true" />
          <div className="absolute -bottom-40 -right-40 w-[520px] h-[520px] rounded-full bg-[color:var(--cyan)]/10 blur-[120px]" aria-hidden="true" />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 grid lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-12 items-center">
            <div className="anim-flicker">
              {/* eyebrow */}
              <div className="inline-flex items-center gap-3 border border-[color:var(--neon)]/30 bg-[color:var(--panel)]/70 px-3 py-1.5 font-mono-hud text-[0.7rem] tracking-[0.28em] uppercase">
                <span className="relative inline-flex">
                  <span className="h-2 w-2 rounded-full bg-[color:var(--alert)] anim-pulse-dot" aria-hidden="true" />
                </span>
                <span className="text-alert-glow">SYSTEM ONLINE</span>
                <span className="w-px h-3 bg-[color:var(--border)]" />
                <span className="text-cyan-glow">27–29 DEC · IIT BOMBAY</span>
              </div>

              <h1
                id="hero-heading"
                className="mt-6 font-display font-black leading-[0.95] text-[clamp(2.4rem,6vw,4.8rem)] uppercase"
              >
                Where <span className="text-neon">Human Ingenuity</span>
                <br />
                Meets <span className="text-neon">Machine Precision</span>
              </h1>

              <p className="mt-5 max-w-xl text-[color:var(--muted-foreground)] text-base sm:text-lg leading-relaxed">
                Techfest — Asia's largest science and technology festival, hosted at{" "}
                <span className="text-[color:var(--foreground)]">IIT Bombay</span>. Three days of combat robotics,
                autonomous machines, world-class lectures and international exhibitions.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a href="#register" className="btn-neon btn-neon-hover">
                  Register Now
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
                <a href="#events" className="btn-outline-cyan btn-outline-cyan-hover">Explore Events</a>
              </div>

              {/* stats row */}
              <dl className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-2xl">
                {STATS.map((s) => (
                  <div key={s.l} className="border-l-2 border-[color:var(--neon)]/60 pl-3">
                    <dt className="font-mono-hud text-[0.65rem] tracking-[0.25em] text-[color:var(--muted-foreground)] uppercase">
                      {s.l}
                    </dt>
                    <dd className="font-display font-bold text-2xl sm:text-3xl text-neon tabular-nums mt-1">
                      {s.v}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* HUD graphic */}
            <div className="relative">
              <HudGraphic />
            </div>
          </div>
        </section>

        <PulseDivider />

        {/* ABOUT */}
        <section id="about" className="py-20 lg:py-28 relative" aria-labelledby="about-heading">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 grid lg:grid-cols-[1fr_1.2fr] gap-10 lg:gap-16">
            <div>
              <span className="font-mono-hud text-xs tracking-[0.3em] text-cyan-glow">// 01 · MANIFESTO</span>
              <h2 id="about-heading" className="mt-3 font-display font-bold text-3xl sm:text-5xl uppercase leading-tight">
                A <span className="text-neon">Platform</span> Where Ideas Take Machine Form
              </h2>
              <div className="mt-6 h-px w-24 bg-[color:var(--neon)]/70" style={{ boxShadow: "0 0 10px #39FF14" }} />
            </div>
            <div className="space-y-6 text-[color:var(--muted-foreground)] text-base sm:text-lg leading-relaxed">
              <p>
                For twenty-seven years, Techfest has convened the sharpest minds in engineering, science and
                design at IIT Bombay. It is a proving ground — where student inventors, industry veterans and
                curious visitors stand in the same arena as the machines they build.
              </p>
              <p>
                We believe technology only matters when it is human at heart. Every competition, exhibition and
                lecture on this campus exists to push that fusion further — <span className="text-[color:var(--foreground)]">ingenuity, wired to precision.</span>
              </p>
              <div className="grid grid-cols-3 gap-4 pt-4">
                {[
                  ["EST", "1998"],
                  ["EDITION", "28th"],
                  ["HOST", "IIT-B"],
                ].map(([k, v]) => (
                  <div key={k} className="border border-[color:var(--border)] bg-[color:var(--panel)] p-4">
                    <div className="font-mono-hud text-[0.65rem] tracking-widest text-[color:var(--muted-foreground)]">{k}</div>
                    <div className="font-display font-bold text-xl text-neon mt-1">{v}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <PulseDivider />

        {/* EVENTS */}
        <section id="events" className="py-20 lg:py-28" aria-labelledby="events-heading">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
              <div>
                <span className="font-mono-hud text-xs tracking-[0.3em] text-cyan-glow">// 02 · COMPETITIONS</span>
                <h2 id="events-heading" className="mt-3 font-display font-bold text-3xl sm:text-5xl uppercase">
                  The <span className="text-neon">Arenas</span>
                </h2>
              </div>
              <p className="max-w-md text-[color:var(--muted-foreground)]">
                Six flagship formats. Thousands of teams. One campus turned into a machine coliseum.
              </p>
            </div>

            <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {EVENTS.map((e, i) => (
                <li
                  key={e.name}
                  className="group relative bg-[color:var(--panel)] border border-[color:var(--border)] p-6 transition-all duration-300 hover:border-[color:var(--neon)] hover:-translate-y-1"
                  style={{ boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.02)" }}
                >
                  <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ boxShadow: "0 0 24px rgba(57,255,20,0.4), inset 0 0 24px rgba(57,255,20,0.08)" }} aria-hidden="true" />
                  <div className="flex items-start justify-between">
                    <div className="w-11 h-11 border border-[color:var(--neon)]/50 grid place-items-center text-neon"
                      style={{ boxShadow: "0 0 12px rgba(57,255,20,0.25)" }}>
                      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" strokeLinejoin="miter">
                        {e.icon}
                      </svg>
                    </div>
                    <span className="font-mono-hud text-[0.6rem] tracking-[0.25em] text-cyan-glow">
                      #{String(i + 1).padStart(2, "0")} · {e.tag}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display font-bold text-xl uppercase tracking-wide">{e.name}</h3>
                  <p className="mt-2 text-sm text-[color:var(--muted-foreground)] leading-relaxed">{e.desc}</p>
                  <div className="mt-5 flex items-center justify-between font-mono-hud text-[0.7rem] tracking-widest">
                    <span className="text-[color:var(--muted-foreground)]">STATUS: <span className="text-neon">OPEN</span></span>
                    <span className="text-neon group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <PulseDivider />

        {/* SPEAKERS */}
        <section id="speakers" className="py-20 lg:py-28" aria-labelledby="speakers-heading">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-10 max-w-2xl">
              <span className="font-mono-hud text-xs tracking-[0.3em] text-cyan-glow">// 03 · LECTURE SERIES</span>
              <h2 id="speakers-heading" className="mt-3 font-display font-bold text-3xl sm:text-5xl uppercase">
                Signals from <span className="text-neon">The Frontier</span>
              </h2>
              <p className="mt-4 text-[color:var(--muted-foreground)]">
                Past editions have featured Nobel Laureates, ISRO mission directors, defense strategists and the
                architects of modern AI. This year continues the tradition.
              </p>
            </div>

            <div className="-mx-4 sm:-mx-6 px-4 sm:px-6 overflow-x-auto pb-4">
              <ul className="flex gap-5 min-w-max lg:min-w-0 lg:grid lg:grid-cols-3 xl:grid-cols-6">
                {SPEAKERS.map((s) => (
                  <li key={s.name} className="w-64 lg:w-auto shrink-0 bg-[color:var(--panel)] border border-[color:var(--border)] p-5 hover:border-[color:var(--cyan)] transition-colors">
                    {/* avatar frame */}
                    <div className="relative aspect-square border border-[color:var(--neon)]/30 mb-4 overflow-hidden bg-gradient-to-br from-[color:var(--neon)]/10 via-transparent to-[color:var(--cyan)]/10">
                      <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full" aria-hidden="true">
                        <circle cx="50" cy="40" r="14" fill="none" stroke="#39FF14" strokeWidth="1.2" opacity="0.7" />
                        <path d="M22 88 Q50 60 78 88" fill="none" stroke="#39FF14" strokeWidth="1.2" opacity="0.7" />
                        <g stroke="#4FC3F7" strokeWidth="0.6" opacity="0.5">
                          <line x1="10" y1="20" x2="30" y2="20" />
                          <line x1="70" y1="20" x2="90" y2="20" />
                          <line x1="10" y1="80" x2="20" y2="80" />
                        </g>
                        <text x="8" y="12" fontFamily="JetBrains Mono, monospace" fontSize="6" fill="#4FC3F7" opacity="0.7">ID.{s.tag}</text>
                      </svg>
                    </div>
                    <div className="font-mono-hud text-[0.6rem] tracking-widest text-cyan-glow">{s.tag}</div>
                    <h3 className="mt-1 font-heading font-bold text-lg leading-tight">{s.name}</h3>
                    <p className="mt-1 text-sm text-[color:var(--muted-foreground)]">{s.role}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <PulseDivider />

        {/* SCHEDULE */}
        <section id="schedule" className="py-20 lg:py-28 relative" aria-labelledby="schedule-heading">
          <div className="absolute inset-0 hud-grid-bg opacity-30" aria-hidden="true" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-10 max-w-2xl">
              <span className="font-mono-hud text-xs tracking-[0.3em] text-cyan-glow">// 04 · TIMELINE</span>
              <h2 id="schedule-heading" className="mt-3 font-display font-bold text-3xl sm:text-5xl uppercase">
                Three Days · <span className="text-neon">One Directive</span>
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-5">
              {SCHEDULE.map((d) => (
                <div
                  key={d.day}
                  className={`bg-[color:var(--panel)] border p-6 relative ${
                    d.current ? "border-[color:var(--alert)]" : "border-[color:var(--border)]"
                  }`}
                  style={d.current ? { boxShadow: "0 0 20px rgba(255,30,60,0.35)" } : undefined}
                >
                  {d.current && (
                    <div className="absolute -top-3 left-4 flex items-center gap-2 bg-[color:var(--background)] px-2 py-1 border border-[color:var(--alert)]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--alert)] anim-pulse-dot" />
                      <span className="font-mono-hud text-[0.6rem] tracking-widest text-alert-glow">LIVE NOW</span>
                    </div>
                  )}
                  <div className="flex items-baseline justify-between">
                    <div className="font-display font-black text-2xl text-neon">{d.day}</div>
                    <div className="font-mono-hud text-xs text-cyan-glow">{d.date}</div>
                  </div>
                  <div className="font-heading uppercase tracking-widest text-sm mt-1 text-[color:var(--muted-foreground)]">
                    {d.theme}
                  </div>
                  <div className="mt-5 h-px bg-[color:var(--border)]" />
                  <ul className="mt-4 space-y-4">
                    {d.items.map((it) => (
                      <li key={it.t + it.label} className="flex gap-3 items-start">
                        <span className="font-mono-hud text-xs text-neon shrink-0 pt-0.5 w-12">{it.t}</span>
                        <span className="text-sm text-[color:var(--foreground)]">{it.label}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* STATS STRIP */}
        <section className="relative border-y border-[color:var(--neon)]/30 bg-black py-10" aria-label="Techfest by the numbers">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4">
            {STATS.map((s, i) => (
              <div
                key={s.l}
                className={`px-4 py-4 text-center ${
                  i > 0 ? "md:border-l" : ""
                } ${i % 2 === 1 ? "border-l md:border-l" : ""} ${i >= 2 ? "border-t md:border-t-0" : ""} border-[color:var(--cyan)]/30`}
              >
                <div className="font-mono-hud font-bold text-4xl sm:text-5xl text-neon tabular-nums"
                  style={{ textShadow: "0 0 12px rgba(57,255,20,0.6)" }}>
                  {s.v}
                </div>
                <div className="font-mono-hud text-[0.7rem] tracking-[0.3em] mt-2 text-[color:var(--muted-foreground)] uppercase">
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </section>

        <PulseDivider />

        {/* REGISTER CTA */}
        <section id="register" className="py-20 lg:py-28" aria-labelledby="register-heading">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div
              className="relative panel-glow bg-[color:var(--panel)] p-8 sm:p-14 text-center anim-pulse-neon"
              style={{
                clipPath: "polygon(24px 0, 100% 0, 100% calc(100% - 24px), calc(100% - 24px) 100%, 0 100%, 0 24px)",
              }}
            >
              <div className="font-mono-hud text-[0.7rem] tracking-[0.3em] text-cyan-glow">// FINAL BOARDING CALL</div>
              <h2 id="register-heading" className="mt-4 font-display font-black text-3xl sm:text-5xl uppercase leading-tight">
                Lock In <span className="text-neon">Your Slot</span>
              </h2>
              <p className="mt-4 text-[color:var(--muted-foreground)] max-w-xl mx-auto">
                Registrations close 72 hours before opening ceremony. Secure your delegate pass to all
                competitions, exhibitions and the lecture series.
              </p>

              <div className="mt-8">
                <Countdown target={eventDate} />
              </div>

              <div className="mt-10 flex flex-wrap gap-4 justify-center">
                <a href="#" className="btn-neon btn-neon-hover">
                  Register Now
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
                <a href="#events" className="btn-outline-cyan btn-outline-cyan-hover">View Full Program</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-[color:var(--neon)]/20 bg-[color:var(--panel)]/40 mt-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-14 grid md:grid-cols-[1.4fr_1fr_1fr_1fr] gap-10">
          <div>
            <div className="flex items-center gap-3 flex-wrap">
              <div className="grayscale opacity-90"><TechfestLogo /></div>
              <div className="w-px h-8 bg-[color:var(--border)]" />
              <div className="grayscale opacity-80"><IITBLogo /></div>
            </div>
            <p className="mt-5 text-sm text-[color:var(--muted-foreground)] max-w-xs leading-relaxed">
              Techfest, IIT Bombay — Asia's largest science and technology festival. Building the future,
              one machine at a time.
            </p>
          </div>

          {[
            { h: "Events", items: ["Competitions", "Exhibitions", "Lecture Series", "Workshops"] },
            { h: "About", items: ["Manifesto", "History", "Team", "Sponsors"] },
            { h: "Contact", items: ["Press", "Partnerships", "Careers", "Support"] },
          ].map((col) => (
            <div key={col.h}>
              <div className="font-mono-hud text-[0.7rem] tracking-[0.3em] text-cyan-glow uppercase">{col.h}</div>
              <ul className="mt-4 space-y-2">
                {col.items.map((i) => (
                  <li key={i}>
                    <a href="#" className="text-sm text-[color:var(--muted-foreground)] hover:text-neon transition-colors">
                      {i}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-[color:var(--border)]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono-hud text-[0.7rem] tracking-widest text-[color:var(--muted-foreground)]">
            <span>© {new Date().getFullYear()} TECHFEST · IIT BOMBAY · ALL SYSTEMS OPERATIONAL</span>
            <div className="flex gap-4">
              {["IG", "X", "YT", "LI"].map((s) => (
                <a key={s} href="#" aria-label={s}
                  className="w-8 h-8 grid place-items-center border border-[color:var(--border)] hover:border-[color:var(--neon)] hover:text-neon transition-colors">
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
