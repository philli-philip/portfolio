import type { RelatedGroup } from "../data/defineDataSet";
import { count } from "./format";

/** The overview, followed by one tab per kind of linked object. */
export default function ObjectTabs({ groups }: { groups: RelatedGroup[] }) {
  const tab = "shrink-0 whitespace-nowrap border-b-2 pb-3 pt-1";

  return (
    <nav
      aria-label="Views"
      className="flex gap-6 overflow-x-auto text-sm font-medium"
    >
      <a href="#" aria-current="page" className={`${tab} border-tpl-accent`}>
        Overview
      </a>
      {groups.map(({ key, title, total }) => (
        <a
          key={key}
          href="#"
          className={`${tab} border-transparent text-tpl-text-muted`}
        >
          {title} <span className="font-normal">{count.format(total)}</span>
        </a>
      ))}
    </nav>
  );
}
