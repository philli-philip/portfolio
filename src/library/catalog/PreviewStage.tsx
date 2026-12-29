"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { ContentVersion } from "../data/defineDataSet";
import { parseSettings, type PreviewMessage } from "./previewSettings";
import "./areas.css";

type Props = { versions: Record<ContentVersion, ReactNode> };

/** Runs inside the iframe: shows one version of a template, without interaction. */
export default function PreviewStage({ versions }: Props) {
  const params = useSearchParams();
  const [settings, setSettings] = useState(() =>
    parseSettings(new URLSearchParams(params?.toString()))
  );
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onMessage(event: MessageEvent<PreviewMessage>) {
      if (event.origin !== window.location.origin) return;
      if (event.data.type !== "preview-settings") return;
      const { content, areas } = event.data;
      setSettings({ content, areas });
    }

    window.addEventListener("message", onMessage);
    const ready: PreviewMessage = { type: "preview-ready" };
    window.parent.postMessage(ready, window.location.origin);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  // areas.css blocks the pointer, this keeps the controls out of the tab order.
  useEffect(() => {
    ref.current
      ?.querySelectorAll<HTMLElement>("a, button, input, select, textarea")
      .forEach((element) => (element.tabIndex = -1));
  }, [settings.content]);

  const { content, areas } = settings;

  return (
    <div
      ref={ref}
      key={content}
      className="preview-stage"
      data-areas={areas ? "on" : "off"}
    >
      {versions[content]}
    </div>
  );
}
