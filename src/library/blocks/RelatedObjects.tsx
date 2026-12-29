import type { LinkedObject, RelatedGroup } from "../data/defineDataSet";
import { count, money } from "./format";

/** There is only little space beside the content. */
const maxItems = 3;

/** The latest linked objects of each kind, with a link to all of them. */
export default function RelatedObjects({ groups }: { groups: RelatedGroup[] }) {
  return (
    <div className="flex flex-col gap-6 text-sm">
      {groups.map(({ key, title, total, items }) => (
        <section
          key={key}
          className="rounded-lg border border-tpl-border bg-tpl-surface p-4"
        >
          <h2 className="font-semibold">{title}</h2>
          <ul className="divide-y divide-tpl-border">
            {items.slice(0, maxItems).map((item) => (
              <li key={item.title} className="py-2.5 [overflow-wrap:anywhere]">
                <a
                  href="#"
                  className="underline decoration-tpl-border underline-offset-4"
                >
                  {item.title}
                </a>
                <p className="pt-0.5 text-tpl-text-muted">{describe(item)}</p>
              </li>
            ))}
          </ul>
          {total > Math.min(items.length, maxItems) && (
            <a href="#" className="inline-block pt-1 font-medium">
              View all {count.format(total)}
            </a>
          )}
        </section>
      ))}
    </div>
  );
}

function describe({ description, amount, status }: LinkedObject) {
  return (
    description ??
    [amount === undefined ? undefined : money.format(amount), status]
      .filter(Boolean)
      .join(" · ")
  );
}
