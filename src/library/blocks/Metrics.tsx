import type { Metric } from "../data/start";
import { count } from "./format";

/** Up to four numbers, each a card that leads to the list it counts. */
export default function Metrics({ metrics }: { metrics: Metric[] }) {
  return (
    <ul className="grid grid-cols-2 gap-3 text-sm md:grid-cols-4 md:gap-4">
      {metrics.map(({ label, value, comparison }) => (
        // The rows are shared, so numbers line up even if a label is longer.
        <li key={label} className="row-span-3 grid grid-rows-subgrid gap-y-0">
          <a
            href="#"
            className="row-span-3 grid grid-rows-subgrid gap-y-0 rounded-lg border border-tpl-border bg-tpl-surface p-4 [overflow-wrap:anywhere]"
          >
            <span>{label}</span>
            <span className="py-1 text-2xl font-semibold sm:text-3xl">
              {count.format(value)}
            </span>
            <span className="text-tpl-text-muted">{comparison}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
