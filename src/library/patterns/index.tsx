import type { ReactElement } from "react";
import type { LayoutName } from "../catalog/LayoutDrawing";
import type { ContentVersion } from "../data/defineDataSet";
import type { Template } from "../templates";
import type { GuideSection } from "../templates/guides";
import { fourEyes } from "./fourEyes";

/** One page template, adapted to the pattern. The template itself stays as it is. */
export type PatternExample = {
  id: string;
  /** Type and variant of the template, such as "process/drawer". */
  template: string;
  title: string;
  summary: string;
  /** What is different from the template. */
  changes: string[];
  render: (version: ContentVersion) => ReactElement;
};

/** A rule that affects several pages. It refers to the templates, but they do not know about it. */
export type Pattern = {
  /** Part of the URL. Must not be a key of `templateTypes`, as they share the previews. */
  id: string;
  layout: LayoutName;
  title: string;
  summary: string;
  /** One sentence for the start page of the library. */
  shortSummary: string;
  guidance: Pick<Template["guidance"], "useWhen" | "avoidWhen">;
  /** What people have to know before the examples. */
  introduction: GuideSection[];
  examples: PatternExample[];
  /** Everything the examples cannot show. */
  questions: GuideSection[];
};

export const patterns: Pattern[] = [fourEyes];

export function findPattern(id: string) {
  return patterns.find((pattern) => pattern.id === id);
}

export function findExample(pattern: string, id: string) {
  return findPattern(pattern)?.examples.find((example) => example.id === id);
}

/** For the previews, which patterns share with the templates. */
export const exampleParams = patterns.flatMap(({ id, examples }) =>
  examples.map((example) => ({ type: id, variant: example.id }))
);
