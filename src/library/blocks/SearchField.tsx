import { Search, X } from "lucide-react";

type Props = {
  query?: string;
  placeholder?: string;
  /** Shown while the field is empty. */
  shortcut?: string;
  /** Id of the matches that belong to the field, while they are shown. */
  matchesId?: string;
  /** Without a border, if the field is part of a panel. */
  isPlain?: boolean;
};

export default function SearchField({
  query = "",
  placeholder = "Search",
  shortcut,
  matchesId,
  isPlain,
}: Props) {
  return (
    <div
      className={`relative w-full bg-tpl-surface ${
        isPlain ? "" : "rounded-md border border-tpl-text-muted"
      }`}
    >
      <Search
        size={16}
        aria-hidden
        className="absolute left-3 top-3 text-tpl-text-muted"
      />
      {/* 16px on small screens, as iOS zooms into inputs with smaller text. */}
      <input
        type="text"
        role={matchesId ? "combobox" : "searchbox"}
        aria-expanded={matchesId ? true : undefined}
        aria-controls={matchesId}
        aria-label="Search"
        placeholder={placeholder}
        defaultValue={query}
        className="h-10 w-full rounded-md bg-transparent pl-9 pr-10 text-base outline-none placeholder:text-tpl-text-muted sm:text-sm"
      />
      {query ? (
        <button
          type="button"
          aria-label="Clear search"
          className="absolute right-0 top-0 flex h-10 w-10 items-center justify-center text-tpl-text-muted"
        >
          <X size={16} aria-hidden />
        </button>
      ) : (
        shortcut && (
          <kbd className="absolute right-3 top-3 hidden font-sans text-xs text-tpl-text-muted sm:block">
            {shortcut}
          </kbd>
        )
      )}
    </div>
  );
}
