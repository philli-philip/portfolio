"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";

const file = "/library.md";

/** Works without the library being installed, as the AI tool only has to read one file. */
function promptFor(origin: string) {
  return `Read ${origin}${file} before you design anything.

I want to build [an app to manage rental contracts] for [a small property team].

1. List what people want to do in it.
2. For each task, choose a page template and the patterns that apply. Tell me why, and ask me if something is unclear.
3. Wait for my answer before you build the pages.

Use [our design system, or shadcn/ui] for colours, type and components.`;
}

export default function Prompt() {
  // Only known in the browser. An AI tool cannot open an address without it.
  const [origin, setOrigin] = useState("");
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  useEffect(() => setOrigin(window.location.origin), []);

  const prompt = promptFor(origin);

  async function copy() {
    try {
      await navigator.clipboard.writeText(prompt);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  // Goes back to "Copy prompt", so people see that a second click works as well.
  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 3000);
    return () => clearTimeout(timer);
  }, [status]);

  const Icon = status === "copied" ? Check : Copy;

  return (
    <div className="rounded-lg border border-gray-300 bg-white dark:border-gray-600 dark:bg-gray-800">
      <p className="whitespace-pre-line p-5 font-mono text-sm leading-relaxed text-gray-800 [overflow-wrap:anywhere] dark:text-gray-200">
        {prompt}
      </p>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-gray-300 px-5 py-3 text-sm dark:border-gray-600">
        <button
          type="button"
          onClick={() => void copy()}
          className="flex min-h-[2.5rem] items-center gap-2 rounded-md bg-gray-800 px-4 font-medium text-white hover:bg-gray-700 dark:bg-gray-100 dark:text-gray-900 dark:hover:bg-white"
        >
          <Icon size={16} aria-hidden />
          <span aria-live="polite">
            {status === "copied"
              ? "Copied"
              : status === "failed"
              ? "Could not copy, please select the text"
              : "Copy prompt"}
          </span>
        </button>
        <a
          href={file}
          download="library.md"
          className="font-medium text-orange-700 underline-offset-4 hover:underline dark:text-orange-400"
        >
          Download the file
        </a>
      </div>
    </div>
  );
}
