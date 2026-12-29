"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import type { ContentVersion } from "../data/defineDataSet";
import { parseSettings } from "./previewSettings";
import "./areas.css";

type Props = { versions: Record<ContentVersion, ReactNode> };

/** Runs inside the iframe: shows one version of a template, without interaction. */
export default function PreviewStage({ versions }: Props) {
  const params = useSearchParams();
  const { content, areas } = parseSettings(
    new URLSearchParams(params?.toString())
  );
  const ref = useRef<HTMLDivElement>(null);

  // areas.css blocks the pointer, this keeps the controls out of the tab order.
  useEffect(() => {
    ref.current
      ?.querySelectorAll<HTMLElement>("a, button, input, select, textarea")
      .forEach((element) => (element.tabIndex = -1));
  }, [content]);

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
