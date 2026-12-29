import { ClipboardCheck } from "lucide-react";
import { app, type App } from "./app";
import { customer } from "./customer";
import type {
  ContentVersion,
  Field,
  FieldSection,
  ListSection,
} from "./defineDataSet";

export type Change = { before: Field; after: Field };

export type ApprovalStep = {
  state: "requested" | "approved" | "waiting";
  person: string;
  time?: string;
};

type Request = {
  title: string;
  /** Entry of the navigation the request comes from. */
  area: string;
  /** Such as "1 of 2", without the person who asks. */
  approvals: string;
  requestedBy: string;
  waiting: string;
  /** Only for payments. */
  payment?: { amount: number; due: string };
};

type Tab = { title: string; total: number };

type Version = {
  requester: string;
  approver: string;
  /** Sentence about who can approve, shown before sending. */
  approvers: string;
  reason: string;
  sent: string;
  /** New values of the customer. */
  paymentTerms: string;
  renewal: string;
  rejection: string;
  /** Waiting for the approver, the longest first. The contract change is one of them. */
  requests: Request[];
  /** The position of the contract change in `requests`. */
  contractChange: number;
  /** For the requests of all areas. */
  tabs: Tab[];
  /** For payments only. */
  paymentTabs: Tab[];
  /** Greets the approver on their start page. */
  greeting: string;
  dashboard: { total: number; comparison: string };
  payment: {
    title: string;
    recipient: string;
    amount: number;
    account: string;
    due: string;
    reason: string;
    lastApprover: string;
    steps: ApprovalStep[];
  };
};

