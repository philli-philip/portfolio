import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PreviewStage from "../../../../library/catalog/PreviewStage";
import { findTemplate, templateParams } from "../../../../library/templates";
import "../../../../library/theme.css";

type Props = { params: { type: string; variant: string } };

export const metadata: Metadata = { robots: { index: false } };

export function generateStaticParams() {
  return templateParams;
}

/** Only the template. Shown in an iframe, so its breakpoints behave normally. */
export default function PreviewPage({ params }: Props) {
  const template = findTemplate(params.type, params.variant);
  if (!template) notFound();

  return (
    <Suspense>
      <PreviewStage
        versions={{
          normal: template.render("normal"),
          max: template.render("max"),
        }}
      />
    </Suspense>
  );
}
