// Original animated SVG scenes. Animations live in styles.css (.anim-*), paused via [data-paused].
type P = { paused: boolean };

function Face({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r="26" fill="var(--skin)" />
      <circle cx={x - 9} cy={y - 4} r="3" fill="var(--ink)" />
      <circle cx={x + 9} cy={y - 4} r="3" fill="var(--ink)" />
      <circle cx={x - 15} cy={y + 6} r="4" fill="var(--blush)" opacity=".7" />
      <circle cx={x + 15} cy={y + 6} r="4" fill="var(--blush)" opacity=".7" />
      <path d={`M${x - 9} ${y + 8} Q${x} ${y + 17} ${x + 9} ${y + 8}`} stroke="var(--ink)" strokeWidth="3" fill="none" strokeLinecap="round" />
    </g>
  );
}

function Stage({ children, label, paused }: { children: React.ReactNode; label: string } & P) {
  return (
    <svg viewBox="0 0 640 360" role="img" aria-label={label} data-paused={paused} className="scene h-full w-full">
      <defs>
        <radialGradient id="spot" cx="50%" cy="10%" r="80%">
          <stop offset="0" stopColor="var(--gold)" stopOpacity=".35" />
          <stop offset="1" stopColor="var(--gold)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="640" height="360" fill="var(--stage)" />
      <rect width="640" height="360" fill="url(#spot)" />
      <path d="M0 0 H90 Q70 180 100 360 H0Z M640 0 H550 Q570 180 540 360 H640Z" fill="var(--velvet)" />
      <path d="M0 0 H640 V36 Q320 70 0 36Z" fill="var(--velvet-deep)" />
      <rect y="300" width="640" height="60" fill="var(--floor)" />
      {children}
    </svg>
  );
}

export function PercussionScene({ paused }: P) {
  return (
    <Stage label="Un percussionista sorridente suona timpani, tamburo, piatti e triangolo" paused={paused}>
      {/* percussionist */}
      <g className="anim-bob">
        <rect x="290" y="150" width="60" height="90" rx="24" fill="var(--velvet-deep)" />
        <path d="M305 150 L320 172 L335 150" fill="var(--cream)" />
        <Face x={320} y={118} />
        <path d="M296 104 Q320 76 344 104" fill="var(--ink)" />
      </g>
      <g className="anim-arm-l" style={{ transformOrigin: "298px 170px" }}>
        <path d="M298 170 L240 200" stroke="var(--velvet-deep)" strokeWidth="14" strokeLinecap="round" />
        <line x1="240" y1="200" x2="205" y2="228" stroke="var(--cream)" strokeWidth="4" strokeLinecap="round" />
        <circle cx="205" cy="228" r="7" fill="var(--cream)" />
      </g>
      <g className="anim-arm-r" style={{ transformOrigin: "342px 170px" }}>
        <path d="M342 170 L400 200" stroke="var(--velvet-deep)" strokeWidth="14" strokeLinecap="round" />
        <line x1="400" y1="200" x2="435" y2="228" stroke="var(--cream)" strokeWidth="4" strokeLinecap="round" />
        <circle cx="435" cy="228" r="7" fill="var(--cream)" />
      </g>
      {/* timpani */}
      {[190, 450].map((cx, i) => (
        <g key={cx} className={i ? "anim-thump-b" : "anim-thump"} style={{ transformOrigin: `${cx}px 240px` }}>
          <ellipse cx={cx} cy="240" rx="62" ry="14" fill="var(--cream)" />
          <path d={`M${cx - 62} 240 Q${cx} 330 ${cx + 62} 240`} fill="var(--copper)" />
          <line x1={cx - 30} y1="285" x2={cx - 40} y2="305" stroke="var(--gold)" strokeWidth="5" />
          <line x1={cx + 30} y1="285" x2={cx + 40} y2="305" stroke="var(--gold)" strokeWidth="5" />
        </g>
      ))}
      {/* snare */}
      <g className="anim-thump" style={{ transformOrigin: "320px 270px" }}>
        <rect x="290" y="262" width="60" height="28" rx="6" fill="var(--velvet)" />
        <ellipse cx="320" cy="262" rx="30" ry="7" fill="var(--cream)" />
        <path d="M292 268 L348 286 M348 268 L292 286" stroke="var(--gold)" strokeWidth="2" />
      </g>
      {/* cymbals */}
      <g className="anim-crash" style={{ transformOrigin: "120px 120px" }}>
        <ellipse cx="120" cy="110" rx="40" ry="9" fill="var(--gold)" />
        <line x1="120" y1="119" x2="120" y2="300" stroke="var(--cream)" strokeWidth="4" />
      </g>
      {/* triangle */}
      <g className="anim-swing" style={{ transformOrigin: "520px 80px" }}>
        <line x1="520" y1="60" x2="520" y2="90" stroke="var(--cream)" strokeWidth="2" />
        <path d="M520 90 L550 145 L490 145Z" fill="none" stroke="var(--gold)" strokeWidth="5" strokeLinejoin="round" />
      </g>
      <g className="anim-sparkle" fill="var(--gold)">
        <path d="M560 110 l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" />
        <path d="M80 70 l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" />
      </g>
      <Notes paused={paused} />
    </Stage>
  );
}

