import type { RelatedGroup } from "../data/defineDataSet";
import { count } from "./format";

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
            {items.map((item) => (
              <li key={item.title} className="py-2.5 [overflow-wrap:anywhere]">
                <a
                  href="#"
                  className="underline decoration-tpl-border underline-offset-4"
                >
                  {item.title}
                </a>
                <p className="pt-0.5 text-tpl-text-muted">{item.description}</p>
              </li>
            ))}
          </ul>
          {total > items.length && (
            <a href="#" className="inline-block pt-1 font-medium">
              View all {count.format(total)}
            </a>
          )}
        </section>
      ))}
    </div>
  );
}
