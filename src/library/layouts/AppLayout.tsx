import type { ReactNode } from "react";
import { Menu, Search } from "lucide-react";

type Props = {
  /** Above the navigation, stays in place while it scrolls. */
  top?: ReactNode;
  /** The main navigation, or the one of an area that replaces it. */
  navigation: ReactNode;
  /** Below `lg` the navigation moves behind a button, next to this title. */
  mobileTitle: string;
  /** Name in the catalog's overlay. Left out if the page is behind a dialog. */
  region?: string;
  children: ReactNode;
};

/** The app around a page. There is only ever one sidebar. */
export default function AppLayout({
  top,
  navigation,
  mobileTitle,
  region,
  children,
}: Props) {
  return (
    <div className="isolate min-h-screen bg-tpl-canvas text-tpl-text lg:grid lg:grid-cols-[15rem_minmax(0,1fr)]">
      <aside
        data-region={region}
        className="relative border-b border-tpl-border bg-tpl-surface lg:z-20 lg:border-b-0 lg:border-r"
      >
        <div className="flex items-center gap-2 px-2 py-2 sm:px-4 lg:hidden">
          <button
            type="button"
            aria-label="Open navigation"
            aria-expanded={false}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md"
          >
            <Menu size={20} aria-hidden />
          </button>
          <p className="grow truncate text-sm font-medium">{mobileTitle}</p>
          <button
            type="button"
            aria-label="Search"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md"
          >
            <Search size={20} aria-hidden />
          </button>
        </div>
        <div className="hidden lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col">
          {top}
          <div className="min-h-0 grow overflow-y-auto">{navigation}</div>
        </div>
      </aside>

      <div className="min-w-0">{children}</div>
    </div>
  );
}
