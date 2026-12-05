import { CHAPTERS } from "@/lib/chapters";

type Props = { activeId: string; onSelect: (id: string) => void };

// Orchestra seating as a star map: each family is an arc around the podium.
const ARCS = [
  { id: "archi", r: 70, c: "var(--velvet-glow)" },
  { id: "legni", r: 115, c: "var(--leaf)" },
  { id: "ottoni", r: 155, c: "var(--brass)" },
  { id: "percussioni", r: 192, c: "var(--ember)" },
];

export function Constellation({ activeId, onSelect }: Props) {
  return (
    <svg viewBox="0 0 440 240" className="h-auto w-full" role="group" aria-label="Costellazione degli strumenti">
      {ARCS.map((arc) => {
        const ch = CHAPTERS.find((c) => c.id === arc.id);
        if (!ch) return null;
        const n = ch.instruments.length;
        const pts = ch.instruments.map((name, i) => {
          const a = Math.PI * (0.15 + (0.7 * i) / Math.max(1, n - 1));
          return { name, x: 220 - Math.cos(a) * arc.r, y: 225 - Math.sin(a) * arc.r };
        });
        const active = activeId === arc.id;
        return (
          <g
            key={arc.id}
            role="button"
            tabIndex={0}
            aria-label={`Vai al capitolo ${ch.title}`}
            aria-pressed={active}
            className="constellation-group cursor-pointer outline-hidden"
            onClick={() => onSelect(arc.id)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelect(arc.id);
              }
            }}
            opacity={active ? 1 : 0.65}
          >
            <polyline points={pts.map((p) => `${p.x},${p.y}`).join(" ")} fill="none" stroke={arc.c} strokeWidth="1.2" strokeDasharray="3 4" />
            {pts.map((p, i) => (
              <g key={p.name}>
                <circle cx={p.x} cy={p.y} r={active ? 7 : 5} fill={arc.c} className="star-twinkle" style={{ animationDelay: `${i * 0.4}s` }} />
                <text x={p.x} y={p.y - 11} textAnchor="middle" fontSize="10" fill="var(--cream)">{p.name}</text>
              </g>
            ))}
          </g>
        );
      })}
      <g
        role="button"
        tabIndex={0}
        aria-label="Vai al capitolo Il direttore"
        className="cursor-pointer outline-hidden constellation-group"
        onClick={() => onSelect("direttore")}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelect("direttore");
          }
        }}
      >
        <circle cx="220" cy="225" r={activeId === "direttore" ? 11 : 8} fill="var(--gold)" className="star-twinkle" />
        <text x="220" y="208" textAnchor="middle" fontSize="11" fill="var(--gold)">Direttore</text>
      </g>
    </svg>
  );
}
