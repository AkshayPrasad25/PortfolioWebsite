import type { CSSProperties } from "react";
import { InView } from "@/components/motion";
import { HeroTraceSignal } from "@/components/hero/hero-trace-signal";
import { hero } from "@/content/site";

/** Short captions under each stage. They only name skills listed in content/skills.ts. */
const captions = [
  "Start from the problem",
  "Services, contracts, boundaries",
  ".NET, Node, Angular, React",
  "Docker, Helm, Kubernetes",
] as const;

const EASE = [0.25, 1, 0.5, 1] as const;
/** Matches `.trace-draw` in globals.css: 500ms delay, --dur-trace (1600ms) with --ease-out-quart. */
const START = 0.5;
const DURATION = 1.6;
/** User units, so the dim and lit layers stay the same weight at every width (no vector-effect: it breaks pathLength dashes in Chrome). */
const STROKE = 1.25;

/** Time (0..1) at which the eased progress reaches `p`, by bisection on the cubic bezier. */
function timeAtProgress(p: number): number {
  const [x1, y1, x2, y2] = [EASE[0], EASE[1], EASE[2], EASE[3]];
  const bez = (a: number, b: number, t: number) => 3 * (1 - t) ** 2 * t * a + 3 * (1 - t) * t ** 2 * b + t ** 3;
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 24; i++) {
    const mid = (lo + hi) / 2;
    if (bez(y1, y2, mid) < p) lo = mid;
    else hi = mid;
  }
  return bez(x1, x2, (lo + hi) / 2);
}

/** Delay for a node sitting at fraction `f` of the lit path. */
const nodeDelay = (f: number) => `${Math.round((START + timeAtProgress(f) * DURATION) * 1000)}ms`;

const delayVar = (delay: string) => ({ "--node-delay": delay }) as CSSProperties;

/* Desktop board, drawn in a 1000 x 120 box. Columns start at 0/25/50/75% so
   the HTML labels line up with the nodes. 48 units between the two rails. */
const R = 12;
const nodesDesktop = [
  { x: 8, y: 88, f: 0 },
  { x: 258, y: 40, f: 287.7 / 863.1 },
  { x: 508, y: 88, f: 575.4 / 863.1 },
  { x: 758, y: 40, f: 1 },
];
const litPath = [
  "M8 88",
  "H100",
  `a${R} ${R} 0 0 0 ${R} -${R}`,
  "V52",
  `a${R} ${R} 0 0 1 ${R} -${R}`,
  "H380",
  `a${R} ${R} 0 0 1 ${R} ${R}`,
  "V76",
  `a${R} ${R} 0 0 0 ${R} ${R}`,
  "H620",
  `a${R} ${R} 0 0 0 ${R} -${R}`,
  "V52",
  `a${R} ${R} 0 0 1 ${R} -${R}`,
  "H758",
].join(" ");
const tailPath = "M758 40 H1000";
const stubs = [
  { d: "M190 40 V12", via: [190, 12] },
  { d: "M450 88 V112 H478", via: [478, 112] },
  { d: "M692 40 V14 H720", via: [720, 14] },
  { d: "M880 40 V68", via: [880, 68] },
];
const vias = [
  [112, 64],
  [392, 64],
  [632, 64],
];

function Node({ x, y, delay }: { x: number; y: number; delay: string }) {
  const box = { x: x - 8, y: y - 8, width: 16, height: 16 };
  return (
    <g>
      <rect {...box} fill="var(--color-ink)" stroke="var(--color-line)" strokeWidth={STROKE} />
      <rect {...box} className="node-light" fill="var(--color-signal)" stroke="var(--color-signal)" strokeWidth={STROKE} style={delayVar(delay)} />
      <rect {...box} className="node-ping" fill="none" stroke="var(--color-signal)" strokeWidth={STROKE} style={delayVar(delay)} />
      <rect x={x - 3} y={y - 3} width={6} height={6} fill="var(--color-ink)" />
    </g>
  );
}

export function IdeaTrace() {
  return (
    <figure className="m-0">
      <figcaption className="sr-only">From idea to deployment</figcaption>

      {/* Wide layout. The CSS draw needs no JS; InView only gates the idle signal. */}
      <InView once={false} amount={0.35} className="hidden md:block" aria-hidden="true">
        <svg viewBox="0 0 1000 120" className="block h-auto w-full overflow-visible" fill="none">
          {stubs.map((s) => (
            <g key={s.d}>
              <path d={s.d} stroke="var(--color-line)" strokeWidth={STROKE} />
              <circle cx={s.via[0]} cy={s.via[1]} r={3} fill="var(--color-ink)" stroke="var(--color-line)" strokeWidth={STROKE} />
            </g>
          ))}
          <path d={tailPath} stroke="var(--color-line)" strokeWidth={STROKE} />
          <path d={litPath} stroke="var(--color-line)" strokeWidth={STROKE} />
          <path
            d={litPath}
            className="trace-draw"
            stroke="var(--color-signal)"
            strokeWidth={STROKE}
            pathLength={1}
            strokeDasharray="1 1"
          />
          <HeroTraceSignal d={litPath} strokeWidth={STROKE} />
          {vias.map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={2.5} fill="var(--color-ink)" stroke="var(--color-line)" strokeWidth={STROKE} />
          ))}
          {nodesDesktop.map((n) => (
            <Node key={n.x} x={n.x} y={n.y} delay={nodeDelay(n.f)} />
          ))}
        </svg>
        <ul className="mt-4 grid grid-cols-4 gap-4">
          {hero.stages.map((stage, i) => (
            <li key={stage} className="node-label" style={delayVar(nodeDelay(nodesDesktop[i].f))}>
              <p className="font-display text-sm text-text">{stage}</p>
              <p className="mt-1 font-mono text-xs text-muted">{captions[i]}</p>
            </li>
          ))}
        </ul>
      </InView>

      {/* Narrow layout: the trace runs down the left, labels to the right */}
      <div className="md:hidden" aria-hidden="true">
        <div className="relative">
          <span className="absolute top-2 left-[7px] h-[calc(3*7rem)] w-[1.5px] bg-line" />
          <span className="trace-draw-y absolute top-2 left-[7px] h-[calc(3*7rem)] w-[1.5px] bg-signal" />
          <ul>
            {hero.stages.map((stage, i) => {
              const last = i === hero.stages.length - 1;
              const delay = nodeDelay(i / (hero.stages.length - 1));
              return (
                <li key={stage} className={`relative pl-12 ${last ? "" : "h-28"}`}>
                  <span className="absolute top-0 left-0 size-4 border-[1.5px] border-line bg-ink" />
                  <span
                    className="node-light absolute top-0 left-0 grid size-4 place-items-center border-[1.5px] border-signal bg-signal"
                    style={delayVar(delay)}
                  >
                    <span className="size-1.5 bg-ink" />
                  </span>
                  <span className="absolute top-[7px] left-4 h-[1.5px] w-6 bg-line" />
                  <span className="absolute top-[4px] left-[38px] size-[5px] rounded-full border-[1.5px] border-line bg-ink" />
                  <div className="node-label" style={delayVar(delay)}>
                    <p className="font-display text-sm leading-4 text-text">{stage}</p>
                    <p className="mt-1.5 font-mono text-xs text-muted">{captions[i]}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <ol className="sr-only">
        {hero.stages.map((stage, i) => (
          <li key={stage}>
            {stage}: {captions[i]}
          </li>
        ))}
      </ol>
    </figure>
  );
}
