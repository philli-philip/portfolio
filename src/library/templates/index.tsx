import type { ReactElement } from "react";
import type { LayoutName } from "../catalog/LayoutDrawing";
import { customer } from "../data/customer";
import type { ContentVersion } from "../data/defineDataSet";
import DetailDialog from "./DetailDialog";
import DetailDrawer from "./DetailDrawer";
import DetailPage from "./DetailPage";
import DetailTabs from "./DetailTabs";
import { processTemplates } from "./process";

export type Template = {
  /** A key of `templateTypes`. */
  type: string;
  variant: string;
  /** Short name, for the toolbar and the comparison table. */
  variantTitle: string;
  /** The drawing on the start page. */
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
  facts: { label: string; value: string }[];
  render: (version: ContentVersion) => ReactElement;
};

/** Each type has one page, which shows all its variants. */
export const templateTypes: Record<string, { title: string; summary: string }> =
  {
    details: {
      title: "Details",
      summary:
        "Four ways to show a single object, from a quick look to a complex page. The same customer is used in all of them.",
    },
    process: {
      title: "Process",
      summary:
        "Four ways to create or change something, from a quick action to a multi-step form. Page and steps ask for the same information.",
    },
  };

export const templates: Template[] = [
  {
    type: "details",
    variant: "dialog",
    variantTitle: "Dialog",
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
        "Use a drawer once there are more than about four attributes, or people move from one object to the next.",
    },
    facts: [
      { label: "Attributes", value: "Up to about 4, no sections" },
      { label: "Visible actions", value: "One or two, without a menu" },
      {
        label: "On mobile",
        value: "Stays a dialog, with a small margin on all sides",
      },
      {
        label: "URL",
        value: "Usually none. Link to the full object if there is one",
      },
      {
        label: "Closing or leaving",
        value: "Close button, Escape and a click on the page behind",
      },
      {
        label: "Focus",
        value: "Stays inside while open, then returns to what opened it",
      },
      {
        label: "Loading",
        value: "Reserve the final height, so the dialog does not jump",
      },
    ],
    render: (version) => (
      <DetailDialog example={customer.details(version).dialog} />
    ),
  },
  {
    type: "details",
    variant: "drawer",
    variantTitle: "Drawer",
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
        "Use a dialog if about four attributes answer the question and the list is not needed for comparison.",
      larger:
        "Use a page once the attributes need sections, or the object has links to other objects.",
    },
    facts: [
      { label: "Attributes", value: "About 5–12, no sections" },
      { label: "Visible actions", value: "Two, all others in a menu" },
      {
        label: "On mobile",
        value: "Fills the screen, the list is no longer visible",
      },
      {
        label: "URL",
        value: "Give the open drawer its own URL, so it can be shared",
      },
      {
        label: "Closing or leaving",
        value: "Close button, Escape and a click on the page behind",
      },
      {
        label: "Focus",
        value: "Moves into the drawer, then back to the list item on closing",
      },
      {
        label: "Loading",
        value: "Open straight away with the title, then load the attributes",
      },
    ],
    render: (version) => (
      <DetailDrawer example={customer.details(version).drawer} />
    ),
  },
  {
    type: "details",
    variant: "page",
    variantTitle: "Page",
    layout: "page",
    title: "Detail page",
    summary:
      "Gives a medium to large object its own page, with its attributes grouped into sections.",
    guidance: {
      useWhen: [
        "The attributes fall into clear groups.",
        "People stay for a while, or come back to the same object.",
        "People arrive from a link, a search or a notification.",
      ],
      avoidWhen: [
        "People only check one or two attributes, then return to the list.",
        "The object has long lists of other objects linked to it.",
        "The page would need its own navigation to find a section.",
      ],
      smaller:
        "Use a drawer if everything fits into one column without sections, and the list matters more than the object.",
      larger:
        "Use tabs once linked objects, such as orders or invoices, need their own lists.",
    },
    facts: [
      { label: "Attributes", value: "About 12–30, in 2–5 sections" },
      { label: "Visible actions", value: "Two, all others in a menu" },
      {
        label: "On mobile",
        value: "One column, with labels above their values",
      },
      { label: "URL", value: "Always has its own" },
      {
        label: "Closing or leaving",
        value: "Back to the list, with its filters and scroll position kept",
      },
      {
        label: "Focus",
        value: "Starts at the top of the page, as with any new page",
      },
      {
        label: "Loading",
        value: "Show the title first, then the sections from top to bottom",
      },
    ],
    render: (version) => (
      <DetailPage example={customer.details(version).page} />
    ),
  },
  {
    type: "details",
    variant: "tabs",
    variantTitle: "Tabs",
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
    facts: [
      { label: "Attributes", value: "30 or more, or several linked lists" },
      { label: "Visible actions", value: "Two, all others in a menu" },
      { label: "Tabs", value: "About 3–7, with the overview first" },
      {
        label: "On mobile",
        value: "Tabs scroll sideways, linked objects move below the content",
      },
      { label: "URL", value: "One per tab, so each can be shared" },
      {
        label: "Closing or leaving",
        value: "Back to the list. Switching tabs keeps unsaved changes",
      },
      {
        label: "Focus",
        value: "Stays on the selected tab when switching",
      },
      {
        label: "Loading",
        value: "Load each tab when it is opened, and keep the header in place",
      },
    ],
    render: (version) => (
      <DetailTabs example={customer.details(version).complexPage} />
    ),
  },
  ...processTemplates,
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
