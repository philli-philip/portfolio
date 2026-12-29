import type { ReactNode } from "react";

/** `region` is the name in the catalog's overlay. */
type Area = { region: string; content: ReactNode };

type Props = {
  header: ReactNode;
  actions?: ReactNode;
  /** Part of the header, such as a search field. */
  lead?: Area;
  /** The most important one first, as they stack on small screens. */
  areas: Area[];
  /** Beside the areas from `xl` upwards, otherwise below them. */
  side?: Area;
};

/** The first page of an app. It has no way back, and scrolls as a whole. */
export default function StartLayout({
  header,
  actions,
  lead,
  areas,
  side,
}: Props) {
  const width = "mx-auto w-full max-w-6xl px-4 sm:px-6";

  return (
    <>
      <div className="border-b border-tpl-border bg-tpl-surface">
        <header data-region="Header" className="relative">
          <div
            className={`${width} flex flex-col gap-4 py-5 sm:flex-row sm:items-start sm:justify-between sm:gap-8`}
          >
            <div className="min-w-0">{header}</div>
            {actions && (
              <div data-region="Actions" className="relative sm:shrink-0">
                {actions}
              </div>
            )}
          </div>
        </header>
        {lead && (
          <div data-region={lead.region} className="relative">
            <div className={`${width} pb-6 pt-1`}>{lead.content}</div>
          </div>
        )}
      </div>

      <div
        className={`${width} grid gap-6 py-6 ${
          side ? "xl:grid-cols-[minmax(0,1fr)_18rem]" : ""
        }`}
      >
        <main className="flex min-w-0 flex-col gap-6">
          {areas.map(({ region, content }) => (
            <div key={region} data-region={region} className="relative">
              {content}
            </div>
          ))}
        </main>
        {side && (
          <aside data-region={side.region} className="relative min-w-0">
            {side.content}
          </aside>
        )}
      </div>
    </>
  );
}
