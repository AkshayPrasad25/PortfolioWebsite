import type { CSSProperties } from "react";
import { InView } from "@/components/motion";
import type { Project } from "@/content/projects";

type Node = Project["flow"][number];

const toneBorder: Record<NonNullable<Node["tone"]>, string> = {
  plain: "border-line",
  current: "border-wire",
  signal: "border-signal",
};

const GRID_MASK =
  "radial-gradient(ellipse 70% 80% at 50% 50%, #000 40%, transparent 100%)";

const GAP = "2.5rem";
const STEP_MS = 340;
const START_MS = 300;
const V_TOTAL_MS = 1200;

function chunk<T>(items: T[], size: number): T[][] {
  const rows: T[][] = [];
  for (let i = 0; i < items.length; i += size)
    rows.push(items.slice(i, i + size));
  return rows;
}

/** Node g is reached by connector g - 1; the first node acknowledges at the start. */
const ackAt = (g: number) =>
  g === 0 ? START_MS : (g - 1) * STEP_MS + START_MS + 260;

const vars = (v: Record<string, string | number>) => v as CSSProperties;

/** `ack` is when the pulse reaches this node, in ms from the diagram entering view. */
function NodeBox({
  node,
  ack,
  wide,
}: {
  node: Node;
  ack: number;
  wide?: boolean;
}) {
  return (
    <div
      className={`sf-node h-full rounded-[3px] border bg-surface p-3 ${toneBorder[node.tone ?? "plain"]}`}
      style={vars({ "--ack": `${ack}ms` })}
    >
      <p className="font-mono text-xs text-text">{node.label}</p>
      <p className={`mt-1.5 text-xs text-muted ${wide ? "" : "max-w-[22ch]"}`}>
        {node.detail}
      </p>
    </div>
  );
}

/**
 * Draws a project's flow as a diagram: left to right on md+, wrapping after
 * four nodes with an orthogonal turn, and a vertical stack below md.
 * Static. The same content is available to screen readers as an ordered list.
 */
export function SystemFlow({ project }: { project: Project }) {
  const nodes = project.flow;
  const perRow = nodes.length <= 4 ? nodes.length : Math.ceil(nodes.length / 2);
  const rows = chunk(nodes, perRow);
  const colOffset = `calc((100% - ${perRow - 1} * ${GAP}) / ${perRow} / 2)`;

  return (
    <figure className="m-0">
      <InView amount={0.4} className="relative py-6 sm:py-8" aria-hidden="true">
        <div
          className="bg-grid pointer-events-none absolute -inset-x-4 inset-y-0"
          style={{ maskImage: GRID_MASK, WebkitMaskImage: GRID_MASK }}
        />
        <div className="relative">
          {/* md and up */}
          <div className="hidden md:block">
            {rows.map((row, r) => (
              <div key={r}>
                {r > 0 ? (
                  <div className="relative h-10">
                    <div
                      className="absolute inset-y-0"
                      style={{ left: colOffset, right: colOffset }}
                    >
                      <div
                        className="sf-connector absolute top-0 right-0 h-1/2 w-px bg-muted/50"
                        style={vars({
                          "--k": r * perRow - 1,
                          "--sub": "0ms",
                          "--seg": "40ms",
                          "--gap": "1.25rem",
                        })}
                      >
                        <span
                          className="sf-pulse sf-turn sf-pulse-down"
                        />
                      </div>
                      <div
                        className="sf-connector sf-turn-h absolute top-1/2 right-0 left-0 h-px bg-muted/50"
                        style={vars({ "--k": r * perRow - 1, "--sub": "40ms", "--seg": "180ms" })}
                      >
                        <span
                          className="sf-pulse sf-turn sf-pulse-back"
                        />
                      </div>
                      <div
                        className="sf-connector absolute bottom-0 left-0 h-1/2 w-px bg-muted/50"
                        style={vars({
                          "--k": r * perRow - 1,
                          "--sub": "220ms",
                          "--seg": "40ms",
                          "--gap": "1.25rem",
                        })}
                      >
                        <span
                          className="sf-pulse sf-turn sf-pulse-down"
                        />
                      </div>
                      <div className="absolute bottom-0 left-0 size-0 -translate-x-[3.5px] border-x-4 border-t-[6px] border-x-transparent border-t-muted/70" />
                    </div>
                  </div>
                ) : null}
                <div
                  className="grid"
                  style={{
                    gridTemplateColumns: `repeat(${perRow}, minmax(0, 1fr))`,
                    columnGap: GAP,
                  }}
                >
                  {row.map((node, i) => {
                    const g = r * perRow + i;
                    return (
                      <div key={node.label} className="relative">
                        <NodeBox node={node} ack={ackAt(g)} />
                        {i < row.length - 1 ? (
                          <>
                            <div
                              className="sf-connector absolute top-1/2 left-full h-px bg-muted/50"
                              style={vars({
                                width: GAP,
                                "--k": g,
                                "--gap": GAP,
                              })}
                            >
                              <span className="sf-pulse" />
                            </div>
                            <div className="absolute top-1/2 left-full size-0 -translate-y-1/2 translate-x-[calc(2.5rem-6px)] border-y-4 border-l-[6px] border-y-transparent border-l-muted/70" />
                          </>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* below md */}
          <div className="relative md:hidden">
            <div
              className="sf-connector sf-vline absolute top-3 bottom-3 left-[3px] w-px bg-muted/50"
            >
              <span className="sf-pulse sf-pulse-line" />
            </div>
            <div className="space-y-5">
              {nodes.map((node, i) => (
                <div key={node.label} className="relative pl-6">
                  <span className="absolute top-4 left-0 size-[7px] border border-line bg-ink" />
                  <NodeBox
                    node={node}
                    wide
                    ack={
                      START_MS +
                      (nodes.length > 1
                        ? (i / (nodes.length - 1)) * V_TOTAL_MS
                        : 0)
                    }
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </InView>
      <figcaption className="sr-only">
        How {project.name} works, in order.
      </figcaption>
      <ol className="sr-only">
        {nodes.map((node) => (
          <li key={node.label}>
            {node.label}: {node.detail}
          </li>
        ))}
      </ol>
    </figure>
  );
}
