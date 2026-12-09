import type { ReactNode } from "react";

export type RecordColumn = {
  label: string;
  /** Tailwind width class for the column, e.g. "w-28". Omit to share the remaining space. */
  width?: string;
  /** Applied to the body cells of this column. */
  className?: string;
};

export type RecordRow = {
  key: string;
  /** One node per column, in column order. */
  cells: ReactNode[];
  /** Mobile list: the same cells, laid out as a stack. Defaults to the cells in order. */
  stacked?: ReactNode;
};

type RecordTableProps = {
  caption: string;
  columns: RecordColumn[];
  rows: RecordRow[];
};

/** Hairline-separated records: a table from md up, a stacked list below. Used for every record group. */
export function RecordTable({ caption, columns, rows }: RecordTableProps) {
  return (
    <>
      <table className="mt-4 hidden w-full table-fixed border-collapse text-left md:table">
        <caption className="sr-only">{caption}</caption>
        <colgroup>
          {columns.map((c) => (
            <col key={c.label} className={c.width} />
          ))}
        </colgroup>
        <thead>
          <tr className="text-xs text-muted">
            {columns.map((c, i) => (
              <th key={c.label} scope="col" className={`pb-3 font-normal ${i < columns.length - 1 ? "pr-4" : ""}`}>
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.key} className="border-t border-line align-top">
              {r.cells.map((cell, i) => (
                <td
                  key={columns[i].label}
                  className={`py-4 ${i < columns.length - 1 ? "pr-4" : ""} ${columns[i].className ?? "text-text"}`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
          <tr className="border-t border-line">
            <td colSpan={columns.length} className="p-0" />
          </tr>
        </tbody>
      </table>

      <ul className="mt-4 md:hidden">
        {rows.map((r) => (
          <li key={r.key} className="rule-draw py-4 last:border-b last:border-b-line">
            {r.stacked ?? (
              <dl className="space-y-1">
                {r.cells.map((cell, i) => (
                  <div key={columns[i].label} className="flex gap-3">
                    <dt className="w-16 shrink-0 text-xs text-muted">{columns[i].label}</dt>
                    <dd className="text-text">{cell}</dd>
                  </div>
                ))}
              </dl>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}
