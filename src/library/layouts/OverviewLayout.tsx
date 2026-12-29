import type { ReactNode } from "react";

type Props = {
  /** The way back, if the page was opened from another one. */
  navigation?: ReactNode;
  header: ReactNode;
  actions?: ReactNode;
  /** A few fixed groups of items. */
  tabs?: ReactNode;
  filters?: ReactNode;
  content: ReactNode;
  pagination?: ReactNode;
  /** Names of two areas, if they hold something else. */
  regions?: { filters?: string; pagination?: string };
};

/** A page for many items, inside the app. It grows by adding areas around the same content. */
export default function OverviewLayout({
  navigation,
  header,
  actions,
  tabs,
  filters,
  content,
  pagination,
  regions = {},
}: Props) {
  const width = "mx-auto w-full max-w-6xl px-4 sm:px-6";

  return (
    <>
      <div className="border-b border-tpl-border bg-tpl-surface">
        {navigation && (
          <div data-region="Back link" className="relative">
            <nav aria-label="Back" className={`${width} pt-3`}>
              {navigation}
            </nav>
          </div>
        )}
        <header data-region="Header" className="relative">
          <div
            className={`${width} flex flex-col gap-4 pb-5 ${
              navigation ? "pt-3" : "pt-5"
            } sm:flex-row sm:items-start sm:justify-between sm:gap-8`}
          >
            <div className={actions ? "min-w-0" : "w-full"}>{header}</div>
            {actions && (
              <div data-region="Actions" className="relative sm:shrink-0">
                {actions}
              </div>
            )}
          </div>
        </header>
        {tabs && (
          <div data-region="Tabs" className="relative">
            <div className={width}>{tabs}</div>
          </div>
        )}
      </div>

      <div className={`${width} flex flex-col gap-4 py-6`}>
        {filters && (
          <div data-region={regions.filters ?? "Filters"} className="relative">
            {filters}
          </div>
        )}
        <main data-region="Content" className="relative min-w-0">
          {content}
        </main>
        {pagination && (
          <div
            data-region={regions.pagination ?? "Pagination"}
            className="relative"
          >
            {pagination}
          </div>
        )}
      </div>
    </>
  );
}