export function BrassScene({ paused }: P) {
  const players = [
    { x: 150, inst: "tromba" },
    { x: 260, inst: "corno" },
    { x: 380, inst: "trombone" },
    { x: 500, inst: "tuba" },
  ];
  return (
    <Stage label="Quattro musicisti sorridenti suonano tromba, corno, trombone e tuba" paused={paused}>
      {players.map((p, i) => (
        <g key={p.inst} className="anim-bob" style={{ animationDelay: `${i * 0.18}s` }}>
          <rect x={p.x - 30} y="190" width="60" height="100" rx="24" fill={i % 2 ? "var(--velvet)" : "var(--velvet-deep)"} />
          <Face x={p.x} y={160} />
          <path d={`M${p.x - 24} 146 Q${p.x} 118 ${p.x + 24} 146`} fill="var(--ink)" />
          {p.inst === "tromba" && (
            <g className="anim-tilt" style={{ transformOrigin: `${p.x}px 172px` }}>
              <rect x={p.x + 8} y="168" width="70" height="9" rx="4" fill="var(--gold)" />
              <path d={`M${p.x + 78} 172 l26 -16 v32z`} fill="var(--gold)" />
              <rect x={p.x + 34} y="158" width="5" height="12" fill="var(--brass)" />
              <rect x={p.x + 44} y="158" width="5" height="12" fill="var(--brass)" />
            </g>
          )}
          {p.inst === "corno" && (
            <g className="anim-tilt" style={{ transformOrigin: `${p.x}px 220px` }}>
              <circle cx={p.x + 20} cy="225" r="26" fill="none" stroke="var(--gold)" strokeWidth="8" />
              <path d={`M${p.x + 40} 240 q30 10 34 40 l-30 0z`} fill="var(--gold)" />
            </g>
          )}
          {p.inst === "trombone" && (
            <g>
              <rect x={p.x + 8} y="168" width="50" height="8" rx="4" fill="var(--gold)" />
              <path d={`M${p.x + 58} 172 l24 -15 v30z`} fill="var(--gold)" />
              <g className="anim-slide">
                <rect x={p.x + 10} y="184" width="70" height="7" rx="3" fill="var(--brass)" />
              </g>
            </g>
          )}
          {p.inst === "tuba" && (
            <g className="anim-tilt" style={{ transformOrigin: `${p.x}px 240px` }}>
              <rect x={p.x - 6} y="180" width="34" height="90" rx="17" fill="var(--gold)" />
              <ellipse cx={p.x + 11} cy="178" rx="30" ry="10" fill="var(--brass)" />
            </g>
          )}
        </g>
      ))}
      <Notes paused={paused} />
    </Stage>
  );
}

