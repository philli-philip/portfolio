import type { LinkItem } from "../data/start";

/** The few things people start most often. All are equally important. */
export default function ActionTiles({ actions }: { actions: LinkItem[] }) {
  return (
    <ul className="grid grid-cols-2 gap-3 text-sm md:grid-cols-4">
      {actions.map(({ title, icon: Icon }) => (
        <li key={title}>
          <a
            href="#"
            className="flex h-full flex-col gap-3 rounded-lg border border-tpl-border bg-tpl-surface p-4 font-medium [overflow-wrap:anywhere]"
          >
            <Icon size={20} aria-hidden className="text-tpl-text-muted" />
            {title}
          </a>
        </li>
      ))}
    </ul>
  );
}
