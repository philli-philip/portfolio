import type { Field } from "../data/defineDataSet";
import { money } from "./format";

const date = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeZone: "UTC",
});

export default function FieldValue({ field }: { field: Field }) {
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
