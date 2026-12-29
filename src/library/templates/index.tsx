import type { ReactElement } from "react";
import type { LayoutName } from "../catalog/LayoutDrawing";
import type { ContentVersion } from "../data/defineDataSet";
import { detailTemplates } from "./detailTemplates";
import { overviewTemplates } from "./overviewTemplates";
import { processTemplates } from "./processTemplates";
import { searchTemplates } from "./searchTemplates";
import { startTemplates } from "./startTemplates";

export type Template = {
  /** A key of `templateTypes`. */
  type: string;
  variant: string;
  /** The drawing of this variant. The start page shows one per type. */
  layout: LayoutName;
  title: string;
  summary: string;
  guidance: {
    useWhen: string[];
    avoidWhen: string[];
    /** When a smaller or larger variant is the better choice, if there is one. */
    smaller?: string;
    larger?: string;
  };
  render: (version: ContentVersion) => ReactElement;
};

export type TemplateType = {
  title: string;
  /** Introduces the page of the type. */
  summary: string;
  /** One sentence for the start page of the library. */
  shortSummary: string;
  /** The variant whose drawing stands for the type on the start page. */
  drawnVariant: string;
};

/** Each type has one page, which shows all its variants. */
export const templateTypes: Record<string, TemplateType> = {
  details: {
    title: "Details",
    shortSummary: "Show one object, from a quick look to a complex page.",
    drawnVariant: "page",
    summary:
      "Four ways to show a single object, from a quick look to a complex page. The same customer is used in all of them.",
  },
  process: {
    title: "Process",
    shortSummary:
      "Create or change something, with one input or in many steps.",
    drawnVariant: "steps",
    summary:
      "Four ways to create or change something, from a quick action to a multi-step form. Page and steps ask for the same information.",
  },
  overview: {
    title: "Overview",
    shortSummary: "Show many objects, and help people find the right one.",
    drawnVariant: "filters",
    summary:
      "Four ways to show many objects, from a short list to a large collection.",
  },
  search: {
    title: "Search",
    shortSummary: "Get straight to one object, or find records among millions.",
    drawnVariant: "command",
    summary:
      "Three ways to ask, and the result pages they lead to. Suggestions and the command dialog often lead straight to the object.",
  },
  start: {
    title: "Start page",
    shortSummary:
      "Decide what people see first, or whether they need it at all.",
    drawnVariant: "operations",
    summary:
      "Four answers to what people see first, from no start page at all to one that follows what each person does. What decides is how much their days differ, not how much data there is.",
  },
};

export const templates: Template[] = [
  ...detailTemplates,
  ...processTemplates,
  ...overviewTemplates,
  ...searchTemplates,
  ...startTemplates,
];

export function findTemplate(type: string, variant: string) {
  return templates.find(
    (template) => template.type === type && template.variant === variant
  );
}

export const templateParams = templates.map(({ type, variant }) => ({
  type,
  variant,
}));