const versions: Record<ContentVersion, Version> = {
  normal: {
    requester: "Jonas Weber",
    approver: "Lea Brandt",
    approvers: "Lea Brandt or Ada Okafor can approve it.",
    reason: "Agreed with the customer for the longer contract.",
    sent: "2 Dec 2026, 14:10",
    paymentTerms: "60 days",
    renewal: "2028-03-01",
    rejection: "The longer payment terms need a higher plan.",
    requests: [
      {
        title: "Payment to Tidewater Insurance",
        area: "Transactions",
        approvals: "1 of 2",
        requestedBy: "Ada Okafor",
        waiting: "3 days",
        payment: { amount: 64000, due: "2026-12-04" },
      },
      {
        title: "New bank details: Papier & Co.",
        area: "Customers",
        approvals: "0 of 2",
        requestedBy: "Jonas Weber",
        waiting: "2 days",
      },
      {
        title: "Contract change: Alma Coffee GmbH",
        area: "Customers",
        approvals: "0 of 1",
        requestedBy: "Jonas Weber",
        waiting: "1 day",
      },
      {
        title: "Payment to Umbra Lighting",
        area: "Transactions",
        approvals: "0 of 1",
        requestedBy: "Ada Okafor",
        waiting: "1 day",
        payment: { amount: 8300, due: "2026-12-08" },
      },
      {
        title: "Refund to Fjord Outdoor AS",
        area: "Transactions",
        approvals: "0 of 1",
        requestedBy: "Ada Okafor",
        waiting: "Today",
        payment: { amount: 2450, due: "2026-12-11" },
      },
      {
        title: "Payment to Willow & Finch",
        area: "Transactions",
        approvals: "0 of 1",
        requestedBy: "Jonas Weber",
        waiting: "Today",
        payment: { amount: 1180, due: "2026-12-15" },
      },
    ],
    contractChange: 2,
    tabs: [
      { title: "To approve", total: 6 },
      { title: "My requests", total: 1 },
      { title: "Approved", total: 38 },
      { title: "Rejected", total: 5 },
    ],
    paymentTabs: [
      { title: "To approve", total: 4 },
      { title: "My requests", total: 0 },
      { title: "Approved", total: 21 },
      { title: "Rejected", total: 2 },
    ],
    greeting: "Good morning, Lea",
    dashboard: { total: 8, comparison: "3 for more than a day" },
    payment: {
      title: "Payment to Kestrel Logistics",
      recipient: "Kestrel Logistics",
      amount: 214000,
      account: "DE00 0000 0000 0000 0000 00",
      due: "2026-12-10",
      reason: "Freight costs for the fourth quarter.",
      lastApprover: "Nora Lindqvist",
      steps: [
        {
          state: "requested",
          person: "Jonas Weber",
          time: "2 Dec 2026, 09:20",
        },
        { state: "approved", person: "Lea Brandt", time: "2 Dec 2026, 11:45" },
        { state: "approved", person: "Ada Okafor", time: "3 Dec 2026, 08:30" },
        { state: "waiting", person: "Nora Lindqvist (you)" },
      ],
    },
  },
  max: {
    requester: "Dr. Maximiliane von Hohenberg-Schwarzenfeld",
    approver: "Prof. Dr. Konstantin-Alexander Freiherr von Wittgenstein-Berg",
    approvers:
      "Prof. Dr. Konstantin-Alexander Freiherr von Wittgenstein-Berg or 14 other people from the legal department can approve it.",
    reason:
      "Agreed with the regional managing director and the legal department of the customer, as part of the new framework agreement for all locations in Northern and Central Europe.",
    sent: "2 Dec 2026, 14:10",
    paymentTerms:
      "120 days after receipt of a complete and approved collective invoice, 3% discount within 30 days",
    renewal: "2031-09-30",
    rejection:
      "The payment terms are longer than the framework agreement allows. Please agree on 90 days, or ask the regional managing director for an exception and attach it to the new request.",
    requests: [
      {
        title:
          "Payment to Tidewater Marine Insurance for all locations in Northern and Central Europe",
        area: "Transactions",
        approvals: "1 of 3",
        requestedBy: "Li Na",
        waiting: "46 days",
        payment: { amount: 948120400, due: "2026-12-04" },
      },
      {
        title:
          "Payment to Umbra Lighting and Electrical Installation Partners of Northern Europe Ltd.",
        area: "Transactions",
        approvals: "0 of 2",
        requestedBy: "Dr. Maximiliane von Hohenberg-Schwarzenfeld",
        waiting: "12 days",
        payment: { amount: 72400, due: "2026-12-08" },
      },
      {
        title:
          "Contract change: Internationale Kaffeerösterei und Handelsgesellschaft Alma & Söhne GmbH & Co. KG",
        area: "Contracts",
        approvals: "0 of 1",
        requestedBy: "Dr. Maximiliane von Hohenberg-Schwarzenfeld",
        waiting: "1 day",
      },
      {
        title: "New bank details: Papier & Co.",
        area: "Customers",
        approvals: "0 of 2",
        requestedBy: "Ada Okafor",
        waiting: "Today",
      },
    ],
    contractChange: 2,
    tabs: [
      { title: "To approve", total: 1318 },
      { title: "My requests", total: 204 },
      { title: "Approved", total: 98217 },
      { title: "Rejected or expired", total: 4120 },
    ],
    paymentTabs: [
      { title: "To approve", total: 946 },
      { title: "My requests", total: 12 },
      { title: "Approved", total: 61403 },
      { title: "Rejected or expired", total: 2874 },
    ],
    greeting: "Good morning, Prof. Dr. Freiherr von Wittgenstein-Berg",
    dashboard: {
      total: 1842,
      comparison: "1,120 for more than a week, mostly payments",
    },
    payment: {
      title:
        "Payment to Kestrel Logistics and Temperature-Controlled Freight Forwarding Ltd.",
      recipient:
        "Kestrel Logistics and Temperature-Controlled Freight Forwarding Ltd.",
      amount: 948120400,
      account: "XX00 0000 0000 0000 0000 0000 0000 0000 00",
      due: "2026-12-10",
      reason:
        "Freight costs, customs clearance and temperature-controlled storage for all locations in Northern and Central Europe in the fourth quarter.",
      lastApprover: "Dr. Annegret Sommerfeld-Oyelaran",
      steps: [
        { state: "requested", person: "Li Na", time: "2 Dec 2026, 09:20" },
        {
          state: "approved",
          person: "Dr. Maximiliane von Hohenberg-Schwarzenfeld",
          time: "2 Dec 2026, 11:45",
        },
        { state: "approved", person: "Ada Okafor", time: "3 Dec 2026, 08:30" },
        {
          state: "waiting",
          person: "Dr. Annegret Sommerfeld-Oyelaran (you)",
        },
      ],
    },
  },
};

type Attribute = {
  key: string;
  label: string;
  type: Field["type"];
  value: (request: Request) => string | number | undefined;
};

const requestedBy: Attribute = {
  key: "requestedBy",
  label: "Requested by",
  type: "person",
  value: (request) => request.requestedBy,
};

