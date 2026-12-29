import type { LinkItem } from "../data/start";

/** Links to objects or pages of different kinds, told apart by their icon. */
export default function LinkList({
  title,
  links,
}: {
  title: string;
  links: LinkItem[];
}) {
  return (
    <section className="rounded-lg border border-tpl-border bg-tpl-surface pb-2 pt-4 text-sm">
      <h2 className="px-4 pb-1 text-base font-semibold">{title}</h2>
      <ul>
        {links.map(({ title, description, icon: Icon }) => (
          <li key={title}>
            <a href="#" className="flex gap-3 px-4 py-2">
              <Icon
                size={18}
                aria-hidden
                className="mt-px shrink-0 text-tpl-text-muted"
              />
              <span className="min-w-0 grow">
                <span className="line-clamp-2 [overflow-wrap:anywhere]">
                  {title}
                </span>
                {description && (
                  <span className="block truncate text-tpl-text-muted">
                    {description}
                  </span>
                )}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
