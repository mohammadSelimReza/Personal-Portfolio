"use client";

import { GROUND, HUB_X, type Place } from "@/lib/city";

const rand = (seed: number) => {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
};

const SKY_STARS = Array.from({ length: 70 }, (_, i) => ({
  x: rand(i + 1) * 2400 - 400,
  y: rand(i + 101) * 460,
  r: rand(i + 201) * 1.3 + 0.4,
  twinkle: rand(i + 301) > 0.7,
}));

const SKYLINE = (() => {
  const out: { x: number; w: number; h: number }[] = [];
  let x = -800;
  let i = 0;
  while (x < 2400) {
    const w = 40 + rand(i + 500) * 70;
    out.push({ x, w, h: 70 + rand(i + 600) * 230 });
    x += w + 4;
    i++;
  }
  return out;
})();

export function Sky() {
  return (
    <g aria-hidden="true">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#080c19" />
          <stop offset="0.7" stopColor="#111833" />
          <stop offset="1" stopColor="#1a2140" />
        </linearGradient>
        <radialGradient id="halo">
          <stop offset="0" stopColor="#f4c77b" stopOpacity="0.22" />
          <stop offset="1" stopColor="#f4c77b" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="moonglow">
          <stop offset="0" stopColor="#efe6cc" stopOpacity="0.16" />
          <stop offset="1" stopColor="#efe6cc" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="-800" y="-200" width="3200" height={GROUND + 200} fill="url(#sky)" />
      {SKY_STARS.map((s, i) => (
        <circle
          key={i}
          cx={s.x}
          cy={s.y}
          r={s.r}
          fill="#d9dcea"
          opacity={0.55}
          className={s.twinkle ? "twinkle" : undefined}
          style={s.twinkle ? { animationDelay: `${(i % 7) * 0.6}s` } : undefined}
        />
      ))}
      <circle cx="1460" cy="120" r="120" fill="url(#moonglow)" />
      <mask id="crescent">
        <rect x="1400" y="60" width="120" height="120" fill="white" />
        <circle cx="1473" cy="111" r="27" fill="black" />
      </mask>
      <circle cx="1460" cy="120" r="30" fill="#e9e0c4" opacity="0.9" mask="url(#crescent)" />
      {SKYLINE.map((b, i) => (
        <g key={i}>
          <rect x={b.x} y={GROUND - b.h} width={b.w} height={b.h} fill="#11172c" />
          {rand(i + 900) > 0.55 && (
            <rect
              x={b.x + b.w * rand(i + 950) * 0.7 + 4}
              y={GROUND - b.h + 14 + rand(i + 990) * (b.h - 40)}
              width="3"
              height="4"
              fill="#c9a970"
              opacity="0.35"
            />
          )}
        </g>
      ))}
    </g>
  );
}

export function Metro() {
  const pillars = Array.from({ length: 28 }, (_, i) => -800 + i * 120);
  return (
    <g aria-hidden="true" opacity="0.75">
      <rect x="-800" y="640" width="3200" height="7" fill="#1d2440" />
      {pillars.map((x) => (
        <rect key={x} x={x} y="647" width="8" height={GROUND - 647} fill="#161c33" />
      ))}
      <g className="train">
        {[0, 1, 2, 3, 4].map((c) => (
          <g key={c} transform={`translate(${c * 74} 0)`}>
            <rect x="0" y="618" width="70" height="20" rx="5" fill="#222a48" />
            {[0, 1, 2, 3, 4].map((w) => (
              <rect key={w} x={7 + w * 12} y="623" width="8" height="6" rx="1" fill="#f4dca0" opacity="0.75" />
            ))}
          </g>
        ))}
      </g>
    </g>
  );
}

export function Ground() {
  return (
    <g aria-hidden="true">
      <rect x="-800" y={GROUND} width="3200" height="300" fill="#0b1020" />
      <rect x="-800" y={GROUND + 4} width="3200" height="32" fill="#141a2d" />
      <line
        x1="-800"
        x2="2400"
        y1={GROUND + 20}
        y2={GROUND + 20}
        stroke="#3a4363"
        strokeWidth="2"
        strokeDasharray="18 16"
      />
      <g className="rickshaw">
        <circle cx="0" cy={GROUND + 30} r="5" fill="none" stroke="#5e6889" strokeWidth="2" />
        <circle cx="22" cy={GROUND + 30} r="5" fill="none" stroke="#5e6889" strokeWidth="2" />
        <path d={`M-4 ${GROUND + 24} h30 M2 ${GROUND + 24} q6 -18 18 -14 v14`} stroke="#5e6889" strokeWidth="2" fill="none" />
      </g>
    </g>
  );
}

