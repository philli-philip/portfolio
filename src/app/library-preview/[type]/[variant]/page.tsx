import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PreviewStage from "../../../../library/catalog/PreviewStage";
import { exampleParams, findExample } from "../../../../library/patterns";
import { findTemplate, templateParams } from "../../../../library/templates";
import "../../../../library/theme.css";

type Props = { params: { type: string; variant: string } };

export const metadata: Metadata = { robots: { index: false } };

export function generateStaticParams() {
  return [...templateParams, ...exampleParams];
}

/** Only the template, or the example of a pattern. Shown in an iframe, so its breakpoints behave normally. */
export default function PreviewPage({ params }: Props) {
  const { type, variant } = params;
  const page = findTemplate(type, variant) ?? findExample(type, variant);
  if (!page) notFound();

  return (
    <Suspense>
      <PreviewStage
        versions={{
          normal: page.render("normal"),
          max: page.render("max"),
        }}
      />
    </Suspense>
  );
}
