import type { Group } from "../data/defineDataSet";
import BackLink from "./BackLink";
import { count } from "./format";

type Props = {
  /** Name of the area, such as "Customers". */
  title: string;
  /** Shows all items, and is the selected entry. */
  all: Group;
  sections: { title: string; groups: Group[] }[];
};

/** Replaces the main navigation inside one area, with a way back at the top. */
export default function AreaNavigation({ title, all, sections }: Props) {
  const entry = "flex justify-between gap-3 rounded-md px-3 py-2";

  return (
    <nav aria-label={title} className="flex flex-col gap-6 px-3 py-5 text-sm">
      <div className="flex flex-col gap-4 px-3">
        <BackLink label="Main menu" />
        <p className="text-base font-semibold">{title}</p>
      </div>
      <a
        href="#"
        aria-current="page"
        className={`${entry} -mt-3 bg-tpl-muted font-medium`}
      >
        {all.title}
        <span className="font-normal">{count.format(all.total)}</span>
      </a>
      {sections.map(({ title, groups }) => (
        <div key={title}>
          <h2 className="px-3 pb-1 font-semibold">{title}</h2>
          <ul>
            {groups.map((group) => (
              <li key={group.title}>
                <a href="#" className={`${entry} text-tpl-text-muted`}>
                  <span className="line-clamp-2 min-w-0 [overflow-wrap:anywhere]">
                    {group.title}
                  </span>
                  <span>{count.format(group.total)}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}
