import { count } from "./format";

/** The first tab is the selected one. */
export default function Tabs({
  tabs,
}: {
  /** A total can also be a text, such as "10,000+". */
  tabs: { title: string; total?: number | string }[];
}) {
  const tab = "shrink-0 whitespace-nowrap border-b-2 pb-3 pt-1";

  return (
    <nav
      aria-label="Views"
      className="flex gap-6 overflow-x-auto text-sm font-medium"
    >
      {tabs.map(({ title, total }, index) => (
        <a
          key={title}
          href="#"
          aria-current={index === 0 ? "page" : undefined}
          className={`${tab} ${
            index === 0
              ? "border-tpl-accent"
              : "border-transparent text-tpl-text-muted"
          }`}
        >
          {title}
          {total !== undefined && (
            <>
              {" "}
              <span className="font-normal">
                {typeof total === "number" ? count.format(total) : total}
              </span>
            </>
          )}
        </a>
      ))}
    </nav>
  );
}
