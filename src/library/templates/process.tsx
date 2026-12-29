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
    variantTitle: "Dialog",
    layout: "dialog",
    title: "Process dialog",
    summary: "Completes one quick action, without leaving the current page.",
    guidance: {
      useWhen: [
        "The action needs one or two inputs, or only a confirmation.",
        "People know the answer already and do not have to look anything up.",
        "The action should be confirmed before it happens, such as deleting.",
      ],
      avoidWhen: [
        "People need information from the page behind it to decide.",
        "The form has to scroll.",
        "The change is harmless and easy to undo. Do it directly instead.",
      ],
      larger:
        "Use a drawer once there are more than about two inputs, or people need to see the page behind it.",
    },
    facts: [
      { label: "Inputs", value: "0–2" },
      { label: "Visible actions", value: "One to confirm, one to cancel" },
      {
        label: "On mobile",
        value: "Stays a dialog, and moves up when the keyboard opens",
      },
      { label: "URL", value: "None" },
      {
        label: "Unsaved changes",
        value: "Discard without asking, as little is lost",
      },
      {
        label: "Errors",
        value: "Below the input, after trying to confirm",
      },
      {
        label: "Focus",
        value: "Starts in the first input. When deleting, on cancel",
      },
      {
        label: "Afterwards",
        value: "Close, show the change in place, and offer to undo it",
      },
    ],
    render: (version) => (
      <ProcessDialog example={customer.process(version).dialog} />
    ),
  },
  {
    type: "process",
    variant: "drawer",
    variantTitle: "Drawer",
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
    facts: [
      { label: "Inputs", value: "About 3–7, in one column" },
      { label: "Visible actions", value: "One to save, one to cancel" },
      { label: "On mobile", value: "Fills the screen" },
      {
        label: "URL",
        value: "Optional. Useful if other pages link to the form",
      },
      {
        label: "Unsaved changes",
        value: "Ask before closing, also on Escape or a click outside",
      },
      {
        label: "Errors",
        value: "Below each input. Scroll to the first one on saving",
      },
      { label: "Focus", value: "Starts in the first input" },
      {
        label: "Afterwards",
        value: "Close, and show the change on the page behind",
      },
    ],
    render: (version) => (
      <ProcessDrawer example={customer.process(version).drawer} />
    ),
  },
  {
    type: "process",
    variant: "page",
    variantTitle: "Page",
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
    facts: [
      { label: "Inputs", value: "About 8–20, in 2–4 sections" },
      {
        label: "Visible actions",
        value: "One to finish, one to cancel, always visible",
      },
      { label: "On mobile", value: "One column, actions stay at the bottom" },
      { label: "URL", value: "Always has its own" },
      {
        label: "Unsaved changes",
        value: "Ask before leaving, or keep a draft",
      },
      {
        label: "Errors",
        value: "Below each input, with a summary at the top if there are many",
      },
      { label: "Focus", value: "Starts at the heading, not in an input" },
      { label: "Afterwards", value: "Open the object that was created" },
    ],
    render: (version) => (
      <ProcessPage example={customer.process(version).page} />
    ),
  },
  {
    type: "process",
    variant: "steps",
    variantTitle: "Steps",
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
    facts: [
      { label: "Inputs", value: "20 or more, or inputs that depend on others" },
      {
        label: "Visible actions",
        value: "One to continue, one to go back, always visible",
      },
      { label: "Steps", value: "About 3–6, with a review at the end" },
      {
        label: "On mobile",
        value: "The list of steps becomes a progress bar",
      },
      { label: "URL", value: "One per step, so the back button works" },
      {
        label: "Unsaved changes",
        value: "Save after each step, and continue there later",
      },
      {
        label: "Errors",
        value: "Check each step before continuing",
      },
      { label: "Focus", value: "Moves to the heading of each new step" },
      {
        label: "Afterwards",
        value: "Confirm on a page of its own, with what happens next",
      },
    ],
    render: (version) => (
      <ProcessMultiStep example={customer.process(version).multiStep} />
    ),
  },
];