export function cablePath(p: Place, i: number) {
  const bx = p.x + p.w / 2;
  const lane = GROUND + 52 + i * 9;
  return `M${bx} ${GROUND} V${lane} H${HUB_X} V${GROUND}`;
}

export function Cables({
  places,
  active,
  lit,
  motion,
}: {
  places: Place[];
  active: string | null;
  lit: Set<string>;
  motion: boolean;
}) {
  const hubActive = active === "infra";
  return (
    <g aria-hidden="true">
      {places
        .filter((p) => p.kind !== "datacenter")
        .map((p, i) => {
          const d = cablePath(p, i);
          const on = active === p.id || hubActive;
          return (
            <g key={p.id}>
              <path
                d={d}
                fill="none"
                stroke={on ? "#5fd4c4" : lit.has(p.id) ? "#2f6f69" : "#1f2945"}
                strokeWidth={on ? 2.5 : 1.5}
                className="cable"
              />
              {on &&
                motion &&
                [0, 0.8, 1.6].map((b) => (
                  <circle key={b} r="3.5" fill="#9ff0e4">
                    <animateMotion dur="2.4s" begin={`${b}s`} repeatCount="indefinite" path={d} />
                  </circle>
                ))}
            </g>
          );
        })}
    </g>
  );
}

function Windows({ p, level, seed }: { p: Place; level: number; seed: number }) {
  const top = GROUND - p.h;
  const cols = Math.max(1, Math.floor((p.w - 20) / 20));
  const rows = Math.max(1, Math.floor((p.h - 48) / 26));
  const x0 = p.x + (p.w - cols * 20) / 2 + 5;
  const cells = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const on = rand(seed * 97 + r * 13 + c) < level;
      cells.push(
        <rect
          key={`${r}-${c}`}
          x={x0 + c * 20}
          y={top + 20 + r * 26}
          width="10"
          height="13"
          rx="1"
          fill={on ? "#f4c77b" : "#232c48"}
          opacity={on ? 0.92 : 1}
          className="win"
        />,
      );
    }
  }
  return <g>{cells}</g>;
}

function Leds({ p, level, seed }: { p: Place; level: number; seed: number }) {
  const top = GROUND - p.h;
  const out = [];
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 9; c++) {
      const on = rand(seed * 31 + r * 17 + c) < level;
      out.push(
        <rect
          key={`${r}-${c}`}
          x={p.x + 16 + c * 21}
          y={top + 26 + r * 20}
          width="12"
          height="4"
          rx="1"
          fill={on ? "#7fe0a0" : "#1f3a35"}
          className={on && (r + c) % 4 === 0 ? "blink" : undefined}
          style={{ animationDelay: `${((r * 9 + c) % 5) * 0.37}s` }}
        />,
      );
    }
  }
  return <g>{out}</g>;
}

