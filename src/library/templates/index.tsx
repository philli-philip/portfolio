import type { ReactElement } from "react";
import type { LayoutName } from "../catalog/LayoutDrawing";
import { app } from "../data/app";
import { customer } from "../data/customer";
import type { ContentVersion } from "../data/defineDataSet";
import DetailDialog from "./DetailDialog";
import DetailDrawer from "./DetailDrawer";
import DetailPage from "./DetailPage";
import DetailTabs from "./DetailTabs";
import { overviewTemplates } from "./overviewTemplates";
import { processTemplates } from "./process";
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
  {
    type: "details",
    variant: "dialog",
    layout: "dialog",
    title: "Detail dialog",
    summary:
      "Answers one quick question about an object, without leaving the current page.",
    guidance: {
      useWhen: [
        "A few attributes are enough to answer the question.",
        "People look once, then carry on with what they were doing.",
        "The object is mentioned somewhere, such as a customer name in an order.",
      ],
      avoidWhen: [
        "People compare the object with the page behind it, which the dialog covers.",
        "People go through several objects in a row.",
        "The content regularly needs scrolling.",
      ],
      larger:
        "Use a drawer once there are more than about seven attributes, or people move from one object to the next.",
    },
    render: (version) => (
      <DetailDialog
        app={app[version]}
        example={customer.details(version).dialog}
      />
    ),
  },
  {
    type: "details",
    variant: "drawer",
    layout: "drawer",
    title: "Detail drawer",
    summary:
      "Shows a small set of information about one object, while the list it came from stays in view.",
    guidance: {
      useWhen: [
        "People go through several objects in a row and need to keep their place in the list.",
        "The object fits into one column without sections.",
        "Most visits are for a quick check or a single action.",
      ],
      avoidWhen: [
        "People work on the object for a longer time.",
        "The content needs its full width, such as tables or charts.",
        "The drawer would have to open another drawer.",
      ],
      smaller:
        "Use a dialog if up to about seven attributes answer the question and the list is not needed for comparison.",
      larger:
        "Use a page once the attributes need sections, or the object has links to other objects.",
    },
    render: (version) => (
      <DetailDrawer
        app={app[version]}
        example={customer.details(version).drawer}
      />
    ),
  },
  {
    type: "details",
    variant: "page",
    layout: "page",
    title: "Detail page",
    summary:
      "Gives a medium to large object its own page, with sections for its attributes and for short lists of linked objects.",
    guidance: {
      useWhen: [
        "The attributes fall into clear groups.",
        "A short list belongs to the picture, such as the latest orders of a customer.",
        "People stay for a while, or come back to the same object.",
        "People arrive from a link, a search or a notification.",
      ],
      avoidWhen: [
        "People only check one or two attributes, then return to the list.",
        "People search, filter or work through the linked objects, instead of only seeing the latest ones.",
        "The page would need its own navigation to find a section.",
      ],
      smaller:
        "Use a drawer if everything fits into one column without sections, and the list matters more than the object.",
      larger:
        "Use tabs once there are more than about two lists, or one of them needs its own filters or sorting.",
    },
    render: (version) => (
      <DetailPage app={app[version]} example={customer.details(version).page} />
    ),
  },
  {
    type: "details",
    variant: "tabs",
    layout: "tabs",
    title: "Detail page with tabs",
    summary:
      "Splits a large, complex object into views, and links it to other objects.",
    guidance: {
      useWhen: [
        "The object is a hub for others, such as a customer with orders and invoices.",
        "Different people come for different parts of it.",
        "Linked lists are long enough to need their own filters or sorting.",
      ],
      avoidWhen: [
        "People need information from two tabs at the same time.",
        "A tab would only hold a few attributes.",
        "The tabs are steps in a fixed order. That is a process.",
      ],
      smaller:
        "Use a page without tabs if the object has few linked objects and its sections fit on one page.",
    },
    render: (version) => (
      <DetailTabs
        app={app[version]}
        example={customer.details(version).complexPage}
      />
    ),
  },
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
