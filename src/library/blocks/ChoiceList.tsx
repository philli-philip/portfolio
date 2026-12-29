import type { Choice } from "../data/start";

/** One option out of a few, where each one needs a short explanation. */
export default function ChoiceList({
  name,
  label,
  choices,
}: {
  name: string;
  label: string;
  choices: Choice[];
}) {
  return (
    <fieldset className="flex flex-col gap-2 text-sm">
      <legend className="sr-only">{label}</legend>
      {choices.map(({ title, description, icon: Icon, selected }) => (
        <label
          key={title}
          className="flex gap-3 rounded-lg border border-tpl-border bg-tpl-surface px-3 py-3 has-[:checked]:border-tpl-accent has-[:checked]:bg-tpl-muted"
        >
          <Icon
            size={18}
            aria-hidden
            className="mt-px shrink-0 text-tpl-text-muted"
          />
          <span className="min-w-0 grow [overflow-wrap:anywhere]">
            <span className="block font-medium">{title}</span>
            <span className="block text-tpl-text-muted">{description}</span>
          </span>
          <input
            type="radio"
            name={name}
            defaultChecked={selected}
            className="mt-0.5 h-4 w-4 shrink-0 accent-[rgb(var(--tpl-accent))]"
          />
        </label>
      ))}
    </fieldset>
  );
}
