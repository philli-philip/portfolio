import type { Change } from "../data/approvals";
import FieldValue from "./FieldValue";

/** Every changed attribute, with its current and its new value. */
export default function ChangeList({ changes }: { changes: Change[] }) {
  const row = "grid grid-cols-[3rem_minmax(0,1fr)] gap-2";

  return (
    <dl className="divide-y divide-tpl-border text-sm">
      {changes.map(({ before, after }) => (
        <div
          key={after.key}
          className="grid gap-x-4 gap-y-1 py-3 sm:grid-cols-[8rem_minmax(0,1fr)]"
        >
          <dt className="text-tpl-text-muted">{after.label}</dt>
          <dd className="flex flex-col gap-1 [overflow-wrap:anywhere]">
            <span className={`${row} text-tpl-text-muted`}>
              <span>Now</span>
              <span>
                <FieldValue field={before} />
              </span>
            </span>
            <span className={`${row} font-medium`}>
              <span>New</span>
              <span>
                <FieldValue field={after} />
              </span>
            </span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
