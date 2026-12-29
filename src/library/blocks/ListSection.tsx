import type { ListSection as Section } from "../data/defineDataSet";
import { count } from "./format";
import ItemList from "./ItemList";

/** The latest linked objects as a section of a page, with a link to all of them. */
export default function ListSection({
  section,
  note,
}: {
  section: Section;
  /** Why the section is there, if that differs per person. */
  note?: string;
}) {
  const { title, total, columns, items, sort } = section;

  return (
    <section className="rounded-lg border border-tpl-border bg-tpl-surface pt-5 text-sm">
      <h2 className="px-4 pb-1 text-base font-semibold sm:px-6">{title}</h2>
      {note && <p className="px-4 text-tpl-text-muted sm:px-6">{note}</p>}
      <ItemList
        columns={columns}
        items={items}
        sort={sort}
        selectable={false}
        isDescending
        isInSection
      />
      {total > items.length && (
        <p className="border-t border-tpl-border px-4 py-3 sm:px-6">
          <a href="#" className="font-medium">
            View all {count.format(total)}
          </a>
        </p>
      )}
    </section>
  );
}
