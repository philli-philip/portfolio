import type { RecordSearchExample } from "../data/transactions";

const control =
  "block h-10 w-full rounded-md border border-tpl-text-muted bg-tpl-surface px-3 text-base placeholder:text-tpl-text-muted sm:text-sm";

/** All conditions can be left out, so none of them is marked as optional. */
export default function ConditionForm({
  form,
}: {
  form: RecordSearchExample["form"];
}) {
  return (
    <div className="grid gap-x-4 gap-y-5 rounded-lg border border-tpl-border bg-tpl-surface p-4 sm:grid-cols-2 sm:p-6">
      {form.map(({ key, label, type, field }) => (
        <div key={key} className="min-w-0">
          <label htmlFor={key} className="block pb-1.5 text-sm font-medium">
            {label}
            {type === "money" && " in €"}
          </label>
          {type === "status" ? (
            <select id={key} className={control}>
              <option>{field?.value ?? "Any"}</option>
            </select>
          ) : (
            <input
              id={key}
              type={type === "date" ? "date" : "text"}
              inputMode={type === "money" ? "numeric" : undefined}
              placeholder="Any"
              defaultValue={field?.value}
              className={control}
            />
          )}
        </div>
      ))}
    </div>
  );
}
