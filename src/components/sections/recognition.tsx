import { Section } from "@/components/ui/section";
import { RecordTable, type RecordColumn, type RecordRow } from "@/components/ui/record-table";
import { hackathons, intelAwards } from "@/content/recognition";

const groupHeading = "font-display text-lg font-medium tracking-[-0.02em] text-text";
const mono = "font-mono text-xs text-muted tabular-nums";

/* Both tables share one percentage grid: Award spans Date + Event, Count sits over Result, For over Project. */
const awardColumns: RecordColumn[] = [
  { label: "Award", width: "w-[45%]" },
  { label: "Count", width: "w-[27%]", className: "font-mono tabular-nums text-text" },
  { label: "For" },
];

const awardRows: RecordRow[] = intelAwards.awards.map((a) => ({
  key: a.name,
  cells: [a.name, `×${a.count}`, <span key="for" className="text-muted">{a.for}</span>],
  stacked: (
    <>
      <p className="text-text">
        {a.name} <span className="font-mono tabular-nums">×{a.count}</span>
      </p>
      <p className="mt-1 text-sm text-muted">{a.for}</p>
    </>
  ),
}));

const hackathonColumns: RecordColumn[] = [
  { label: "Date", width: "w-[15%]", className: mono },
  { label: "Event", width: "w-[30%]" },
  { label: "Result", width: "w-[27%]" },
  { label: "Project" },
];

const hackathonRows: RecordRow[] = hackathons.map((h) => ({
  key: `${h.event}-${h.date}`,
  cells: [
    h.date,
    <>
      <span className="block text-text">{h.event}</span>
      <span className="block text-sm text-muted">{h.host}</span>
      {h.field ? <span className="block text-xs text-muted">{h.field}</span> : null}
    </>,
    h.result,
    h.project,
  ],
  stacked: (
    <>
      <p className={mono}>{h.date}</p>
      <p className="mt-1 text-text">
        {h.event} <span className="text-sm text-muted">{h.host}</span>
      </p>
      {h.field ? <p className="text-xs text-muted">{h.field}</p> : null}
      <p className="mt-1 text-text">{h.result}</p>
      <p className="text-sm text-muted">{h.project}</p>
    </>
  ),
}));

export function Recognition() {
  return (
    <Section id="recognition" title="Recognition">
      <div>
        <h3 className={groupHeading}>{intelAwards.org}</h3>
        <RecordTable caption="Intel awards" columns={awardColumns} rows={awardRows} />
      </div>

      <div className="mt-14">
        <h3 className={groupHeading}>Hackathons</h3>
        <RecordTable caption="Hackathon results, newest first" columns={hackathonColumns} rows={hackathonRows} />
      </div>
    </Section>
  );
}
