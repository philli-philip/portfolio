import type { Pattern } from ".";
import {
  AllRequests,
  LargePayment,
  OwnRequests,
  PaymentRequests,
  PendingChange,
  RejectRequest,
  ReviewRequest,
  SendRequest,
  TeamRequests,
} from "./FourEyesExamples";

export const fourEyes: Pattern = {
  id: "four-eyes",
  layout: "approval",
  title: "4-eye principle",
  shortSummary:
    "A change or payment needs the approval of another person, or of several.",
  summary:
    "A change or payment only takes effect once another person has approved it. The same pattern works with six or eight eyes, if more is at stake.",
  guidance: {
    useWhen: [
      "A mistake or fraud would be expensive, such as a payment or new bank details.",
      "The change is hard or impossible to undo once it takes effect.",
      "A law, a contract or an audit asks for a second person.",
    ],
    avoidWhen: [
      "The change is harmless and easy to undo. Let people do it, and keep a history.",
      "Nobody else knows enough to judge it. Approvers would only click through.",
      "It cannot wait, and there may be nobody to approve it in time.",
    ],
  },
  introduction: [
    {
      title: "Four, six or eight eyes?",
      blocks: [
        "The number counts everybody involved, including the person who asks. Every further pair of eyes is one more approval.",
        [
          "4 eyes: one person asks, and one approves.",
          "6 eyes: one person asks, and two approve.",
          "8 eyes: one person asks, and three approve.",
        ],
        "The more is at stake, the more eyes are worth it. Often the amount decides, such as four eyes up to €50,000, six above that, and eight above €200,000. But every approval takes time, and more approvers are not always safer. If three people have to agree, each of them may rely on the other two.",
        "The app itself should not talk about eyes. “1 of 2 approvals” says what is still missing, and works for any number.",
      ],
    },
    {
      title: "What can happen to a request?",
      blocks: [
        [
          "Waiting: at least one approval is missing.",
          "Approved: the last approval is there, and the change takes effect.",
          "Rejected: one person said no. That is enough, however many have approved before.",
          "Withdrawn: the person who asked took it back.",
          "Expired: nobody answered in time.",
        ],
      ],
    },
    {
      title: "Which rules always apply?",
      blocks: [
        [
          "Nobody approves their own request, and nobody counts twice. Say so where the button would be.",
          "The current values stay valid until the last approval.",
          "A rejection needs a reason, so the next request can be better.",
          "If a request is edited, all approvals start again.",
          "Every step is kept with name and time, and nobody can change it later.",
        ],
      ],
    },
    {
      title: "One list for everything, or one per area?",
      blocks: [
        "Often both. They show the same requests, but answer different questions.",
        [
          "Across the product: “What is waiting for me?” For people who approve different things, and only now and then. It belongs on the start page, with a page of its own for the full list.",
          "Within one area: “Which payments go out next?” For people who approve one kind of request every day. It belongs in that area, with the columns and order that fit it.",
        ],
        "Start with the list across the product, so no request can be missed. Add one for an area once people approve so many of its requests that they need to compare them.",
        "Both lists are views of the same requests, not copies. Once a request is decided, it disappears from both. Each list says what it covers, or people take a short list for the whole one. And nobody sees requests from an area they have no access to.",
      ],
    },
    {
      title: "What is different from the usual templates?",
      blocks: [
        "The templates stay the same, but one habit has to change. A process normally shows the result and offers to undo it. Here nothing has changed yet. Say that the request was sent and who can approve it, and offer to withdraw it.",
      ],
    },
  ],
  examples: [
    {
      id: "send",
      template: "process/drawer",
      title: "Send a change for approval",
      summary:
        "The form is the same, but the change is sent instead of saved. A notice says so before people start.",
      changes: [
        "The main action names what really happens: “Send for approval”, not “Save”.",
        "The notice says how many approvals are needed, and who can give them.",
        "People add a reason, which saves the approver from asking.",
      ],
      render: (version) => <SendRequest version={version} />,
    },
    {
      id: "pending",
      template: "details/page",
      title: "An object with a pending change",
      summary:
        "Everyone who opens the object sees that a change is on its way, and what is valid today.",
      changes: [
        "The change is shown above the sections, with current and new values.",
        "The sections below keep the current values.",
        "Only the person who asked can withdraw the request. Others see who asked instead.",
        "The same attributes cannot be changed a second time until this is decided.",
      ],
      render: (version) => <PendingChange version={version} />,
    },
    {
      id: "own-requests",
      template: "start/personal",
      title: "My approvals on the start page",
      summary:
        "Shows one person what waits for them, whatever area it comes from.",
      changes: [
        "The approvals come first, as other people are waiting for them.",
        "It is a fixed part of the page. People can arrange the rest, but not remove this.",
        "Only the longest waiting requests are shown, with a link to all of them.",
        "If nothing is waiting, one line says so. The space goes to the rest of the page.",
      ],
      render: (version) => <OwnRequests version={version} />,
    },
    {
      id: "all-requests",
      template: "overview/tabs",
      title: "All approvals across the product",
      summary:
        "One place for people who approve different things. They also find their own requests here.",
      changes: [
        "The first tab only has requests this person can approve now.",
        "Each row says which area it comes from, and people can filter by it.",
        "The columns only have what every request has. An amount would be empty for most of them.",
        "The longest waiting request comes first.",
        "There is no checkbox, as each request deserves a look.",
      ],
      render: (version) => <AllRequests version={version} />,
    },
    {
      id: "payment-requests",
      template: "overview/tabs",
      title: "Approvals within one area",
      summary:
        "Only payments, for people who approve them as part of their daily work.",
      changes: [
        "It is part of its area in the navigation, below “Transactions”.",
        "The columns fit the area. Here people compare amounts and due dates.",
        "The payment that is due first is at the top, not the one that waits the longest.",
        "The text below the title says what is left out, and where to find it.",
      ],
      render: (version) => <PaymentRequests version={version} />,
    },
    {
      id: "review",
      template: "details/drawer",
      title: "Review a request",
      summary:
        "Shows everything needed to decide, while the other requests stay in view.",
      changes: [
        "Only what changes is shown, with current and new values next to each other.",
        "The reason comes right after it, then who asked and when.",
        "The two actions are the decision. After it, the next request opens.",
      ],
      render: (version) => <ReviewRequest version={version} />,
    },
    {
      id: "reject",
      template: "process/dialog",
      title: "Reject a request",
      summary:
        "Asks for the one thing that is needed, and says who will read it.",
      changes: [
        "Only rejecting opens a dialog. Approving is the decision itself, and needs no second question.",
        "The reason is required.",
        "The main action repeats what happens: “Reject request”, not “OK”.",
      ],
      render: (version) => <RejectRequest version={version} />,
    },
    {
      id: "eight-eyes",
      template: "details/page",
      title: "A large payment with eight eyes",
      summary:
        "With several approvers, people also need to see who has decided already, and who is missing.",
      changes: [
        "A list shows everybody involved, starting with the person who asked.",
        "The status counts approvals, not eyes: “2 of 3 approvals”.",
        "The last person is told that their approval sends the payment.",
        "It has a page instead of a drawer, as people arrive from a notification and take their time.",
      ],
      render: (version) => <LargePayment version={version} />,
    },
    {
      id: "team-requests",
      template: "start/operations",
      title: "Open requests of a team",
      summary:
        "Shows a team where work is stuck because nobody has approved it yet.",
      changes: [
        "The number says how many requests are waiting, and how many for too long.",
        "The list starts with the longest waiting request.",
        "It counts the requests of the whole team, so the number can be higher than on the page of a single approver.",
      ],
      render: (version) => <TeamRequests version={version} />,
    },
  ],
  questions: [
    {
      title: "Who can approve, and in which order?",
      blocks: [
        "Name the people before the request is sent, so nobody is surprised. If a whole team can approve, the first one who answers counts, and the request disappears for the others.",
        "With six or eight eyes, let people approve in any order. A fixed order takes longer, and only makes sense if a later person builds on what an earlier one has checked.",
      ],
    },
    {
      title: "How do approvers hear about it?",
      blocks: [
        "With a notification that leads straight to the request, so each request needs its own URL. The number of waiting requests in the navigation reminds people without disturbing them.",
        "The person who asked hears about the result as well, with the reason if it was rejected.",
      ],
    },
    {
      title: "Can several requests be approved at once?",
      blocks: [
        "Only if the list shows everything that is needed to decide, such as recipient and amount of many small payments. Show the number of requests and their total before the last click.",
        "For everything else, one at a time. Approving many requests with one click trains people to stop reading, and then the second pair of eyes is worth nothing.",
      ],
    },
    {
      title: "What if nobody answers?",
      blocks: [
        "People are ill, on holiday or busy. Plan for it from the start:",
        [
          "Remind approvers after a day or two.",
          "Let them name a deputy, who is shown as such in the history.",
          "Let requests expire, and tell the person who asked.",
          "Never approve anything automatically because time has run out.",
        ],
      ],
    },
    {
      title: "What if something changed in the meantime?",
      blocks: [
        "An approval is only worth something for exactly what the approver has seen. If the request or the values behind it have changed, say what is different and ask again.",
        "If somebody else was faster, show their decision instead of an error.",
      ],
    },
    {
      title: "What changes on a phone?",
      blocks: [
        "Many people approve on the go, so this has to work well. The drawer fills the screen, current and new values stay below each other, and both actions stay at the bottom. After a decision, go back to the list instead of opening the next request, as the list is no longer in view.",
      ],
    },
  ],
};
