"use client";

import { useSearchParams } from "next/navigation";
import { cn } from "../../utils/cn";
import type { ContentVersion } from "../data/defineDataSet";
import {
  parseSettings,
  type PreviewSettings,
  toQuery,
} from "./previewSettings";
import { usePreviewWidth } from "./PreviewWidth";

const contentOptions: { label: string; value: ContentVersion }[] = [
  { label: "Normal", value: "normal" },
  { label: "Max", value: "max" },
];

const widthOptions = [
  { label: "Mobile", value: 375 },
  { label: "Tablet", value: 768 },
  { label: "Desktop", value: 1280 },
];

function update(change: Partial<PreviewSettings>) {
  // Read from the URL, so two quick changes do not overwrite each other.
  const { pathname, search, hash } = window.location;
  const current = parseSettings(new URLSearchParams(search));
  const query = toQuery({ ...current, ...change });
  window.history.replaceState(null, "", pathname + query + hash);
}

type Props = { links: { id: string; label: string }[] };

/** Jumps to a variant, and controls all previews on the page. */
export default function PreviewToolbar({ links }: Props) {
  const params = useSearchParams();
  const { content, areas } = parseSettings(
    new URLSearchParams(params?.toString())
  );
  const { width, setWidth } = usePreviewWidth();

  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3 py-3 text-sm text-gray-700 dark:text-gray-300">
      <nav aria-label="Variants" className="flex gap-4 font-medium">
        {links.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            className="py-1 hover:text-orange-700 dark:hover:text-orange-400"
          >
            {label}
          </a>
        ))}
      </nav>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 lg:ml-auto">
        <Segments
          label="Content"
          options={contentOptions}
          value={content}
          onChange={(value) => update({ content: value })}
        />
        <label className="flex cursor-pointer items-center gap-2">
          <input
            type="checkbox"
            checked={areas}
            onChange={(event) => update({ areas: event.target.checked })}
            className="h-4 w-4 accent-orange-600"
          />
          Show areas
        </label>
        <Segments
          label="Width"
          options={widthOptions}
          value={width}
          onChange={setWidth}
        />
        <span className="hidden w-14 text-right tabular-nums text-gray-600 sm:block dark:text-gray-400">
          {width} px
        </span>
      </div>
    </div>
  );
}

function Segments<T extends string | number>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { label: string; value: T }[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex items-center gap-2">
      <span>{label}</span>
      <div className="flex rounded-full bg-gray-200 p-0.5 dark:bg-gray-950">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={option.value === value}
            onClick={() => onChange(option.value)}
            className={cn(
              "rounded-full px-3 py-1",
              option.value === value &&
                "bg-white text-gray-900 shadow-sm dark:bg-gray-700 dark:text-white"
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
