/**
 * Shared Open Graph frame (1200x630) for next/og ImageResponse.
 * Matches docs/DESIGN_SYSTEM.md: ink background, faint 48px grid, the
 * Idea -> Architecture -> Code -> Deploy trace in signal green.
 *
 * Fonts are bundled TTFs in src/assets/fonts (OFL), read from disk at module
 * scope, so images render offline at build time. No network at runtime.
 */
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { hero, site } from "@/content/site";
import { roleLine } from "@/lib/seo";

export const ogSize = { width: 1200, height: 630 } as const;

const C = {
  ink: "#080B0D",
  line: "#23332F",
  signal: "#36E6A0",
  text: "#E8F0ED",
  muted: "#91A29C",
} as const;

const fontDir = join(process.cwd(), "src/assets/fonts");
const fontsPromise = Promise.all([
  readFile(join(fontDir, "SpaceGrotesk-Medium.ttf")),
  readFile(join(fontDir, "JetBrainsMono-Medium.ttf")),
]);

const GRID = 48;
const PAD = 72;
const GRID_OPACITY = 0.6;

function Grid() {
  const cols = Math.ceil(ogSize.width / GRID);
  const rows = Math.ceil(ogSize.height / GRID);
  return (
    <div style={{ position: "absolute", top: 0, left: 0, width: ogSize.width, height: ogSize.height, display: "flex" }}>
      {Array.from({ length: cols }, (_, i) => (
        <div
          key={`c${i}`}
          style={{ position: "absolute", top: 0, left: i * GRID, width: 1, height: ogSize.height, background: C.line, opacity: GRID_OPACITY }}
        />
      ))}
      {Array.from({ length: rows }, (_, i) => (
        <div
          key={`r${i}`}
          style={{ position: "absolute", left: 0, top: i * GRID, width: ogSize.width, height: 1, background: C.line, opacity: GRID_OPACITY }}
        />
      ))}
    </div>
  );
}

/* Same board as the hero trace (components/hero/idea-trace.tsx), 1000 x 120 units. */
const R = 12;
const nodes = [
  { x: 8, y: 88 },
  { x: 258, y: 40 },
  { x: 508, y: 88 },
  { x: 758, y: 40 },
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

const TRACE_W = ogSize.width - PAD * 2; // 1056
const TRACE_H = Math.round((TRACE_W * 120) / 1000);

function Trace() {
  return (
    <div style={{ display: "flex", flexDirection: "column", width: TRACE_W }}>
      <svg width={TRACE_W} height={TRACE_H} viewBox="0 0 1000 120" fill="none">
        <path d="M758 40 H1000" stroke={C.line} strokeWidth={2} />
        <path d={litPath} stroke={C.signal} strokeWidth={2} />
        {nodes.map((n) => (
          <g key={n.x}>
            <rect x={n.x - 8} y={n.y - 8} width={16} height={16} fill={C.signal} />
            <rect x={n.x - 3} y={n.y - 3} width={6} height={6} fill={C.ink} />
          </g>
        ))}
      </svg>
      <div style={{ display: "flex", marginTop: 6 }}>
        {hero.stages.map((stage) => (
          <div
            key={stage}
            style={{ display: "flex", width: TRACE_W / 4, fontFamily: "JetBrains Mono", fontSize: 20, color: C.muted }}
          >
            {stage}
          </div>
        ))}
      </div>
    </div>
  );
}

type FrameProps = {
  /** Small line above the title. */
  eyebrow: string;
  title: string;
  subtitle: string;
  /** Larger title for the home card, smaller for long project taglines. */
  titleSize?: number;
};

function Frame({ eyebrow, title, subtitle, titleSize = 68 }: FrameProps) {
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: C.ink,
        padding: PAD,
        paddingTop: 64,
        paddingBottom: 48,
        fontFamily: "Space Grotesk",
        color: C.text,
      }}
    >
      <Grid />
      <div style={{ display: "flex", flexDirection: "column", maxWidth: 1000 }}>
        <div style={{ display: "flex", alignItems: "center", fontSize: 28, color: C.text }}>
          <div style={{ display: "flex", width: 12, height: 12, background: C.signal, marginRight: 16 }} />
          {eyebrow}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 36,
            fontSize: titleSize,
            lineHeight: 1.05,
            letterSpacing: "-0.035em",
            color: C.text,
          }}
        >
          {title}
        </div>
        <div style={{ display: "flex", marginTop: 24, fontSize: 30, lineHeight: 1.3, color: C.muted, maxWidth: 940 }}>
          {subtitle}
        </div>
      </div>
      <Trace />
    </div>
  );
}

export async function renderOgImage(props: FrameProps) {
  const [display, mono] = await fontsPromise;
  return new ImageResponse(<Frame {...props} />, {
    ...ogSize,
    fonts: [
      { name: "Space Grotesk", data: display, weight: 500, style: "normal" },
      { name: "JetBrains Mono", data: mono, weight: 500, style: "normal" },
    ],
  });
}

export const siteOgProps: FrameProps = {
  eyebrow: site.name,
  title: hero.headline,
  subtitle: roleLine,
  titleSize: 72,
};