/** Only what every request has, whatever area it comes from. */
const sharedAttributes: Attribute[] = [
  { key: "area", label: "Area", type: "text", value: ({ area }) => area },
  requestedBy,
  {
    key: "waiting",
    label: "Waiting for",
    type: "text",
    value: ({ waiting }) => waiting,
  },
];

/** What people compare when all requests are payments. */
const paymentAttributes: Attribute[] = [
  requestedBy,
  {
    key: "amount",
    label: "Amount",
    type: "money",
    value: ({ payment }) => payment?.amount,
  },
  {
    key: "due",
    label: "Due",
    type: "date",
    value: ({ payment }) => payment?.due,
  },
];

function requestList(
  title: string,
  attributes: Attribute[],
  sort: string,
  requests: Request[],
  total: number
): ListSection {
  return {
    title,
    columns: {
      title: "Request",
      status: "Approvals",
      attributes: attributes.map(({ key, label, type }) => ({
        key,
        label,
        type,
      })),
    },
    items: requests.map((request) => ({
      title: request.title,
      status: request.approvals,
      fields: attributes.map(({ key, label, type, value }) => {
        const shown = value(request);
        return shown === undefined
          ? undefined
          : ({ key, label, type, value: shown } as Field);
      }),
    })),
    sort,
    total,
  };
}

const paymentApprovals = "Payment approvals";

/** The usual app with one person signed in, an entry for all requests, and one for payments inside their area. */
function appFor(version: ContentVersion, account: string): App {
  const [home, ...others] = app[version].navigation.map((entry) =>
    entry.title === "Transactions"
      ? { ...entry, subItems: [...(entry.subItems ?? []), paymentApprovals] }
      : entry
  );
  const approvals = { title: "Approvals", icon: ClipboardCheck };
  return {
    ...app[version],
    account,
    navigation: home ? [home, approvals, ...others] : [approvals],
  };
}

function text(key: string, label: string, value: string): Field {
  return { key, label, type: "text", value };
}

/** One contract change and one large payment, ready for the examples of the pattern. */
export function approvals(version: ContentVersion) {
  const data = versions[version];
  const { page, drawer } = customer.details(version);

  const contract = page.sections
    .flatMap((section) => ("fields" in section ? section.fields : []))
    .filter(({ key }) => key === "paymentTerms" || key === "renewal");
  const changes = contract.map(
    (before): Change => ({
      before,
      after: {
        ...before,
        value: before.key === "renewal" ? data.renewal : data.paymentTerms,
      } as Field,
    })
  );
  const { requests, tabs, paymentTabs, dashboard } = data;
  const allRequests = (title: string, total: number) =>
    requestList(title, sharedAttributes, "Waiting for", requests, total);
  const { payment } = data;

  return {
    ...data,
    requesterApp: appFor(version, data.requester),
    approverApp: appFor(version, data.approver),
    lastApproverApp: appFor(version, payment.lastApprover),
    customerPage: page,
    otherCustomers: drawer.siblings,
    changes,
    /** Everything one person can approve, across the product. */
    ownList: allRequests("Waiting for your approval", tabs[0]?.total ?? 0),
    /** Everything the team waits for. */
    teamList: allRequests("Waiting for approval", dashboard.total),
    /** Only the requests of one area. */
    paymentList: requestList(
      paymentApprovals,
      paymentAttributes,
      "Due",
      requests.filter((request) => request.payment),
      paymentTabs[0]?.total ?? 0
    ),
    /** The contract change, as the approver sees it in the list. */
    selected: data.requests[data.contractChange]?.title ?? "",
    others: data.requests
      .filter((_, index) => index !== data.contractChange)
      .map(({ title }) => title),
    details: [
      text("reason", "Reason", data.reason),
      text("requestedBy", "Requested by", data.requester),
      text("sent", "Sent", data.sent),
    ],
    paymentSection: {
      title: "Payment",
      fields: [
        text("recipient", "Recipient", payment.recipient),
        {
          key: "amount",
          label: "Amount",
          type: "money",
          value: payment.amount,
        },
        text("account", "Bank account", payment.account),
        { key: "due", label: "Due", type: "date", value: payment.due },
        text("reason", "Reason", payment.reason),
      ],
    } satisfies FieldSection,
  };
}
