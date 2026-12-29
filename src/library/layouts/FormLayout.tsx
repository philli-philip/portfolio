import type { ReactNode } from "react";

type Props = {
  /** The way out of the form. */
  navigation: ReactNode;
  header: ReactNode;
  /** For long forms: right of the content from `lg` upwards, otherwise above it. */
  steps?: ReactNode;
  content: ReactNode;
  actions: ReactNode;
};

/**
 * A page for one task. The content is narrow, as short lines are easier to fill
 * in, and the actions stay at the bottom of the screen.
 */
export default function FormLayout({
  navigation,
  header,
  steps,
  content,
  actions,
}: Props) {
  const width = `mx-auto w-full px-4 sm:px-6 ${
    steps ? "max-w-4xl" : "max-w-2xl"
  }`;
  const columns = steps
    ? "lg:grid lg:grid-cols-[minmax(0,1fr)_12rem] lg:gap-10"
    : "";

  return (
    <div className="flex min-h-screen flex-col bg-tpl-canvas text-tpl-text">
      <div className="border-b border-tpl-border bg-tpl-surface">
        <div data-region="Navigation" className="relative">
          <nav aria-label="Back" className={`${width} pt-3`}>
            {navigation}
          </nav>
        </div>
        <header data-region="Header" className="relative">
          <div className={`${width} pb-6 pt-3`}>{header}</div>
        </header>
      </div>

      <div className={`${width} ${columns} grow py-6`}>
        {steps && (
          <aside
            data-region="Steps"
            className="relative pb-6 lg:order-last lg:pb-0"
          >
            {steps}
          </aside>
        )}
        <main data-region="Content" className="relative min-w-0">
          {content}
        </main>
      </div>

      <footer
        data-region="Actions"
        className="sticky bottom-0 z-10 border-t border-tpl-border bg-tpl-surface"
      >
        <div className={`${width} ${columns} py-4`}>{actions}</div>
      </footer>
    </div>
  );
}
