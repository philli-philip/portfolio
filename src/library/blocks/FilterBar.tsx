import {
  ArrowDownAZ,
  ChevronDown,
  Search,
  SlidersHorizontal,
} from "lucide-react";

type Props = { filters: string[]; sort: string };

const control =
  "flex min-h-[2.5rem] items-center gap-2 rounded-md border border-tpl-border bg-tpl-surface px-3 text-sm";

/** Everything that changes which items are shown, and in which order. Below `md`, the filters move behind one button. */
export default function FilterBar({ filters, sort }: Props) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="relative w-full md:w-auto md:min-w-[12rem] md:max-w-xs md:grow">
        <Search
          size={16}
          aria-hidden
          className="absolute left-3 top-3 text-tpl-text-muted"
        />
        {/* 16px on small screens, as iOS zooms into inputs with smaller text. */}
        <input
          type="search"
          aria-label="Search"
          placeholder="Search"
          className="min-h-[2.5rem] w-full rounded-md border border-tpl-text-muted bg-tpl-surface pl-9 pr-3 text-base placeholder:text-tpl-text-muted sm:text-sm"
        />
      </div>

      <button type="button" className={`${control} md:hidden`}>
        <SlidersHorizontal size={16} aria-hidden />
        Filters
      </button>
      {filters.map((filter) => (
        <button
          key={filter}
          type="button"
          className={`${control} hidden md:flex`}
        >
          {filter}
          <ChevronDown size={16} aria-hidden />
        </button>
      ))}

      <button type="button" className={`${control} md:ml-auto`}>
        <ArrowDownAZ size={16} aria-hidden />
        <span className="sr-only">Sorted by</span>
        {sort}
      </button>
    </div>
  );
}
