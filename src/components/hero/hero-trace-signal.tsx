/**
 * P11 idle signal: a short bright dash that runs the lit trace once every 7 s while the hero is on screen.
 * Plays only under an InView ancestor whose data-inview is "true" (see .idle-signal in globals.css).
 */
export function HeroTraceSignal({ d, strokeWidth }: { d: string; strokeWidth: number }) {
  return (
    <path
      d={d}
      className="idle-signal"
      stroke="var(--color-text)"
      strokeWidth={strokeWidth}
      pathLength={1}
      strokeDasharray="0.05 1"
      strokeDashoffset={0.05}
    />
  );
}
