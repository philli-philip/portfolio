import { SlidersHorizontal, X } from "lucide-react";
import type { Field } from "../data/defineDataSet";
import FieldValue from "./FieldValue";

/** The conditions of a result. Each can be removed without going back. */
export default function ConditionChips({
  conditions,
}: {
  conditions: Field[];
}) {
  return (
    <div className="flex flex-wrap items-center gap-2 text-sm">
      <ul aria-label="Conditions" className="contents">
        {conditions.map((field) => (
          <li
            key={field.key}
            className="flex min-w-0 max-w-full items-center rounded-md border border-tpl-border bg-tpl-surface pl-3"
          >
            <span className="min-w-0 truncate">
              <span className="text-tpl-text-muted">{field.label}</span>{" "}
              <FieldValue field={field} />
            </span>
            <button
              type="button"
              aria-label={`Remove condition: ${field.label}`}
              className="flex h-10 w-9 shrink-0 items-center justify-center text-tpl-text-muted"
            >
              <X size={14} aria-hidden />
            </button>
          </li>
        ))}
      </ul>
      <button
        type="button"
        className="flex h-10 items-center gap-2 px-3 font-medium"
      >
        <SlidersHorizontal size={16} aria-hidden />
        Edit conditions
      </button>
    </div>
  );
}
