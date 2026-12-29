import type { Suggestion } from "../data/start";

const button =
  "min-h-[2.5rem] rounded-md px-4 py-2 text-sm font-medium leading-tight";

/** Habits the app could take over. Each one says why it is shown, and can be declined. */
export default function Suggestions({
  suggestions,
}: {
  suggestions: Suggestion[];
}) {
  return (
    <section className="rounded-lg border border-tpl-border bg-tpl-surface pt-5 text-sm">
      <h2 className="px-4 text-base font-semibold sm:px-6">
        What the app could do for you
      </h2>
      <ul className="divide-y divide-tpl-border">
        {suggestions.map(
          ({ title, description, reason, action, icon: Icon }) => (
            <li key={title} className="flex gap-3 px-4 py-4 sm:px-6">
              <Icon
                size={18}
                aria-hidden
                className="mt-px shrink-0 text-tpl-text-muted"
              />
              <div className="min-w-0 grow [overflow-wrap:anywhere]">
                <h3 className="font-medium">{title}</h3>
                <p className="pt-0.5">{description}</p>
                <p className="pt-0.5 text-tpl-text-muted">Why: {reason}</p>
                <div className="flex flex-wrap gap-2 pt-3">
                  <button
                    type="button"
                    className={`${button} border border-tpl-border`}
                  >
                    {action}
                  </button>
                  <button
                    type="button"
                    aria-label={`No thanks: ${title}`}
                    className={`${button} text-tpl-text-muted`}
                  >
                    No thanks
                  </button>
                </div>
              </div>
            </li>
          )
        )}
      </ul>
    </section>
  );
}
