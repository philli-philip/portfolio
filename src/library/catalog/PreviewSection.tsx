import { Suspense } from "react";
import Preview from "./Preview";
import { PreviewWidthProvider } from "./PreviewWidth";
import WidthSwitch from "./WidthSwitch";

type Props = {
  /** The heading gets this id, followed by "-title". */
  id: string;
  title: string;
  summary: string;
  /** The page in the preview. */
  src: string;
  /** Below another heading of the page. */
  isSubsection?: boolean;
};

/** Heading, summary and preview, which can be shown in different widths. */
export default function PreviewSection({
  id,
  title,
  summary,
  src,
  isSubsection,
}: Props) {
  const Heading = isSubsection ? "h3" : "h2";

  return (
    <PreviewWidthProvider>
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3 pb-4 md:flex-nowrap">
        <div>
          <Heading
            id={`${id}-title`}
            className="text-xl font-semibold text-gray-800 dark:text-gray-200"
          >
            {title}
          </Heading>
          <p className="max-w-[70ch] pt-1">{summary}</p>
        </div>
        <WidthSwitch title={title} />
      </div>
      <Suspense fallback={<div className="h-[720px]" />}>
        <Preview src={src} title={title} />
      </Suspense>
    </PreviewWidthProvider>
  );
}
