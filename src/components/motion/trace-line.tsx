/**
 * The trace underline (P5). Put it inside an element that has the `trace-host` class.
 * `track` adds a resting hairline under the signal line.
 */
export function TraceLine({ track = false, className = "" }: { track?: boolean; className?: string }) {
  if (track) {
    return (
      <>
        <span aria-hidden="true" className={`trace-track ${className}`} />
        <span aria-hidden="true" className={`trace-line ${className}`} />
      </>
    );
  }
  return <span aria-hidden="true" className={`trace-line ${className}`} />;
}
