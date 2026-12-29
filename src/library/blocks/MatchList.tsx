import type { LucideIcon } from "lucide-react";
import Highlight from "./Highlight";

type Match = {
  title: string;
  description?: string;
  icon: LucideIcon;
  shortcut?: string;
};

export type MatchGroup = { title: string; matches: Match[] };

type Props = {
  id: string;
  query: string;
  groups: MatchGroup[];
};

/** Matches below a search field. The first one is selected, so Enter opens it. */
export default function MatchList({ id, query, groups }: Props) {
  const shown = groups.filter(({ matches }) => matches.length > 0);

  return (
    <div
      id={id}
      role="listbox"
      aria-label="Matches"
      className="flex flex-col gap-3 p-2 text-sm"
    >
      {shown.map(({ title, matches }, groupIndex) => (
        <div key={title} role="group" aria-label={title}>
          <p
            aria-hidden
            className="px-3 pb-1 pt-1.5 text-xs font-medium text-tpl-text-muted"
          >
            {title}
          </p>
          {matches.map((match, index) => {
            const isSelected = groupIndex === 0 && index === 0;
            const { icon: Icon } = match;

            return (
              <div
                key={match.title}
                role="option"
                aria-selected={isSelected}
                className={`flex gap-3 rounded-md px-3 py-2 ${
                  isSelected ? "bg-tpl-muted" : ""
                }`}
              >
                <Icon
                  size={18}
                  aria-hidden
                  className="mt-px shrink-0 text-tpl-text-muted"
                />
                <div className="min-w-0 grow">
                  <p className="line-clamp-2 [overflow-wrap:anywhere]">
                    <Highlight text={match.title} query={query} />
                  </p>
                  {match.description && (
                    <p className="truncate text-tpl-text-muted">
                      <Highlight text={match.description} query={query} />
                    </p>
                  )}
                </div>
                {match.shortcut && (
                  <kbd className="hidden shrink-0 font-sans text-xs leading-5 text-tpl-text-muted sm:block">
                    {match.shortcut}
                  </kbd>
                )}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
