"use client";

import {
  type KeyboardEvent,
  type PointerEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import { useSearchParams } from "next/navigation";
import { cn } from "../../utils/cn";
import { parseSettings, type PreviewMessage, toQuery } from "./previewSettings";
import { usePreviewWidth } from "./PreviewWidth";

const HEIGHT = 720;
const MIN_WIDTH = 320;
/** Fits into the page margin, so the preview lines up with the text. */
const HANDLE_WIDTH = 16;

export default function Preview({
  src,
  title,
}: {
  src: string;
  title: string;
}) {
  const params = useSearchParams();
  const settings = parseSettings(new URLSearchParams(params?.toString()));
  const { content, areas } = settings;

  // Later changes are sent as messages, so the iframe never has to reload.
  const [initialSrc] = useState(() => src + toQuery(settings));
  const { width, setWidth } = usePreviewWidth();
  const [available, setAvailable] = useState<number>();
  const [dragging, setDragging] = useState(false);
  /** Distance from the edge of the preview to where the handle was grabbed. */
  const grabOffset = useRef(0);
  const container = useRef<HTMLDivElement>(null);
  const iframe = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (!container.current) return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setAvailable(entry.contentRect.width - 2 * HANDLE_WIDTH);
    });
    observer.observe(container.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    function send() {
      const message: PreviewMessage = {
        type: "preview-settings",
        content,
        areas,
      };
      iframe.current?.contentWindow?.postMessage(
        message,
        window.location.origin
      );
    }
    function onMessage(event: MessageEvent<PreviewMessage>) {
      if (event.source !== iframe.current?.contentWindow) return;
      if (event.data.type === "preview-ready") send();
    }

    send();
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [content, areas]);

  // Widths that do not fit are scaled down instead of cut off.
  const scale = available ? Math.min(1, available / width) : 1;
  const maxWidth = Math.max(MIN_WIDTH, Math.floor(available ?? width));

  function resize(next: number) {
    setWidth(Math.round(Math.min(maxWidth, Math.max(MIN_WIDTH, next))));
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!dragging || !container.current) return;
    const { left, width } = container.current.getBoundingClientRect();
    const edge = event.clientX - grabOffset.current;
    // The preview is centered, so it grows by the same amount on both sides.
    resize(2 * (edge - (left + width / 2)));
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const step = event.shiftKey ? 100 : 10;
    if (event.key === "ArrowLeft") resize(width - step);
    else if (event.key === "ArrowRight") resize(width + step);
    else return;
    event.preventDefault();
  }

  return (
    <div>
      <div
        ref={container}
        className="flex items-center justify-center"
        style={{ height: HEIGHT * scale, marginInline: -HANDLE_WIDTH }}
      >
        {available !== undefined && (
          <>
            {/* Balances the handle, so the preview itself is centered. */}
            <div className="shrink-0" style={{ width: HANDLE_WIDTH }} />
            <div
              className="h-full shrink-0 overflow-hidden rounded-lg border border-gray-300 dark:border-gray-600"
              style={{ width: width * scale }}
            >
              <iframe
                ref={iframe}
                src={initialSrc}
                title={`Preview: ${title}`}
                loading="lazy"
                className={cn(
                  "block origin-top-left",
                  dragging && "pointer-events-none"
                )}
                style={{ width, height: HEIGHT, transform: `scale(${scale})` }}
              />
            </div>
            <div
              role="separator"
              aria-label={`Preview width: ${title}`}
              aria-orientation="vertical"
              aria-valuenow={width}
              aria-valuemin={MIN_WIDTH}
              aria-valuemax={Math.max(maxWidth, width)}
              tabIndex={0}
              onPointerDown={(event) => {
                const handle = event.currentTarget;
                handle.setPointerCapture(event.pointerId);
                grabOffset.current =
                  event.clientX - handle.getBoundingClientRect().left;
                setDragging(true);
              }}
              onPointerMove={onPointerMove}
              onLostPointerCapture={() => setDragging(false)}
              onKeyDown={onKeyDown}
              className="group flex h-16 shrink-0 cursor-col-resize touch-none items-center justify-center rounded"
              style={{ width: HANDLE_WIDTH }}
            >
              <div className="h-8 w-1.5 rounded-full bg-gray-400 group-hover:bg-gray-600 dark:bg-gray-500 dark:group-hover:bg-gray-300" />
            </div>
          </>
        )}
      </div>
      {scale < 1 && (
        <p className="pt-2 text-center text-sm text-gray-600 dark:text-gray-400">
          Shown at {Math.round(scale * 100)}%
        </p>
      )}
    </div>
  );
}
