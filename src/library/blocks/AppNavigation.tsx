import { CircleUser, type LucideIcon } from "lucide-react";
import type { App } from "../data/app";

type Props = {
  app: App;
  /** Title of the entry or sub-item the page belongs to, if there is one. */
  current?: string;
};

/** The main areas of the app, with settings and account at the bottom. */
export default function AppNavigation({ app, current }: Props) {
  return (
    <nav
      aria-label="Main"
      className="flex min-h-full flex-col gap-6 px-3 pb-5 text-sm"
    >
      <ul className="grow">
        {app.navigation.map((entry) => (
          <Entry key={entry.title} {...entry} current={current} />
        ))}
      </ul>
      <ul>
        {app.secondary.map((entry) => (
          <Entry key={entry.title} {...entry} />
        ))}
        <Entry title={app.account} icon={CircleUser} />
      </ul>
    </nav>
  );
}

function Entry({
  title,
  icon: Icon,
  subItems = [],
  current,
}: {
  title: string;
  icon: LucideIcon;
  subItems?: string[];
  current?: string;
}) {
  const isCurrent = title === current;
  const isOpen =
    subItems.length > 0 && [title, ...subItems].some((t) => t === current);

  return (
    <li>
      <a
        href="#"
        aria-current={isCurrent ? "page" : undefined}
        className={`flex gap-3 rounded-md px-3 py-2 ${
          isCurrent ? "bg-tpl-muted font-medium" : "text-tpl-text-muted"
        }`}
      >
        <Icon size={18} aria-hidden className="mt-px shrink-0" />
        <span className="line-clamp-2 min-w-0 [overflow-wrap:anywhere]">
          {title}
        </span>
      </a>
      {isOpen && (
        <ul>
          {subItems.map((subItem) => (
            <li key={subItem}>
              {/* Lines up with the text of the entry above. */}
              <a
                href="#"
                aria-current={subItem === current ? "page" : undefined}
                className={`block rounded-md py-2 pl-[2.625rem] pr-3 [overflow-wrap:anywhere] ${
                  subItem === current
                    ? "bg-tpl-muted font-medium"
                    : "text-tpl-text-muted"
                }`}
              >
                {subItem}
              </a>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}
