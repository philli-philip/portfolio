import type { FieldSection } from "../data/defineDataSet";
import FieldList from "./FieldList";

export default function FieldSections({
  sections,
}: {
  sections: FieldSection[];
}) {
  return (
    <div className="flex flex-col gap-6">
      {sections.map(({ title, fields }) => (
        <section
          key={title}
          className="rounded-lg border border-tpl-border bg-tpl-surface px-4 pb-2 pt-5 sm:px-6"
        >
          <h2 className="pb-1 font-semibold">{title}</h2>
          <FieldList fields={fields} />
        </section>
      ))}
    </div>
  );
}
