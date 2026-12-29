import { approximateCount, count } from "./format";

/** Loads in batches. Page numbers make no sense with thousands of pages. */
export default function LoadMore({
  shown,
  total,
}: {
  shown: number;
  total: number;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 text-sm">
      <p>
        {count.format(shown)} of {approximateCount(total)}
      </p>
      <button
        type="button"
        className="min-h-[2.5rem] rounded-md border border-tpl-border bg-tpl-surface px-4 py-2 font-medium"
      >
        Load more
      </button>
    </div>
  );
}