export function Building({
  p,
  level,
  selected,
  seed,
}: {
  p: Place;
  level: number;
  selected: boolean;
  seed: number;
}) {
  const top = GROUND - p.h;
  const cx = p.x + p.w / 2;
  const body = selected ? "#252e4b" : "#1b2237";
  const edge = selected ? "#f4c77b" : "#2c3556";
  const glow = level > 0.5;

  return (
    <g>
      {selected && <ellipse cx={cx} cy={top + p.h / 2} rx={p.w * 1.1} ry={p.h * 0.75} fill="url(#halo)" />}
      {p.kind === "tower" ? (
        <>
          <rect x={p.x - 20} y={GROUND - 44} width={p.w + 40} height="44" fill={body} stroke={edge} className="body" />
          <path
            d={`M${cx - 30} ${GROUND - 44} L${cx - 5} ${top} M${cx + 30} ${GROUND - 44} L${cx + 5} ${top}`}
            stroke={glow ? "#8a93b3" : "#3a4466"}
            strokeWidth="3"
          />
          {Array.from({ length: 9 }, (_, i) => {
            const y = GROUND - 44 - (i + 1) * ((p.h - 44) / 10);
            const t = (GROUND - 44 - y) / (p.h - 44);
            const half = 30 - 25 * t;
            return (
              <path
                key={i}
                d={`M${cx - half} ${y} L${cx + half} ${y}`}
                stroke={glow ? "#6c7697" : "#2e3756"}
                strokeWidth="1.5"
              />
            );
          })}
          {[0.35, 0.6].map((t, i) => (
            <rect
              key={i}
              x={cx + (i ? -26 : 8)}
              y={top + p.h * t}
              width="18"
              height="26"
              rx="2"
              fill={level > 0.3 ? "#f4c77b" : "#2a3352"}
              opacity="0.85"
            />
          ))}
          <line x1={cx} y1={top} x2={cx} y2={top - 34} stroke="#6c7697" strokeWidth="2" />
          <circle cx={cx} cy={top - 36} r="4" fill="#ff6b6b" className="blink" />
        </>
      ) : (
        <rect x={p.x} y={top} width={p.w} height={p.h} fill={body} stroke={edge} strokeWidth="1.5" className="body" />
      )}

      {p.kind === "datacenter" ? <Leds p={p} level={level} seed={seed} /> : null}
      {p.kind !== "datacenter" && p.kind !== "tower" ? <Windows p={p} level={level} seed={seed} /> : null}

      {p.kind === "market" && (
        <>
          <rect x={p.x + 12} y={GROUND - 40} width={p.w - 24} height="30" fill={glow ? "#f4c77b" : "#2a3352"} opacity="0.8" />
          {Array.from({ length: 8 }, (_, i) => (
            <rect
              key={i}
              x={p.x - 6 + i * ((p.w + 12) / 8)}
              y={GROUND - 54}
              width={(p.w + 12) / 8}
              height="12"
              fill={i % 2 ? "#2b3352" : glow ? "#d98c5f" : "#3a3550"}
            />
          ))}
          <rect x={p.x + 30} y={top - 18} width={p.w - 60} height="16" rx="2" fill="#161c30" stroke={edge} />
          <text x={cx} y={top - 6} textAnchor="middle" fontSize="10" fill={glow ? "#f4c77b" : "#5e6889"} className="mono">
            BAZAR
          </text>
        </>
      )}

      {p.kind === "school" && (
        <>
          <polygon points={`${p.x - 10},${top} ${cx},${top - 52} ${p.x + p.w + 10},${top}`} fill={body} stroke={edge} strokeWidth="1.5" />
          <circle cx={cx} cy={top - 20} r="10" fill="#161c30" stroke={glow ? "#f4c77b" : "#3a4466"} />
          <line x1={cx} y1={top - 52} x2={cx} y2={top - 100} stroke="#6c7697" strokeWidth="2" />
          <g className={glow ? "flag" : undefined} style={{ transformOrigin: `${cx}px ${top - 92}px` }}>
            <rect x={cx} y={top - 100} width="30" height="18" fill="#1f6f4a" opacity={glow ? 1 : 0.5} />
            <circle cx={cx + 13} cy={top - 91} r="5" fill="#d94b4b" opacity={glow ? 1 : 0.5} />
          </g>
        </>
      )}

      {p.kind === "hospital" && (
        <>
          <rect x={cx - 18} y={top - 40} width="36" height="36" rx="4" fill="#161c30" stroke={edge} />
          <path
            d={`M${cx - 4} ${top - 34} h8 v10 h10 v8 h-10 v10 h-8 v-10 h-10 v-8 h10 z`}
            fill={glow ? "#ff8f8f" : "#4a3346"}
          />
        </>
      )}

      {p.kind === "office" && (
        <>
          <rect x={cx - 32} y={top - 30} width="64" height="30" fill={body} stroke={edge} strokeWidth="1.5" />
          <line x1={cx} y1={top - 30} x2={cx} y2={top - 84} stroke="#6c7697" strokeWidth="2" />
          <circle cx={cx} cy={top - 86} r="3.5" fill="#ff6b6b" className="blink" />
        </>
      )}

      {p.kind === "police" && (
        <>
          <rect x={cx - 26} y={top - 12} width="26" height="9" rx="2" fill="#6aa8ff" className={glow ? "siren-a" : undefined} opacity={glow ? 1 : 0.35} />
          <rect x={cx} y={top - 12} width="26" height="9" rx="2" fill="#ff7a7a" className={glow ? "siren-b" : undefined} opacity={glow ? 1 : 0.35} />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={p.x + 22 + i * ((p.w - 44) / 3) - 4} y={GROUND - 46} width="8" height="46" fill="#232c48" />
          ))}
        </>
      )}

      {p.kind === "datacenter" && (
        <>
          <rect x={p.x + 18} y={top - 16} width="40" height="16" fill={body} stroke={edge} />
          <rect x={p.x + 70} y={top - 12} width="30" height="12" fill={body} stroke={edge} />
          <path d={`M${p.x + p.w - 60} ${top - 6} a26 26 0 0 1 40 -30`} fill="none" stroke={glow ? "#9aa3b8" : "#3a4466"} strokeWidth="3" />
          <line x1={p.x + p.w - 40} y1={top} x2={p.x + p.w - 46} y2={top - 22} stroke="#3a4466" strokeWidth="2" />
          <rect x={p.x + p.w / 2 - 18} y={GROUND - 40} width="36" height="40" fill="#131a2e" stroke={edge} />
        </>
      )}

      {p.kind === "lab" && (
        <>
          <path d={`M${p.x + 14} ${top} A${p.w / 2 - 14} ${p.w / 2 - 14} 0 0 1 ${p.x + p.w - 14} ${top} Z`} fill={body} stroke={edge} strokeWidth="1.5" />
          <rect x={cx - 5} y={top - (p.w / 2 - 14) + 6} width="10" height={p.w / 2 - 20} fill={glow ? "#7fd8ff" : "#2a3352"} opacity="0.8" />
          <line x1={cx} y1={top - 30} x2={cx + 46} y2={top - 70} stroke={glow ? "#9aa3b8" : "#3a4466"} strokeWidth="5" strokeLinecap="round" />
        </>
      )}

      <rect x={p.x - 10} y={top - 110} width={p.w + 20} height={p.h + 110} fill="transparent" />
    </g>
  );
}

