import type { FormSection } from "../data/defineDataSet";
import FormFields from "./FormFields";

export default function FormSections({
  sections,
}: {
  sections: FormSection[];
}) {
  return (
    <div className="flex flex-col gap-6">
      {sections.map(({ title, fields }) => (
        <section
          key={title}
          className="rounded-lg border border-tpl-border bg-tpl-surface px-4 py-5 sm:px-6"
        >
          <h2 className="pb-4 font-semibold">{title}</h2>
          <FormFields fields={fields} />
        </section>
      ))}
    </div>
  );
}
