import { ChevronLeft, ChevronRight } from "lucide-react";
import { count } from "./format";

/** The first page is shown, so there is no way back yet. */
export default function Pagination({
  shown,
  total,
}: {
  shown: number;
  total: number;
}) {
  const button =
    "flex h-10 w-10 items-center justify-center rounded-md border border-tpl-border bg-tpl-surface disabled:text-tpl-text-muted disabled:opacity-50";

  return (
    <nav
      aria-label="Pages"
      className="flex items-center justify-between gap-4 text-sm"
    >
      <p>
        1–{count.format(shown)} of {count.format(total)}
      </p>
      <div className="flex gap-2">
        <button
          type="button"
          aria-label="Previous page"
          disabled
          className={button}
        >
          <ChevronLeft size={16} aria-hidden />
        </button>
        <button type="button" aria-label="Next page" className={button}>
          <ChevronRight size={16} aria-hidden />
        </button>
      </div>
    </nav>
  );
}