export function Van({ x, motion }: { x: number; motion: boolean }) {
  return (
    <g
      style={{
        transform: `translateX(${x}px)`,
        transition: motion ? "transform 1.5s cubic-bezier(.45,.05,.3,1)" : "none",
      }}
      aria-hidden="true"
    >
      <rect x="-30" y={GROUND + 6} width="44" height="20" rx="3" fill="#1e3a2c" stroke="#8bd17c" strokeWidth="1.5" />
      <path d={`M14 ${GROUND + 26} v-14 h10 l8 8 v6 z`} fill="#1e3a2c" stroke="#8bd17c" strokeWidth="1.5" />
      <text x="-8" y={GROUND + 20} textAnchor="middle" fontSize="9" fill="#bfeab4" className="mono">
        deploy
      </text>
      <circle cx="-18" cy={GROUND + 28} r="4.5" fill="#0b1020" stroke="#8bd17c" strokeWidth="1.5" />
      <circle cx="22" cy={GROUND + 28} r="4.5" fill="#0b1020" stroke="#8bd17c" strokeWidth="1.5" />
    </g>
  );
}

export function Alert({ x, y, resolved }: { x: number; y: number; resolved: boolean }) {
  const c = resolved ? "#8bd17c" : "#ff6b6b";
  return (
    <g>
      {!resolved && <circle cx={x} cy={y} r="16" fill="none" stroke={c} strokeWidth="2" className="ping" style={{ transformOrigin: `${x}px ${y}px` }} />}
      <circle cx={x} cy={y} r="13" fill="#161c30" stroke={c} strokeWidth="2" />
      <text x={x} y={y + 5} textAnchor="middle" fontSize="15" fontWeight="700" fill={c}>
        {resolved ? "✓" : "!"}
      </text>
      <rect x={x - 22} y={y - 22} width="44" height="44" fill="transparent" />
    </g>
  );
}
