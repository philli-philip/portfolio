import { app } from "../data/app";
import { start } from "../data/start";
import type { Template } from ".";
import StartChoice from "./StartChoice";
import StartOperations from "./StartOperations";
import StartPersonal from "./StartPersonal";
import StartShortcuts from "./StartShortcuts";

export const startTemplates: Template[] = [
  {
    type: "start",
    variant: "none",
    layout: "startChoice",
    title: "No start page",
    summary:
      "The app opens on a page that already exists. People choose which one, in the settings or during onboarding.",
    guidance: {
      useWhen: [
        "People have one main task, and know what it is.",
        "One page is already where most of the work happens.",
        "The app is new, and nobody knows yet what a start page should answer.",
      ],
      avoidWhen: [
        "People have to check several pages before they know what to do.",
        "Many people are new, and an unexplained list does not tell them what the app is for.",
        "The best page has nothing to show on most days.",
      ],
      larger:
        "Add a page with shortcuts once people regularly begin with different tasks.",
    },
    render: (version) => <StartChoice example={start(version).choice} />,
  },
  {
    type: "start",
    variant: "shortcuts",
    layout: "startShortcuts",
    title: "Shortcuts",
    summary:
      "Leads people on as fast as possible, with search, common actions, recent objects and basic links.",
    guidance: {
      useWhen: [
        "People come with a task in mind, but it is a different one each time.",
        "People often return to what they had open before.",
        "The app has many areas, and some are hard to find in the navigation.",
      ],
      avoidWhen: [
        "The links only repeat the main navigation.",
        "People need to know what is urgent before they choose.",
        "Everyone uses the same shortcut. Open that page directly.",
      ],
      smaller:
        "Leave out the start page if most people go to the same page every time.",
      larger:
        "Use an operations dashboard once people come to find out what needs attention.",
    },
    render: (version) => (
      <StartShortcuts app={app[version]} example={start(version).shortcuts} />
    ),
  },
  {
    type: "start",
    variant: "operations",
    layout: "startOperations",
    title: "Operations dashboard",
    summary:
      "Shows a team how the work is going and where it is stuck. Everyone sees the same page.",
    guidance: {
      useWhen: [
        "People decide each day what to do first.",
        "A team shares the work, and talks about the same numbers.",
        "Problems show up as numbers, such as late orders or failed payments.",
      ],
      avoidWhen: [
        "Nobody would act differently because of a number.",
        "The numbers change less than once a day. Send a report instead.",
        "Roles need very different numbers. Make one page for each role.",
      ],
      smaller:
        "Use shortcuts if people already know what to do when they arrive.",
      larger:
        "Use a personal dashboard once people are responsible for their own customers or tasks, and most of a shared page is not about them.",
    },
    render: (version) => (
      <StartOperations app={app[version]} example={start(version).operations} />
    ),
  },
  {
    type: "start",
    variant: "personal",
    layout: "startPersonal",
    title: "Personal dashboard",
    summary:
      "Follows what one person does. It links to their next steps and offers to take over habits, and they can add, change or remove every part. AI can write and arrange it.",
    guidance: {
      useWhen: [
        "People have the same role, but their days look very different.",
        "People repeat steps that the app can recognise and take over.",
        "People use the app almost every day, so there is enough to learn from.",
      ],
      avoidWhen: [
        "People talk about the page with others, who would see something else.",
        "A missed item is serious. Show those by fixed rules, not by a guess.",
        "It is not clear whether people agree to their behaviour being used.",
      ],
      smaller:
        "Use an operations dashboard if a good default would suit most people. Many never change what they are given.",
    },
    render: (version) => (
      <StartPersonal app={app[version]} example={start(version).personal} />
    ),
  },
];
