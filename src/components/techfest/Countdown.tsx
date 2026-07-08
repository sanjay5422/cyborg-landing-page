import { useEffect, useState } from "react";

export function Countdown({ target }: { target: Date }) {
  const [now, setNow] = useState<number>(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const diff = Math.max(0, target.getTime() - now);
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  const cells: [string, number][] = [
    ["DAYS", d],
    ["HRS", h],
    ["MIN", m],
    ["SEC", s],
  ];
  return (
    <div className="flex gap-3 sm:gap-5 flex-wrap justify-center">
      {cells.map(([label, v]) => (
        <div key={label} className="flex flex-col items-center min-w-[64px]">
          <span className="font-mono-hud text-3xl sm:text-5xl font-bold text-alert-glow tabular-nums">
            {String(v).padStart(2, "0")}
          </span>
          <span className="font-mono-hud text-[0.65rem] tracking-[0.25em] text-[color:var(--muted-foreground)] mt-1">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}
