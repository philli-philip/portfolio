import type { ReactNode } from "react";
import { X } from "lucide-react";

type Props = {
  /** The page the drawer was opened from. It stays visible from `sm` upwards. */
  behind: ReactNode;
  /** Names the drawer for screen readers, usually with the title in the header. */
  label: string;
  header: ReactNode;
  content: ReactNode;
  /** Names the scrollable content for screen readers. */
  contentLabel?: string;
  actions: ReactNode;
};

/**
 * A panel on the right that keeps the page behind it in view.
 * Below `sm` it fills the screen. Header and actions stay in place while the
 * content scrolls.
 *
 * `data-region` names an area for the catalog's overlay. It has no effect
 * elsewhere, and needs a positioned element that does not scroll itself.
 */
export default function DrawerLayout({
  behind,
  label,
  header,
  content,
  contentLabel = "Details",
  actions,
}: Props) {
  return (
    <div className="relative h-screen overflow-hidden bg-tpl-canvas text-tpl-text">
      <div data-region="Page behind" className="absolute inset-0">
        {behind}
        <div className="absolute inset-0 bg-tpl-scrim" />
      </div>

      <section
        role="dialog"
        aria-label={label}
        className="absolute inset-y-0 right-0 flex w-full flex-col bg-tpl-surface shadow-2xl sm:w-[28rem]"
      >
        <header
          data-region="Header"
          className="relative flex shrink-0 items-start gap-4 border-b border-tpl-border p-4 sm:px-6 sm:py-5"
        >
          <div className="min-w-0 grow">{header}</div>
          <button
            type="button"
            aria-label="Close"
            className="-m-1 shrink-0 rounded-md p-2 text-tpl-text-muted hover:bg-tpl-muted"
          >
            <X size={20} aria-hidden />
          </button>
        </header>

        <div data-region="Content" className="relative min-h-0 grow">
          <div
            role="region"
            aria-label={contentLabel}
            tabIndex={0}
            className="h-full overflow-y-auto overscroll-contain px-4 py-2 sm:px-6"
          >
            {content}
          </div>
        </div>

        <footer
          data-region="Actions"
          className="relative shrink-0 border-t border-tpl-border p-4 sm:px-6"
        >
          {actions}
        </footer>
      </section>
    </div>
  );
}
