import type { ReactNode } from "react";
import { Info } from "lucide-react";

type Props = { title: string; children: ReactNode };

/** Something people have to know before they go on. */
export default function Notice({ title, children }: Props) {
  return (
    <section className="flex gap-3 rounded-lg border border-tpl-border bg-tpl-muted p-4 text-sm">
      <Info size={18} aria-hidden className="mt-px shrink-0" />
      <div className="min-w-0 grow [overflow-wrap:anywhere]">
        <h2 className="font-semibold">{title}</h2>
        {children}
      </div>
    </section>
  );
}
