import { Section } from "@/components/ui/section";
import { award, hackathons } from "@/content/recognition";

export function Recognition() {
  return (
    <Section id="recognition" title="Recognition">
      <div>
        <h3 className="font-display text-3xl font-medium tracking-[-0.03em] text-text">{award.name}, twice</h3>
        <p className="mt-2 text-muted">{award.org}</p>
        <ul className="mt-4 space-y-1 text-text">
          {award.reasons.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
        <p className="mt-3 max-w-[60ch] text-sm text-muted">{award.context}</p>
      </div>

      <div className="mt-14">
        <h3 className="font-display text-lg font-medium tracking-[-0.02em] text-text">Hackathons</h3>

        <table className="mt-4 hidden w-full table-fixed border-collapse text-left md:table">
          <caption className="sr-only">Hackathon results, newest first</caption>
          <colgroup>
            <col className="w-28" />
            <col />
            <col className="w-[28%]" />
            <col className="w-[20%]" />
          </colgroup>
          <thead>
            <tr className="text-xs text-muted">
              <th scope="col" className="pb-3 pr-4 font-normal">
                Date
              </th>
              <th scope="col" className="pb-3 pr-4 font-normal">
                Event
              </th>
              <th scope="col" className="pb-3 pr-4 font-normal">
                Result
              </th>
              <th scope="col" className="pb-3 font-normal">
                Project
              </th>
            </tr>
          </thead>
          <tbody>
            {hackathons.map((h) => (
              <tr key={`${h.event}-${h.date}`} className="border-t border-line align-top">
                <td className="py-4 pr-4 font-mono text-xs text-muted tabular-nums">{h.date}</td>
                <th scope="row" className="py-4 pr-4 font-normal">
                  <span className="block text-text">{h.event}</span>
                  <span className="block text-sm text-muted">{h.host}</span>
                  {h.field ? <span className="block text-xs text-muted">{h.field}</span> : null}
                </th>
                <td className="py-4 pr-4 text-text">{h.result}</td>
                <td className="py-4 text-text">{h.project}</td>
              </tr>
            ))}
            <tr className="border-t border-line">
              <td colSpan={4} className="p-0" />
            </tr>
          </tbody>
        </table>

        <ul className="mt-4 md:hidden">
          {hackathons.map((h) => (
            <li key={`${h.event}-${h.date}`} className="border-t border-line py-4 last:border-b">
              <p className="font-mono text-xs text-muted tabular-nums">{h.date}</p>
              <p className="mt-1 text-text">
                {h.event} <span className="text-sm text-muted">{h.host}</span>
              </p>
              {h.field ? <p className="text-xs text-muted">{h.field}</p> : null}
              <p className="mt-1 text-text">{h.result}</p>
              <p className="text-sm text-muted">{h.project}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
