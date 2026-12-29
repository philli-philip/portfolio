import type { Field } from "../data/defineDataSet";
import FieldValue from "./FieldValue";

export default function FieldList({ fields }: { fields: Field[] }) {
  return (
    <dl className="divide-y divide-tpl-border text-sm">
      {fields.map((field) => (
        <div
          key={field.key}
          className="grid gap-x-4 gap-y-0.5 py-3 sm:grid-cols-[8rem_minmax(0,1fr)]"
        >
          <dt className="text-tpl-text-muted">{field.label}</dt>
          <dd className="[overflow-wrap:anywhere]">
            <FieldValue field={field} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
