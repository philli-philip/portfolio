import { ArrowLeft } from "lucide-react";

export default function BackLink({ label }: { label: string }) {
  return (
    <a
      href="#"
      className="inline-flex items-center gap-2 text-sm text-tpl-text-muted"
    >
      <ArrowLeft size={16} aria-hidden />
      {label}
    </a>
  );
}
