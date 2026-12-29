import type { FieldSection, ListSection } from "../data/defineDataSet";
import FieldList from "./FieldList";
import ListSectionBlock from "./ListSection";

export default function FieldSections({
  sections,
}: {
  sections: (FieldSection | ListSection)[];
}) {
  return (
    <div className="flex flex-col gap-6">
      {sections.map((section) =>
        "items" in section ? (
          <ListSectionBlock key={section.title} section={section} />
        ) : (
          <section
            key={section.title}
            className="rounded-lg border border-tpl-border bg-tpl-surface px-4 pb-2 pt-5 sm:px-6"
          >
            <h2 className="pb-1 font-semibold">{section.title}</h2>
            <FieldList fields={section.fields} />
          </section>
        )
      )}
    </div>
  );
}
