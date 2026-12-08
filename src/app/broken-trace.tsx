/** A trace that stops short: one lit node, a run that draws, a dim run, an open end. */
export function BrokenTrace({ animated = true }: { animated?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 320 24"
      className={`${animated ? "bt-animated" : ""} w-64 overflow-visible`}
      fill="none"
    >
      <path
        d="M8 12 H200"
        className="bt-lit"
        pathLength={1}
        stroke="var(--color-signal)"
        strokeWidth={1.5}
      />
      <path
        d="M200 12 H260"
        className="bt-dashed"
        stroke="var(--color-line)"
        strokeWidth={1.5}
        strokeDasharray="4 4"
      />
      <rect x="0" y="4" width="16" height="16" className="bt-node" />
      <rect x="5" y="9" width="6" height="6" fill="var(--color-ink)" />
      <circle
        cx="266"
        cy="12"
        r="4"
        className="bt-via"
        fill="var(--color-ink)"
        stroke="var(--color-line)"
        strokeWidth={1.5}
      />
    </svg>
  );
}
