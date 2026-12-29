import { app } from "../data/app";
import { customer } from "../data/customer";
import type { Template } from ".";
import Overview from "./Overview";

export const overviewTemplates: Template[] = [
  {
    type: "overview",
    variant: "simple",
    layout: "overview",
    title: "Simple overview",
    summary: "Shows all items at once, so people find one by scanning.",
    guidance: {
      useWhen: [
        "There are few items, and there will not be many more.",
        "People know the items, and recognise them at a glance.",
        "All items matter about equally often.",
      ],
      avoidWhen: [
        "People have to scroll a lot to find an item.",
        "The items grow with every day of use, such as orders.",
        "People want to change several items at once.",
      ],
      larger:
        "Add search and filters once there are more than about 20 items, or people start using the search of their browser.",
    },
    render: (version) => (
      <Overview
        app={app[version]}
        example={customer.overview(version).simple}
      />
    ),
  },
  {
    type: "overview",
    variant: "filters",
    layout: "overviewFilters",
    title: "Overview with filters",
    summary:
      "Adds search, filters, sorting and pages, to find one item among many.",
    guidance: {
      useWhen: [
        "There are too many items to scan.",
        "People look for items in different ways, such as by owner or by plan.",
        "People change several items at once.",
      ],
      avoidWhen: [
        "Most people set the same filter every time. Give it a tab.",
        "A filter would only ever have one or two results.",
      ],
      smaller: "Leave out search and filters if all items fit on one screen.",
      larger:
        "Add tabs once people switch between the same few groups again and again.",
    },
    render: (version) => (
      <Overview
        app={app[version]}
        example={customer.overview(version).filters}
      />
    ),
  },
  {
    type: "overview",
    variant: "tabs",
    layout: "overviewTabs",
    title: "Overview with tabs",
    summary: "Adds tabs for a few fixed groups that people switch between.",
    guidance: {
      useWhen: [
        "There are about 2–6 groups with short names, such as a status.",
        "Each item is in one group, and moves from one to the next.",
        "People want to see how many items are waiting in each group.",
      ],
      avoidWhen: [
        "The groups change, or people create their own.",
        "The tabs do not fit next to each other on a small screen.",
        "People need items from two groups at once. Use a filter.",
      ],
      smaller: "Use a filter if people rarely switch between the groups.",
      larger:
        "Use an area navigation for more than about six groups, or groups of several kinds.",
    },
    render: (version) => (
      <Overview app={app[version]} example={customer.overview(version).tabs} />
    ),
  },
  {
    type: "overview",
    variant: "area-navigation",
    layout: "overviewArea",
    title: "Overview with area navigation",
    summary:
      "Replaces the main sidebar with one for this area, to choose between many groups.",
    guidance: {
      useWhen: [
        "There are more than about six groups, or groups within groups.",
        "Items can be grouped in several ways, such as by industry and by owner.",
        "People create their own groups, or work in one of them all day.",
      ],
      avoidWhen: [
        "People often switch to other areas, which are now one step further away.",
        "Most groups would only have a few items.",
        "There are up to about five groups. Nest them in the main sidebar instead.",
      ],
      smaller:
        "Use only tabs if there is one kind of group, with a few entries.",
    },
    render: (version) => (
      <Overview
        app={app[version]}
        example={customer.overview(version).areaNavigation}
      />
    ),
  },
];
