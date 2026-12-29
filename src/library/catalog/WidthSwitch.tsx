"use client";

import { Monitor, Smartphone, Tablet } from "lucide-react";
import { cn } from "../../utils/cn";
import { usePreviewWidth } from "./PreviewWidth";

/** The icons of phone and tablet only differ in size. */
const options = [
  { label: "Mobile", width: 375, icon: Smartphone, size: 14 },
  { label: "Tablet", width: 768, icon: Tablet, size: 20 },
  { label: "Desktop", width: 1280, icon: Monitor, size: 18 },
];

/** Common widths for one preview. None is selected after dragging its handle. */
export default function WidthSwitch({ title }: { title: string }) {
  const { width, setWidth } = usePreviewWidth();

  return (
    <div
      role="group"
      aria-label={`Preview width: ${title}`}
      className="flex shrink-0 rounded-full bg-gray-200 p-0.5 dark:bg-gray-950"
    >
      {options.map(({ label, width: value, icon: Icon, size }) => (
        <button
          key={value}
          type="button"
          aria-label={label}
          aria-pressed={value === width}
          title={label}
          onClick={() => setWidth(value)}
          className={cn(
            "flex h-8 w-10 items-center justify-center rounded-full text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white",
            value === width &&
              "bg-white text-gray-900 shadow-sm dark:bg-gray-700 dark:text-white"
          )}
        >
          <Icon size={size} aria-hidden />
        </button>
      ))}
    </div>
  );
}
