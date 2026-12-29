import { app } from "../data/app";
import { customer } from "../data/customer";
import type { Template } from ".";
import ProcessDialog from "./ProcessDialog";
import ProcessDrawer from "./ProcessDrawer";
import ProcessMultiStep from "./ProcessMultiStep";
import ProcessPage from "./ProcessPage";

export const processTemplates: Template[] = [
  {
    type: "process",
    variant: "dialog",
    layout: "dialog",
    title: "Process dialog",
    summary: "Completes one quick action, without leaving the current page.",
    guidance: {
      useWhen: [
        "The action needs one or two inputs, or only a confirmation.",
        "People know the answer already and do not have to look anything up.",
        "The action cannot be undone, so people confirm it first, such as deleting for good.",
      ],
      avoidWhen: [
        "People need information from the page behind it to decide.",
        "The form has to scroll.",
        "The change is harmless and easy to undo. Do it directly instead.",
      ],
      larger:
        "Use a drawer once there are more than about two inputs, or people need to see the page behind it.",
    },
    render: (version) => (
      <ProcessDialog
        app={app[version]}
        example={customer.process(version).dialog}
      />
    ),
  },
  {
    type: "process",
    variant: "drawer",
    layout: "drawer",
    title: "Process drawer",
    summary: "Holds a short form, while the page it belongs to stays in view.",
    guidance: {
      useWhen: [
        "People edit part of an object, or add something small to it.",
        "The page behind it helps with filling in the form.",
        "People edit several items of a list, one after the other.",
      ],
      avoidWhen: [
        "The form needs sections to stay clear.",
        "Filling it in takes more than a few minutes.",
        "One of the inputs would have to open another drawer.",
      ],
      smaller:
        "Use a dialog if there are only one or two inputs, and the page behind it is not needed.",
      larger:
        "Use a page once the form needs sections, or losing the input would hurt.",
    },
    render: (version) => (
      <ProcessDrawer
        app={app[version]}
        example={customer.process(version).drawer}
      />
    ),
  },
  {
    type: "process",
    variant: "page",
    layout: "form",
    title: "Process page",
    summary:
      "Gives a medium-sized form its own page, with all inputs in view and grouped into sections.",
    guidance: {
      useWhen: [
        "The inputs fall into clear groups that do not depend on each other.",
        "People want to see everything that is needed before they start.",
        "People fill in the same form often, and want to be fast.",
      ],
      avoidWhen: [
        "Earlier answers decide which inputs come next.",
        "Only a few inputs change at a time. Edit them in a drawer.",
        "People need several sittings or help from others to finish.",
      ],
      smaller:
        "Use a drawer if the form fits into one column without sections.",
      larger:
        "Use several steps once later inputs depend on earlier ones, or the page feels too long to start.",
    },
    render: (version) => (
      <ProcessPage example={customer.process(version).page} />
    ),
  },
  {
    type: "process",
    variant: "steps",
    layout: "steps",
    title: "Multi-step process",
    summary:
      "Splits a long or complex form into steps, and ends with a review.",
    guidance: {
      useWhen: [
        "Earlier answers decide what is asked later.",
        "People do this rarely, and need guidance.",
        "It takes long enough that people stop and continue later.",
      ],
      avoidWhen: [
        "People need to compare or change inputs across steps.",
        "Each step would only have one or two inputs.",
        "People do this many times a day. Steps slow them down.",
      ],
      smaller:
        "Use a page if the sections do not depend on each other, and can be filled in at once.",
    },
    render: (version) => (
      <ProcessMultiStep example={customer.process(version).multiStep} />
    ),
  },
];
