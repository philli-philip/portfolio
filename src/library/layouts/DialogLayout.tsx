import type { ReactNode } from "react";
import { X } from "lucide-react";

type Props = {
  /** The page the dialog was opened from. */
  behind: ReactNode;
  /** Names the dialog for screen readers, usually with the title in the header. */
  label: string;
  header: ReactNode;
  content: ReactNode;
  /** Names the scrollable content for screen readers. */
  contentLabel?: string;
  actions: ReactNode;
};

/**
 * A small panel in the middle of the screen, as tall as its content.
 * If the content does not fit, it scrolls between header and actions.
 */
export default function DialogLayout({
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
        aria-modal="true"
        aria-label={label}
        className="absolute inset-x-4 top-1/2 mx-auto flex max-h-[calc(100%-2rem)] max-w-md -translate-y-1/2 flex-col overflow-hidden rounded-xl bg-tpl-surface shadow-2xl"
      >
        <header
          data-region="Header"
          className="relative flex shrink-0 items-start gap-4 p-4 sm:px-6 sm:pt-5"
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

        <div data-region="Content" className="relative flex min-h-0 flex-col">
          <div
            role="region"
            aria-label={contentLabel}
            tabIndex={0}
            className="overflow-y-auto overscroll-contain px-4 pb-2 sm:px-6"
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
