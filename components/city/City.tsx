"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { track } from "@vercel/analytics";
import { GROUND, HIRE_MAILTO, LAB_URL, contact, incident, places, type Place } from "@/lib/city";
import { Alert, Building, Cables, Ground, Metro, Sky, Van } from "./Scene";

const INCIDENT = "incident";
const STORE = "city-lit-v1";
const hospital = places.find((p) => p.kind === "hospital")!;
const ALERT_X = hospital.x + hospital.w + 26;
const ALERT_Y = GROUND - hospital.h - 30;

function Flow({ title, steps, tone }: { title: string; steps: string[]; tone: "net" | "ship" }) {
  const color = tone === "net" ? "text-[#9ff0e4] border-[#2f6f69]" : "text-[#bfeab4] border-[#3d6a35]";
  return (
    <div className="mt-5">
      <p className="mono text-[11px] tracking-[0.14em] uppercase text-[#9aa3b8]">{title}</p>
      <ol className="mt-2 flex flex-wrap items-center gap-y-2 text-[13px]">
        {steps.map((s, i) => (
          <li key={s} className="flex items-center">
            <span className={`rounded border px-2 py-1 ${color}`}>{s}</span>
            {i < steps.length - 1 && <span className="px-1.5 text-[#5e6889]">→</span>}
          </li>
        ))}
      </ol>
    </div>
  );
}

function PlacePanel({ p, onNext, nextLabel }: { p: Place; onNext: () => void; nextLabel: string }) {
  const [deep, setDeep] = useState(false);
  useEffect(() => setDeep(false), [p.id]);
  return (
    <>
      <p className="mono text-[11px] tracking-[0.14em] uppercase text-[#f4c77b]">
        {p.label} · {p.period}
      </p>
      <h2 className="mt-2 text-3xl font-semibold leading-tight text-[#efe9dc]">{p.name}</h2>
      <p className="mt-3 text-[17px] leading-relaxed text-[#d9d3c4]">{p.teaser}</p>
      <ul className="mt-4 space-y-2 text-[15px] leading-relaxed text-[#b9bfcf]">
        {p.story.map((s) => (
          <li key={s} className="flex gap-2">
            <span className="text-[#f4c77b]">›</span>
            <span>{s}</span>
          </li>
        ))}
      </ul>
      <Flow title="How a request travels" steps={p.network} tone="net" />
      {p.delivery && <Flow title="How new code is delivered" steps={p.delivery} tone="ship" />}
      <button
        onClick={() => setDeep((d) => !d)}
        className="mono mt-6 text-[12px] tracking-wide text-[#f4c77b] underline decoration-dotted underline-offset-4 hover:text-[#ffd99a]"
        aria-expanded={deep}
      >
        {deep ? "− hide decisions" : "+ why it's built this way"}
      </button>
      {deep && (
        <ul className="mt-3 space-y-2 border-l border-[#3a4466] pl-4 text-[14px] leading-relaxed text-[#b9bfcf]">
          {p.decisions.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      )}
      <div className="mt-6 flex flex-wrap gap-1.5">
        {p.stack.map((s) => (
          <span key={s} className="mono rounded bg-[#1f2741] px-2 py-1 text-[11.5px] text-[#c3c9d8]">
            {s}
          </span>
        ))}
      </div>
      {p.links && p.links.length > 0 && (
        <div className="mt-6">
          <p className="mono text-[11px] tracking-[0.14em] uppercase text-[#9aa3b8]">{p.kind === "lab" ? "Try it live" : "Links"}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {p.links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noreferrer"
                className="rounded-md border border-[#2f6f69] px-2.5 py-1.5 text-[13.5px] text-[#9ff0e4] hover:border-[#9ff0e4]">
                {l.label} ↗
              </a>
            ))}
          </div>
        </div>
      )}
      <button
        onClick={onNext}
        className="mt-8 flex w-full items-center justify-between rounded-lg border border-[#2c3556] px-4 py-3 text-left text-[14px] text-[#d9d3c4] hover:border-[#f4c77b]"
      >
        <span>
          <span className="mono block text-[10.5px] uppercase tracking-[0.14em] text-[#9aa3b8]">Next stop</span>
          {nextLabel}
        </span>
        <span aria-hidden="true">→</span>
      </button>
    </>
  );
}

