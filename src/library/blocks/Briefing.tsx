import { ArrowUp, Sparkles } from "lucide-react";
import type { BriefingPart } from "../data/start";

type Props = {
  text: BriefingPart[];
  /** Who wrote it, when, and from what. */
  source: string;
};

/** A generated summary whose items lead to the prepared step, with a field to ask about it or to change the page. */
export default function Briefing({ text, source }: Props) {
  return (
    <section
      aria-label="Briefing"
      className="rounded-lg border border-tpl-border bg-tpl-surface"
    >
      <div className="flex flex-col gap-3 px-4 py-5 sm:px-6">
        <p className="max-w-[70ch] leading-relaxed [overflow-wrap:anywhere]">
          {text.map((part) =>
            typeof part === "string" ? (
              part
            ) : (
              <a
                key={part.action}
                href="#"
                className="font-medium underline decoration-tpl-text-muted underline-offset-4"
              >
                {part.action}
              </a>
            )
          )}
        </p>
        <p className="flex gap-2 text-sm text-tpl-text-muted">
          <Sparkles size={16} aria-hidden className="mt-0.5 shrink-0" />
          {source}
        </p>
      </div>
      <div className="relative border-t border-tpl-border">
        {/* 16px on small screens, as iOS zooms into inputs with smaller text. */}
        <input
          type="text"
          aria-label="Ask, or change this page"
          placeholder="Ask, or change this page"
          className="h-12 w-full rounded-b-lg bg-transparent pl-4 pr-12 text-base outline-none placeholder:text-tpl-text-muted sm:pl-6 sm:text-sm"
        />
        <button
          type="button"
          aria-label="Send"
          className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-md bg-tpl-accent text-tpl-on-accent"
        >
          <ArrowUp size={16} aria-hidden />
        </button>
      </div>
    </section>
  );
}