export function ConductorScene({ paused }: P) {
  return (
    <Stage label="Il direttore sul podio con la bacchetta e la spalla al primo leggio" paused={paused}>
      <rect x="270" y="250" width="100" height="50" rx="8" fill="var(--gold)" opacity=".8" />
      <g className="anim-bob">
        <rect x="290" y="170" width="60" height="85" rx="22" fill="var(--ink)" />
        <path d="M308 170 L320 190 L332 170" fill="var(--cream)" />
        <Face x={320} y={138} />
        <path d="M296 126 Q320 98 344 126" fill="var(--cream)" opacity=".9" />
      </g>
      <g className="anim-baton" style={{ transformOrigin: "345px 190px" }}>
        <path d="M345 190 L390 150" stroke="var(--ink)" strokeWidth="13" strokeLinecap="round" />
        <line x1="390" y1="150" x2="450" y2="100" stroke="var(--cream)" strokeWidth="3" strokeLinecap="round" />
      </g>
      <path className="anim-trace" d="M440 90 Q480 60 470 120 Q450 150 420 110" fill="none" stroke="var(--gold)" strokeWidth="2" strokeDasharray="4 6" />
      {/* concertmaster */}
      <g className="anim-bob" style={{ animationDelay: ".4s" }}>
        <rect x="150" y="215" width="54" height="80" rx="20" fill="var(--velvet)" />
        <Face x={177} y={188} />
        <g className="anim-tilt" style={{ transformOrigin: "177px 210px" }}>
          <ellipse cx="205" cy="210" rx="20" ry="11" fill="var(--copper)" transform="rotate(-20 205 210)" />
          <line x1="170" y1="190" x2="250" y2="232" stroke="var(--cream)" strokeWidth="2.5" />
        </g>
      </g>
      <text x="177" y="330" textAnchor="middle" fill="var(--cream)" fontSize="16" fontFamily="var(--font-display)">la spalla</text>
      <text x="320" y="330" textAnchor="middle" fill="var(--cream)" fontSize="16" fontFamily="var(--font-display)">il direttore</text>
      <Notes paused={paused} />
    </Stage>
  );
}

export function TuttiScene({ paused }: P) {
  const rows = [
    { y: 270, n: 9, c: "var(--velvet)", r: 300 },
    { y: 215, n: 7, c: "var(--leaf)", r: 220 },
    { y: 165, n: 5, c: "var(--brass)", r: 150 },
    { y: 120, n: 3, c: "var(--ember)", r: 90 },
  ];
  return (
    <Stage label="Tutta l'orchestra suona insieme davanti al direttore" paused={paused}>
      {rows.map((row, ri) =>
        Array.from({ length: row.n }, (_, i) => {
          const x = 320 - row.r + (i * (row.r * 2)) / Math.max(1, row.n - 1);
          return (
            <g key={`${ri}-${i}`} className="anim-bob" style={{ animationDelay: `${(i + ri) * 0.12}s` }}>
              <circle cx={x} cy={row.y - 18} r="12" fill="var(--skin)" />
              <rect x={x - 13} y={row.y - 6} width="26" height="30" rx="10" fill={row.c} />
            </g>
          );
        }),
      )}
      <g className="anim-baton" style={{ transformOrigin: "320px 320px" }}>
        <line x1="320" y1="320" x2="345" y2="285" stroke="var(--cream)" strokeWidth="3" strokeLinecap="round" />
      </g>
      <Notes paused={paused} />
    </Stage>
  );
}

function Notes(_: P) {
  return (
    <g fill="var(--gold)" fontSize="28" fontFamily="serif">
      {["♪", "♫", "♩", "♬"].map((n, i) => (
        <text key={i} x={140 + i * 120} y="90" className="anim-note" style={{ animationDelay: `${i * 0.7}s` }}>
          {n}
        </text>
      ))}
    </g>
  );
}
