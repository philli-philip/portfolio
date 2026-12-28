import type { Field } from "../data/defineDataSet";

const money = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

const date = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeZone: "UTC",
});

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

function FieldValue({ field }: { field: Field }) {
  const link = "underline decoration-tpl-border underline-offset-4";

  switch (field.type) {
    case "money":
      return <>{money.format(field.value)}</>;
    case "date":
      return <>{date.format(new Date(field.value))}</>;
    case "email":
      return (
        <a className={link} href={`mailto:${field.value}`}>
          {field.value}
        </a>
      );
    case "url":
      return (
        <a className={link} href={`https://${field.value}`}>
          {field.value}
        </a>
      );
    default:
      return <>{field.value}</>;
  }
}