function IncidentPanel({ onNext }: { onNext: () => void }) {
  return (
    <>
      <p className="mono text-[11px] tracking-[0.14em] uppercase text-[#ff8f8f]">Incident · {incident.where}</p>
      <h2 className="mt-2 text-3xl font-semibold leading-tight text-[#efe9dc]">{incident.title}</h2>
      <ol className="mt-6 space-y-5">
        {incident.steps.map((s, i) => (
          <li key={s.tag} className="grid grid-cols-[28px_1fr] gap-3">
            <span className="mono mt-0.5 flex h-6 w-6 items-center justify-center rounded-full border border-[#3a4466] text-[11px] text-[#9aa3b8]">
              {i + 1}
            </span>
            <div>
              <p className="mono text-[11px] uppercase tracking-[0.14em] text-[#f4c77b]">{s.tag}</p>
              <p className="mt-1 text-[15px] leading-relaxed text-[#c9cedb]">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-6 rounded-lg bg-[#16241f] px-4 py-3 text-[14px] text-[#bfeab4]">Resolved. The light on the hospital is green now.</p>
      <button
        onClick={onNext}
        className="mt-8 flex w-full items-center justify-between rounded-lg border border-[#2c3556] px-4 py-3 text-left text-[14px] text-[#d9d3c4] hover:border-[#f4c77b]"
      >
        <span>
          <span className="mono block text-[10.5px] uppercase tracking-[0.14em] text-[#9aa3b8]">Back to the city</span>
          Keep exploring
        </span>
        <span aria-hidden="true">→</span>
      </button>
    </>
  );
}

export default function City() {
  const [lit, setLit] = useState<Set<string>>(new Set());
  const [hover, setHover] = useState<string | null>(null);
  const [active, setActive] = useState<string | null>(null);
  const [resolved, setResolved] = useState(false);
  const [motion, setMotion] = useState(true);
  const [vanX, setVanX] = useState(-60);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setMotion(!mq.matches);
    try {
      const saved = JSON.parse(localStorage.getItem(STORE) || "{}");
      if (Array.isArray(saved.lit)) setLit(new Set(saved.lit.filter((id: string) => places.some((p) => p.id === id))));
      if (saved.resolved) setResolved(true);
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORE, JSON.stringify({ lit: [...lit], resolved }));
    } catch {}
  }, [lit, resolved]);

  const open = useCallback((id: string) => {
    setActive(id);
    if (id === INCIDENT) {
      setResolved(true);
      return;
    }
    setLit((s) => new Set(s).add(id));
    const p = places.find((q) => q.id === id);
    if (p) setVanX(p.x + p.w / 2);
  }, []);

  const close = useCallback(() => setActive(null), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);

  useEffect(() => {
    if (active) panelRef.current?.focus();
  }, [active]);

  const nextOf = (id: string) => {
    const unlit = places.filter((p) => !lit.has(p.id) && p.id !== id);
    if (unlit.length) return unlit[0];
    const i = places.findIndex((p) => p.id === id);
    return places[(i + 1) % places.length];
  };

  const level = (p: Place) => {
    if (active === p.id) return 1;
    if (lit.has(p.id)) return 0.82;
    if (hover === p.id) return 0.55;
    return 0.1;
  };

  const hovered = useMemo(() => places.find((p) => p.id === hover) ?? null, [hover]);
  const activePlace = places.find((p) => p.id === active) ?? null;
  const done = lit.size === places.length;

  return (
    <main className="relative h-[100svh] w-full overflow-hidden bg-[#080c19] text-[#e6e1d3]">
      <header className="pointer-events-none absolute inset-x-0 top-0 z-40 flex items-center justify-between px-5 py-4 md:px-10">
        <span className="mono pointer-events-auto text-[13px] tracking-[0.2em] text-[#9aa3b8]">SR</span>
        <nav className="pointer-events-auto flex items-center gap-4 text-[13px] md:gap-6">
          <span className="mono flex items-center gap-2 text-[#9aa3b8]" aria-live="polite">
            <span className="hidden gap-[3px] sm:flex" aria-hidden="true">
              {places.map((p) => (
                <span key={p.id} className={`h-2.5 w-2 rounded-[1px] ${lit.has(p.id) ? "bg-[#f4c77b]" : "bg-[#2a3352]"}`} />
              ))}
            </span>
            {lit.size}/{places.length} lit
          </span>
          <a href={LAB_URL} target="_blank" rel="noreferrer" className="text-[#9ff0e4] hover:text-[#f4c77b]">
            Live lab ↗
          </a>
          <Link href="/resume" className="text-[#c9cedb] hover:text-[#f4c77b]">
            Plain résumé
          </Link>
          <a
            href={HIRE_MAILTO}
            onClick={() => track("cta_email", { place: "header" })}
            className="rounded-full border border-[#f4c77b] px-3 py-1 text-[#f4c77b] hover:bg-[#f4c77b] hover:text-[#080c19]"
          >
            Hire me
          </a>
        </nav>
      </header>

      <section className="pointer-events-none absolute left-5 right-5 top-16 z-10 max-w-[34rem] md:left-10 md:right-auto md:top-[12vh]">
        <p className="mono text-[11px] tracking-[0.22em] text-[#f4c77b] md:text-[12px]">SELIM REZA · BACKEND &amp; AI ENGINEER</p>
        <h1 className="mt-3 text-[1.9rem] font-semibold leading-[1.08] tracking-tight text-[#efe9dc] md:text-[3.2rem]">
          Backend and AI help
          <br />for health-tech teams.
        </h1>
        <p className="mt-4 max-w-[30rem] text-[15px] leading-relaxed text-[#b9bfcf] md:text-[17px]">
          Django, FastAPI, PostgreSQL, AWS and LLM features, built and run from the API down to the server. Contract work from Dhaka, up to 20 hours a week.
        </p>
        <p className="pointer-events-auto mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px]">
          <a
            href={HIRE_MAILTO}
            onClick={() => track("cta_email", { place: "hero" })}
            className="rounded-full bg-[#f4c77b] px-4 py-1.5 font-semibold text-[#080c19] hover:bg-[#ffd99a]"
          >
            Email me about a project
          </a>
          <Link
            href="/resume#work"
            onClick={() => track("cta_work_with_me", { place: "hero" })}
            className="text-[#9ff0e4] hover:underline"
          >
            Ways to work with me →
          </Link>
        </p>
        <p className="mono mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11.5px] text-[#9aa3b8]">
          <span className="flex items-center gap-1.5">
            tap a building to see what I built
          </span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-[2px] w-5 bg-[#5fd4c4]" /> cables = how requests travel
          </span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-4 rounded-[2px] border border-[#8bd17c]" /> van = how code is delivered
          </span>
        </p>
      </section>

      <div
        className={`city-scroll absolute inset-y-0 left-0 right-0 overflow-x-auto overflow-y-hidden transition-[right] duration-300 ${active ? "md:right-[440px]" : ""}`}
      >
        <div className="h-full min-w-[1350px] md:min-w-0">
          <svg
            viewBox="0 0 1600 900"
            preserveAspectRatio="xMidYMax meet"
            className="h-full w-full overflow-visible"
            role="img"
            aria-label="A city at night. Each building is a project."
          >
            <Sky />
            <Metro />
            <Ground />
            <Cables places={places} active={active} lit={lit} motion={motion} />
            {places.map((p, i) => (
              <g
                key={p.id}
                role="button"
                tabIndex={0}
                aria-label={`${p.label}: ${p.name}`}
                className="bldg cursor-pointer outline-none"
                onMouseEnter={() => setHover(p.id)}
                onMouseLeave={() => setHover((h) => (h === p.id ? null : h))}
                onFocus={() => setHover(p.id)}
                onBlur={() => setHover((h) => (h === p.id ? null : h))}
                onClick={() => open(p.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    open(p.id);
                  }
                }}
              >
                <Building p={p} level={level(p)} selected={active === p.id} seed={i + 1} />
              </g>
            ))}
            <g
              role="button"
              tabIndex={0}
              aria-label={resolved ? "Resolved incident" : "Open incident at the hospital"}
              className="cursor-pointer outline-none"
              onClick={() => open(INCIDENT)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  open(INCIDENT);
                }
              }}
            >
              <Alert x={ALERT_X} y={ALERT_Y} resolved={resolved} />
            </g>
            <Van x={vanX} motion={motion} />
            {hovered && active !== hovered.id && (
              <foreignObject
                x={Math.min(Math.max(hovered.x + hovered.w / 2 - 140, 10), 1310)}
                y={GROUND - hovered.h - 112}
                width="280"
                height="100"
                pointerEvents="none"
              >
                <div className="flex h-full items-end"><div className="tip rounded-lg border border-[#3a4466] bg-[#11172cf2] px-3.5 py-2.5 text-[13px] leading-snug text-[#d9d3c4] shadow-xl">
                  <span className="mono block text-[10px] uppercase tracking-[0.16em] text-[#f4c77b]">{hovered.label}</span>
                  {hovered.teaser}
                </div></div>
              </foreignObject>
            )}
          </svg>
        </div>
      </div>

      <p className="mono pointer-events-none absolute bottom-3 left-1/2 z-10 -translate-x-1/2 text-[11px] text-[#7d86a0] md:hidden">
        swipe sideways to see the whole city →
      </p>

      {done && !active && (
        <div className="absolute bottom-6 left-1/2 z-20 w-[min(92vw,34rem)] -translate-x-1/2 rounded-xl border border-[#3a4466] bg-[#11172cf2] px-5 py-4 text-center shadow-2xl">
          <p className="text-[15px] text-[#efe9dc]">The whole city is lit. Thanks for walking through it.</p>
          <p className="mt-2 flex justify-center gap-5 text-[14px]">
            <a href={HIRE_MAILTO} onClick={() => track("cta_email", { place: "city_done" })} className="text-[#f4c77b] hover:underline">
              Email me
            </a>
            <a href={contact.github} target="_blank" rel="noreferrer" className="text-[#9ff0e4] hover:underline">
              GitHub ↗
            </a>
            <Link href="/resume" className="text-[#c9cedb] hover:underline">
              Plain résumé
            </Link>
          </p>
        </div>
      )}

      {active && (
        <>
          <button aria-label="Close" onClick={close} className="absolute inset-0 z-20 bg-[#05070f66] md:hidden" />
          <aside
            ref={panelRef}
            tabIndex={-1}
            role="dialog"
            aria-label={activePlace ? activePlace.name : incident.title}
            className="panel absolute inset-x-0 bottom-0 z-30 max-h-[78svh] overflow-y-auto rounded-t-2xl border-t border-[#2c3556] bg-[#0e1326] px-6 pb-8 pt-6 outline-none md:inset-y-0 md:left-auto md:right-0 md:max-h-none md:w-[440px] md:rounded-none md:border-l md:border-t-0 md:px-8 md:pt-20"
          >
            <button onClick={close} className="mono absolute right-5 top-5 md:top-14 text-[12px] text-[#9aa3b8] hover:text-[#efe9dc]" aria-label="Close panel">
              esc ✕
            </button>
            {activePlace ? (
              <PlacePanel
                p={activePlace}
                nextLabel={`${nextOf(activePlace.id).label}: ${nextOf(activePlace.id).name}`}
                onNext={() => open(nextOf(activePlace.id).id)}
              />
            ) : (
              <IncidentPanel onNext={close} />
            )}
          </aside>
        </>
      )}
    </main>
  );
}
