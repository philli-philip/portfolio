import { MoreVertical } from "lucide-react";
import type { Field, OverviewExample } from "../data/defineDataSet";
import FieldValue from "./FieldValue";

/** What the table and the stacked rows need. Both show the same parts of an item. */
export type ItemsProps = Pick<
  OverviewExample,
  "columns" | "items" | "sort" | "selectable"
> & {
  /** Newest or largest first */
  isDescending?: boolean;
  /** Inside a section, which already has a frame */
  isInSection?: boolean;
};

export function ItemStatus({ status }: { status?: string }) {
  if (!status) return <Missing />;
  return (
    <span className="inline-block rounded-md bg-tpl-muted px-2 py-0.5 text-sm">
      {status}
    </span>
  );
}

export function ItemValue({ field }: { field?: Field }) {
  return field ? <FieldValue field={field} /> : <Missing />;
}

function Missing() {
  return (
    <>
      <span aria-hidden className="text-tpl-text-muted">
        –
      </span>
      <span className="sr-only">Not set</span>
    </>
  );
}

export function ItemCheckbox({ title }: { title: string }) {
  return (
    <input
      type="checkbox"
      aria-label={`Select ${title}`}
      className="mt-0.5 h-4 w-4 shrink-0 accent-[rgb(var(--tpl-accent))]"
    />
  );
}

export function ItemMenu({ title }: { title: string }) {
  return (
    <button
      type="button"
      aria-label={`Actions for ${title}`}
      className="-my-1.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md"
    >
      <MoreVertical size={16} aria-hidden />
    </button>
  );
}

/** Attributes with their labels, where there are no column headers. */
export function ItemFields({
  columns,
  fields,
}: {
  columns: OverviewExample["columns"]["attributes"];
  fields: (Field | undefined)[];
}) {
  return (
    <dl className="flex flex-col gap-1.5 text-sm">
      {columns.map(({ key, label }, index) => (
        <div key={key} className="grid grid-cols-[7rem_minmax(0,1fr)] gap-3">
          <dt className="text-tpl-text-muted">{label}</dt>
          <dd className="line-clamp-2 [overflow-wrap:anywhere]">
            <ItemValue field={fields[index]} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
