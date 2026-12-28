import type { ReactNode } from "react";

type Props = {
  /** The way back to where the page was opened from. */
  navigation: ReactNode;
  header: ReactNode;
  actions: ReactNode;
  /** For large objects: splits the content into several views. */
  tabs?: ReactNode;
  content: ReactNode;
  /** Beside the content from `lg` upwards, otherwise below it. */
  side?: ReactNode;
};

/**
 * A page of its own, which scrolls as a whole. With `side` it gets wider, so
 * the content keeps a readable width.
 */
export default function PageLayout({
  navigation,
  header,
  actions,
  tabs,
  content,
  side,
}: Props) {
  const width = `mx-auto w-full px-4 sm:px-6 ${
    side ? "max-w-6xl" : "max-w-4xl"
  }`;

  return (
    <div className="min-h-screen bg-tpl-canvas text-tpl-text">
      <div className="border-b border-tpl-border bg-tpl-surface lg:sticky lg:top-0 lg:z-10 lg:w-full">
        <div data-region="Navigation" className="relative">
          <nav aria-label="Back" className={`${width} pt-3`}>
            {navigation}
          </nav>
        </div>
        <header data-region="Header" className="relative">
          <div
            className={`${width} flex flex-col gap-5 pb-6 pt-3 lg:flex-row lg:items-start lg:justify-between lg:gap-8`}
          >
            <div className="min-w-0">{header}</div>
            <div data-region="Actions" className="relative lg:shrink-0">
              {actions}
            </div>
          </div>
        </header>
        {tabs && (
          <div data-region="Tabs" className="relative">
            <div className={width}>{tabs}</div>
          </div>
        )}
      </div>

      <div
        className={`${width} grid gap-6 py-6 ${
          side ? "lg:grid-cols-[minmax(0,1fr)_18rem]" : ""
        }`}
      >
        <main data-region="Content" className="relative min-w-0">
          {content}
        </main>
        {side && (
          <aside data-region="Linked objects" className="relative min-w-0">
            {side}
          </aside>
        )}
      </div>
    </div>
  );
}
