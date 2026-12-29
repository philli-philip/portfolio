import type { ReactNode } from "react";

type Props = {
  /** The page the dialog was opened from. */
  behind: ReactNode;
  field: ReactNode;
  content: ReactNode;
  /** Keyboard hints, only from `sm` upwards. */
  hints: ReactNode;
};

/**
 * A search over any page. The field keeps its place near the top while the
 * number of matches changes. Below `sm` it fills the screen.
 */
export default function CommandLayout({
  behind,
  field,
  content,
  hints,
}: Props) {
  return (
    <div className="relative h-screen overflow-hidden bg-tpl-canvas text-tpl-text">
      <div data-region="Page behind" className="absolute inset-0">
        {behind}
        <div className="absolute inset-0 bg-tpl-scrim" />
      </div>

      <section
        role="dialog"
        aria-label="Search and commands"
        className="absolute inset-0 flex flex-col overflow-hidden bg-tpl-surface sm:inset-x-6 sm:bottom-auto sm:top-[12vh] sm:mx-auto sm:max-h-[76vh] sm:max-w-xl sm:rounded-xl sm:shadow-2xl"
      >
        <div
          data-region="Search field"
          className="relative flex shrink-0 items-center gap-2 border-b border-tpl-border p-2"
        >
          {field}
          <button
            type="button"
            className="h-10 shrink-0 px-3 text-sm font-medium sm:hidden"
          >
            Cancel
          </button>
        </div>
        <div data-region="Matches" className="relative flex min-h-0 flex-col">
          <div className="overflow-y-auto">{content}</div>
        </div>
        <footer
          data-region="Hints"
          className="relative hidden shrink-0 border-t border-tpl-border px-5 py-2.5 sm:block"
        >
          {hints}
        </footer>
      </section>
    </div>
  );
}
