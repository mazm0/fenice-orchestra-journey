import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { CHAPTERS, SOUND_BED, type Chapter } from "@/lib/chapters";
import { BrassScene, ConductorScene, PercussionScene, TuttiScene } from "@/components/fenice/Illustrations";
import { Constellation } from "@/components/fenice/Constellation";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dentro l'orchestra — La Fenice" },
      { name: "description", content: "Visita guidata interattiva all'orchestra sinfonica dentro il Teatro La Fenice di Venezia." },
      { property: "og:title", content: "Dentro l'orchestra — La Fenice" },
      { property: "og:description", content: "Archi e spalla, legni, ottoni, percussioni e direttore: scopri l'orchestra alla Fenice." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [index, setIndex] = useState(0);
  const [visited, setVisited] = useState<Set<string>>(() => new Set(["teatro"]));
  const [playing, setPlaying] = useState(false);
  const [line, setLine] = useState(0);
  const [drawer, setDrawer] = useState(false);
  const mediaRef = useRef<HTMLVideoElement | null>(null);
  const narrRef = useRef<HTMLAudioElement | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const playerRef = useRef<HTMLElement | null>(null);

  const chapter = CHAPTERS[index] ?? CHAPTERS[0]!;
  const progress = Math.round((visited.size / CHAPTERS.length) * 100);

  const go = (i: number, scroll = false) => {
    const next = Math.max(0, Math.min(CHAPTERS.length - 1, i));
    const target = CHAPTERS[next];
    if (!target) return;
    mediaRef.current?.pause();
    narrRef.current?.pause();
    setPlaying(false);
    setLine(0);
    setIndex(next);
    setVisited((v) => new Set(v).add(target.id));
    if (scroll) playerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const togglePlay = () => {
    const el = narrRef.current ?? mediaRef.current;
    if (el) {
      if (el.paused) void el.play().catch(() => setPlaying(false));
      else el.pause();
    } else {
      setPlaying((p) => !p);
    }
  };

  // Advance the subtitle line while "playing" an illustrated chapter without narration.
  useEffect(() => {
    if (!playing || chapter.narrationUrl) return;
    const t = setInterval(() => setLine((l) => (l + 1) % chapter.script.length), 6000);
    return () => clearInterval(t);
  }, [playing, chapter]);

  const onTabKey = (e: React.KeyboardEvent, i: number) => {
    let n: number | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") n = (i + 1) % CHAPTERS.length;
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") n = (i - 1 + CHAPTERS.length) % CHAPTERS.length;
    if (e.key === "Home") n = 0;
    if (e.key === "End") n = CHAPTERS.length - 1;
    if (n !== null) {
      e.preventDefault();
      go(n);
      tabRefs.current[n]?.focus();
    }
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <FloatingNotes />
      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-2">
          <PhoenixMark />
          <span className="truncate font-display text-lg text-gold">La Fenice</span>
        </div>
        <SoundBed />
      </header>

      <section className="relative z-10 mx-auto max-w-6xl px-4 pt-6 pb-10 sm:px-6 sm:pt-12">
        <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-gold">Visita guidata · Venezia</p>
            <h1 className="mt-3 font-display text-5xl leading-[1.05] text-cream sm:text-6xl">
              Dentro l'orchestra<span className="block text-gold italic">La Fenice</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">
              Entra nel teatro, siediti tra il velluto rosso e scopri le famiglie dell'orchestra sinfonica, la spalla e il direttore.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button onClick={() => go(0, true)} className="btn-gold">Inizia la visita</button>
              <button onClick={() => go(1, true)} className="btn-ghost">Incontra la spalla</button>
            </div>
          </div>
          <div className="card-velvet p-4">
            <p className="mb-1 px-2 text-xs uppercase tracking-widest text-gold">Costellazione degli strumenti</p>
            <Constellation activeId={chapter.id} onSelect={(id) => go(CHAPTERS.findIndex((c) => c.id === id), true)} />
          </div>
        </div>
      </section>

      <nav aria-label="Capitoli" className="sticky top-0 z-20 border-y border-border bg-background/85 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 py-3 sm:px-6">
          <div className="mb-2 flex items-center justify-between text-xs text-muted-foreground">
            <span>Capitolo {chapter.number} di {CHAPTERS.length}</span>
            <span>{progress}% esplorato</span>
          </div>
          <div className="mb-3 h-1.5 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100} aria-label="Avanzamento della visita">
            <div className="h-full rounded-full bg-gold transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>
          <div role="tablist" aria-label="Capitoli della visita" className="flex gap-2 overflow-x-auto pb-1">
            {CHAPTERS.map((c, i) => (
              <button
                key={c.id}
                ref={(el) => { tabRefs.current[i] = el; }}
                role="tab"
                id={`tab-${c.id}`}
                aria-selected={i === index}
                aria-controls="chapter-panel"
                tabIndex={i === index ? 0 : -1}
                onClick={() => go(i)}
                onKeyDown={(e) => onTabKey(e, i)}
                className="chapter-tab"
                data-active={i === index}
              >
                <span className="chapter-num" data-visited={visited.has(c.id)}>{visited.has(c.id) && i !== index ? "✓" : c.number}</span>
                <span className="whitespace-nowrap">{c.kicker}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main
        ref={playerRef}
        id="chapter-panel"
        role="tabpanel"
        aria-labelledby={`tab-${chapter.id}`}
        className="relative z-10 mx-auto max-w-6xl scroll-mt-32 px-4 py-8 sm:px-6"
      >
        <div key={chapter.id} className="grid gap-6 animate-in fade-in slide-in-from-bottom-3 duration-500 lg:grid-cols-[1.4fr_1fr]">
          <div className="card-velvet overflow-hidden">
            <div className="relative aspect-video bg-stage">
              <Visual chapter={chapter} playing={playing} setPlaying={setPlaying} mediaRef={mediaRef} />
            </div>
            <div className="border-t border-border p-4">
              <p className="min-h-[3.5rem] text-center font-display text-lg text-cream" aria-live="polite">
                {chapter.script[line]}
              </p>
              <Controls
                chapter={chapter}
                index={index}
                playing={playing}
                onPrev={() => go(index - 1)}
                onNext={() => go(index + 1)}
                onToggle={togglePlay}
                onDrawer={() => setDrawer((d) => !d)}
                drawer={drawer}
              />
              {chapter.narrationUrl ? (
                <audio
                  ref={narrRef}
                  src={chapter.narrationUrl}
                  preload="none"
                  onPlay={() => setPlaying(true)}
                  onPause={() => setPlaying(false)}
                  onEnded={() => setPlaying(false)}
                />
              ) : null}
            </div>
          </div>

          <aside className="flex flex-col gap-4">
            <div className="card-velvet p-5">
              <p className="text-xs uppercase tracking-widest text-gold">Capitolo {chapter.number}</p>
              <h2 className="mt-1 font-display text-3xl text-cream">{chapter.title}</h2>
              <div className="mt-3">
                {chapter.narrationUrl ? (
                  <span className="pill">🎙 Narrazione disponibile</span>
                ) : (
                  <span className="pill pill-muted">🎙 Narration in preparazione</span>
                )}
              </div>
              <ul className="mt-4 flex flex-wrap gap-2">
                {chapter.instruments.map((n, i) => (
                  <li key={n}>
                    <button className="instrument-chip" style={{ animationDelay: `${i * 80}ms` }} onClick={(e) => e.currentTarget.classList.toggle("is-bouncing")}>
                      {n}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div className="card-velvet p-5">
              <p className="text-xs uppercase tracking-widest text-gold">Lo sapevi?</p>
              <ul className="mt-2 space-y-2 text-muted-foreground">
                {chapter.facts.map((f) => <li key={f}>✦ {f}</li>)}
              </ul>
              {chapter.resource ? (
                <a href={chapter.resource.href} target="_blank" rel="noreferrer" className="mt-4 inline-block text-gold underline underline-offset-4">
                  {chapter.resource.label} ↗
                </a>
              ) : null}
            </div>
          </aside>
        </div>

        {drawer ? (
          <section aria-label="Trascrizione" className="card-velvet mt-6 p-6 animate-in fade-in slide-in-from-bottom-2">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-display text-2xl text-gold">Trascrizione</h3>
              <button className="btn-ghost text-sm" onClick={() => setDrawer(false)}>Chiudi</button>
            </div>
            <ol className="mt-4 space-y-3">
              {chapter.script.map((p, i) => (
                <li key={i}>
                  <button
                    onClick={() => setLine(i)}
                    className="w-full rounded-xl p-3 text-left transition-colors hover:bg-muted data-[on=true]:bg-muted data-[on=true]:text-cream"
                    data-on={i === line}
                  >
                    {p}
                  </button>
                </li>
              ))}
            </ol>
          </section>
        ) : null}
      </main>

      <footer className="relative z-10 mx-auto max-w-6xl px-4 py-10 text-center text-sm text-muted-foreground sm:px-6">
        Un percorso didattico dentro il Teatro La Fenice · Musica di sottofondo: {SOUND_BED.label.toLowerCase()}, {SOUND_BED.note.toLowerCase()}
      </footer>
    </div>
  );
}

function Visual({
  chapter,
  playing,
  setPlaying,
  mediaRef,
}: {
  chapter: Chapter;
  playing: boolean;
  setPlaying: (p: boolean) => void;
  mediaRef: React.MutableRefObject<HTMLVideoElement | null>;
}) {
  const v = chapter.visual;
  if (v.kind === "video") {
    return (
      <video
        ref={mediaRef}
        key={v.src + chapter.id}
        src={v.src}
        controls
        playsInline
        preload="metadata"
        aria-label={v.caption}
        className="h-full w-full object-cover"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
    );
  }
  mediaRef.current = null;
  const paused = !playing;
  if (v.kind === "percussion") return <PercussionScene paused={paused} />;
  if (v.kind === "brass") return <BrassScene paused={paused} />;
  if (v.kind === "conductor") return <ConductorScene paused={paused} />;
  return <TuttiScene paused={paused} />;
}

function Controls(p: {
  chapter: Chapter;
  index: number;
  playing: boolean;
  drawer: boolean;
  onPrev: () => void;
  onNext: () => void;
  onToggle: () => void;
  onDrawer: () => void;
}) {
  return (
    <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
      <button className="ctrl" onClick={p.onPrev} disabled={p.index === 0} aria-label="Capitolo precedente">⏮</button>
      <button className="ctrl ctrl-main" onClick={p.onToggle} aria-label={p.playing ? "Pausa" : "Riproduci"} aria-pressed={p.playing}>
        {p.playing ? "❚❚" : "▶"}
      </button>
      <button className="ctrl" onClick={p.onNext} disabled={p.index === CHAPTERS.length - 1} aria-label="Capitolo successivo">⏭</button>
      <button className="btn-ghost text-sm" onClick={p.onDrawer} aria-expanded={p.drawer}>
        {p.drawer ? "Nascondi trascrizione" : "Sottotitoli e trascrizione"}
      </button>
    </div>
  );
}

function SoundBed() {
  const ref = useRef<HTMLAudioElement | null>(null);
  const [on, setOn] = useState(false);
  const [vol, setVol] = useState(0.4);
  useEffect(() => {
    if (ref.current) ref.current.volume = vol;
  }, [vol]);
  return (
    <div className="flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1.5">
      <audio ref={ref} src={SOUND_BED.src} loop preload="none" onPlay={() => setOn(true)} onPause={() => setOn(false)} />
      <button
        className="text-sm text-gold"
        aria-pressed={on}
        title={SOUND_BED.note}
        onClick={() => {
          const a = ref.current;
          if (!a) return;
          if (a.paused) void a.play().catch(() => setOn(false));
          else a.pause();
        }}
      >
        {on ? "♫ Valzer attivo" : "♪ Valzer di sottofondo"}
      </button>
      <input
        type="range"
        min={0}
        max={1}
        step={0.05}
        value={vol}
        onChange={(e) => setVol(Number(e.target.value))}
        aria-label="Volume della musica di sottofondo"
        className="hidden w-20 accent-[var(--gold)] sm:block"
      />
    </div>
  );
}

function PhoenixMark() {
  return (
    <svg viewBox="0 0 32 32" className="h-8 w-8 shrink-0" aria-hidden="true">
      <circle cx="16" cy="16" r="15" fill="var(--velvet)" />
      <path d="M16 6c2 4 6 5 8 3-1 5-4 7-8 8 4 0 6 2 6 5-3-2-5-2-6-1-1-1-3-1-6 1 0-3 2-5 6-5-4-1-7-3-8-8 2 2 6 1 8-3z" fill="var(--gold)" />
    </svg>
  );
}

function FloatingNotes() {
  const notes = ["♪", "♫", "♩", "♬", "𝄞", "♪"];
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {notes.map((n, i) => (
        <span key={i} className="float-note" style={{ left: `${8 + i * 16}%`, animationDelay: `${i * 2.2}s` }}>{n}</span>
      ))}
    </div>
  );
}
