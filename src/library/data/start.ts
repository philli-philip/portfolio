import {
  BellRing,
  BookOpen,
  Building2,
  FileText,
  History,
  LifeBuoy,
  type LucideIcon,
  Package,
  PackagePlus,
  Receipt,
  ShoppingCart,
  Tag,
  UserPlus,
} from "lucide-react";
import type { ContentVersion, Field, ListSection } from "./defineDataSet";

export type LinkItem = {
  title: string;
  description?: string;
  icon: LucideIcon;
};

export type SettingsSection = { title: string; entries: string[] };

/** Text, or an action that is part of the sentence. */
export type BriefingPart = string | { action: string };

/** A page people can choose to start on. */
export type Choice = LinkItem & { description: string; selected?: boolean };

export type Metric = {
  label: string;
  value: number;
  /** Says whether the number is good or bad, as the number alone does not. */
  comparison: string;
};

export type DayValue = {
  /** ISO date */
  date: string;
  value: number;
};

/** A habit the app could take over. What is urgent today belongs into the briefing. */
export type Suggestion = {
  title: string;
  description: string;
  /** What people did that led to this suggestion. */
  reason: string;
  action: string;
  icon: LucideIcon;
};

export type StartChoiceExample = {
  /** `heading` is also the entry in the navigation of the settings. */
  header: { heading: string; description: string };
  settings: SettingsSection[];
  choices: Choice[];
  actions: [string, ...string[]];
};

export type ShortcutsExample = {
  heading: string;
  actions: LinkItem[];
  recent: LinkItem[];
  links: LinkItem[];
};

export type OperationsExample = {
  header: { heading: string; description: string };
  metrics: Metric[];
  chart: { title: string; days: DayValue[] };
  lists: ListSection[];
};

export type PersonalExample = {
  header: { heading: string; description: string };
  actions: [string, ...string[]];
  briefing: { text: BriefingPart[]; source: string };
  suggestions: Suggestion[];
  list: ListSection & { note: string };
  often: LinkItem[];
};

/** Columns of the lists. The first one is the title of a row. */
const columns = {
  customer: { label: "Customer", type: "text" },
  due: { label: "Due", type: "date" },
  failed: { label: "Failed on", type: "date" },
  lastOrder: { label: "Last order", type: "date" },
  amount: { label: "Amount", type: "money" },
  revenue: { label: "Revenue in 2026", type: "money" },
} as const;

type Column = keyof typeof columns;
type Row = { title: string; status: string } & {
  [K in Column]?: (typeof columns)[K]["type"] extends "money" ? number : string;
};

/** Sorted by the last column, highest first. The rows have to be in this order. */
function list(
  title: string,
  itemName: string,
  keys: Column[],
  total: number,
  rows: Row[]
): ListSection {
  const attributes = keys.map((key) => ({ key, ...columns[key] }));
  return {
    title,
    total,
    sort: attributes[attributes.length - 1]?.label ?? itemName,
    columns: { title: itemName, status: "Status", attributes },
    items: rows.map((row) => ({
      title: row.title,
      status: row.status,
      fields: attributes.map((column) => {
        const value = row[column.key];
        // Values are checked against `columns` above.
        return value === undefined
          ? undefined
          : ({ ...column, value } as Field);
      }),
    })),
  };
}

/** One value per day, ending today. */
function days(values: number[]): DayValue[] {
  const today = Date.UTC(2026, 11, 3);
  return values.map((value, index) => {
    const daysAgo = values.length - 1 - index;
    const date = new Date(today - daysAgo * 24 * 60 * 60 * 1000);
    return { date: date.toISOString().slice(0, 10), value };
  });
}

type Version = {
  choice: StartChoiceExample;
  shortcuts: ShortcutsExample;
  operations: OperationsExample;
  personal: PersonalExample;
};

const longCustomer =
  "Internationale Kaffeerösterei und Handelsgesellschaft Alma & Söhne GmbH & Co. KG";
const longFreight =
  "Kestrel Logistics and Temperature-Controlled Freight Forwarding Ltd.";

const versions: Record<ContentVersion, Version> = {
  normal: {
    choice: {
      header: {
        heading: "Default page",
        description: "This page opens each time you sign in.",
      },
      settings: [
        {
          title: "You",
          entries: [
            "Profile",
            "Default page",
            "Automations",
            "Notifications",
            "Password",
          ],
        },
        { title: "Company", entries: ["Members", "Billing"] },
      ],
      choices: [
        {
          title: "Customers",
          description: "Most people in sales start here",
          icon: Building2,
          selected: true,
        },
        {
          title: "Orders",
          description: "Everything that is not delivered yet",
          icon: ShoppingCart,
        },
        {
          title: "Invoices",
          description: "Open and overdue invoices",
          icon: Receipt,
        },
        {
          title: "Last page I had open",
          description: "Carry on where you stopped",
          icon: History,
        },
      ],
      actions: ["Save"],
    },
    shortcuts: {
      heading: "Home",
      actions: [
        { title: "Create order", icon: PackagePlus },
        { title: "Add customer", icon: UserPlus },
        { title: "Write invoice", icon: Receipt },
        { title: "Send reminder", icon: BellRing },
      ],
      recent: [
        {
          title: "Alma Coffee GmbH",
          description: "Customer · Opened today",
          icon: Building2,
        },
        {
          title: "Order 1042",
          description: "Alma Coffee GmbH · Opened today",
          icon: ShoppingCart,
        },
        {
          title: "Invoice 2026-118",
          description: "Alma Coffee GmbH · Opened yesterday",
          icon: Receipt,
        },
        {
          title: "Fjord Outdoor AS",
          description: "Customer · Opened yesterday",
          icon: Building2,
        },
        {
          title: "Order 1037",
          description: "Alma Coffee GmbH · Opened on Monday",
          icon: ShoppingCart,
        },
      ],
      links: [
        { title: "Price list 2026", icon: Tag },
        { title: "Delivery times", icon: Package },
        { title: "Contract templates", icon: FileText },
        { title: "Handbook", icon: BookOpen },
        { title: "Contact support", icon: LifeBuoy },
      ],
    },
    operations: {
      header: {
        heading: "Home",
        description: "Thursday, 3 December · Updated at 09:40",
      },
      metrics: [
        { label: "To ship today", value: 34, comparison: "9 not packed yet" },
        { label: "Late orders", value: 6, comparison: "2 more than yesterday" },
        {
          label: "Failed payments",
          value: 14,
          comparison: "3 fewer than yesterday",
        },
        {
          label: "Overdue invoices",
          value: 11,
          comparison: "Same as yesterday",
        },
      ],
      chart: {
        title: "Orders received",
        days: days([41, 12, 9, 52, 48, 45, 50, 71, 28, 24, 58, 49, 47, 18]),
      },
      lists: [
        list("Late orders", "Order", ["customer", "due", "amount"], 6, [
          {
            title: "Order 1029",
            status: "Out of stock",
            customer: "Kestrel Logistics",
            due: "2026-12-01",
            amount: 14200,
          },
          {
            title: "Order 1033",
            status: "With carrier",
            customer: "Nordlicht Energie",
            due: "2026-12-02",
            amount: 8900,
          },
          {
            title: "Order 1031",
            status: "Not packed",
            customer: "Umbra Lighting",
            due: "2026-12-02",
            amount: 3690,
          },
        ]),
        list(
          "Failed payments",
          "Transaction",
          ["customer", "failed", "amount"],
          14,
          [
            {
              title: "TX-88119402",
              status: "Rejected by bank",
              customer: "Tidewater Insurance",
              failed: "2026-12-02",
              amount: 13100,
            },
            {
              title: "TX-88118377",
              status: "Card expired",
              customer: "Fjord Outdoor AS",
              failed: "2026-12-01",
              amount: 2450,
            },
            {
              title: "TX-88116025",
              status: "Card expired",
              customer: "Sable Interiors",
              failed: "2026-11-30",
              amount: 920,
            },
          ]
        ),
      ],
    },
    personal: {
      header: {
        heading: "Good morning, Jonas",
        description: "Thursday, 3 December",
      },
      actions: ["Edit page"],
      briefing: {
        text: [
          "Two of your customers need an answer today. ",
          { action: "Tell Kestrel Logistics about the late order" },
          ", and ",
          { action: "ask Tidewater Insurance for a new payment" },
          ", as the last one was rejected. You can also ",
          { action: "remind 3 customers of overdue invoices" },
          ".",
        ],
        source: "Written by AI at 08:55, from your customers and their orders",
      },
      suggestions: [
        {
          title: "Send me the list of open invoices every Monday",
          description: "As a spreadsheet by email, at 08:00.",
          reason: "You exported this list on the last 5 Mondays",
          action: "Set up",
          icon: Receipt,
        },
        {
          title: "Assign new customers from Berlin to me",
          description: "You get a notification for each one.",
          reason: "You assigned the last 7 to yourself",
          action: "Set up",
          icon: UserPlus,
        },
      ],
      list: {
        ...list(
          "My customers without a recent order",
          "Customer",
          ["lastOrder", "revenue"],
          8,
          [
            {
              title: "Papier & Co.",
              status: "Active",
              lastOrder: "2026-09-14",
              revenue: 9200,
            },
            {
              title: "Vale Architects",
              status: "Active",
              lastOrder: "2026-09-02",
              revenue: 6100,
            },
            {
              title: "Oakridge Books",
              status: "Paused",
              lastOrder: "2026-08-21",
              revenue: 2300,
            },
          ]
        ),
        note: "Added by you",
      },
      often: [
        {
          title: "Alma Coffee GmbH",
          description: "Opened 12 times this week",
          icon: Building2,
        },
        {
          title: "Failed payments",
          description: "Opened every morning",
          icon: Receipt,
        },
        {
          title: "Price list 2026",
          description: "Pinned by you",
          icon: Tag,
        },
      ],
    },
  },
  max: {
    choice: {
      header: {
        heading: "Default page",
        description:
          "This page opens each time you sign in, on all of your devices.",
      },
      settings: [
        {
          title: "You",
          entries: [
            "Profile",
            "Default page",
            "Automations",
            "Language, region and time zone",
            "Notifications and daily summaries",
            "Password and two-factor authentication",
          ],
        },
        {
          title: "Company",
          entries: [
            "Members and permissions",
            "Locations",
            "Billing and payment methods",
            "Connected applications",
          ],
        },
      ],
      choices: [
        {
          title: "Customers",
          description:
            "Suggested for key account management and customer success in Northern and Central Europe",
          icon: Building2,
          selected: true,
        },
        {
          title: "Contacts and responsibilities",
          description: "Everyone you work with, and who replaces them",
          icon: UserPlus,
        },
        {
          title: "Orders and framework agreements",
          description:
            "Everything that is not delivered yet, including partial deliveries",
          icon: ShoppingCart,
        },
        {
          title: "Invoices",
          description: "Open, overdue and disputed invoices",
          icon: Receipt,
        },
        {
          title: "Deliveries and customs clearance",
          description: "Shipments that wait for documents or a decision",
          icon: Package,
        },
        {
          title: "Last page I had open",
          description: "Carry on where you stopped, also on another device",
          icon: History,
        },
      ],
      actions: ["Save default page"],
    },
    shortcuts: {
      heading: "Home",
      actions: [
        { title: "Create order from framework agreement", icon: PackagePlus },
        { title: "Add customer with several locations", icon: UserPlus },
        { title: "Write collective invoice", icon: Receipt },
        { title: "Send reminder", icon: BellRing },
        { title: "Request contract approval", icon: FileText },
        { title: "Register return", icon: Package },
      ],
      recent: [
        {
          title: longCustomer,
          description: "Customer · Opened today",
          icon: Building2,
        },
        {
          title: "Order INT-2026-0048291-B (partial delivery 3 of 12)",
          description: `${longCustomer} · Opened today`,
          icon: ShoppingCart,
        },
        {
          title: "Collective invoice 2026-11-INT-0009417",
          description: `${longCustomer} · Opened yesterday`,
          icon: Receipt,
        },
        {
          title: longFreight,
          description: "Customer · Opened yesterday",
          icon: Building2,
        },
        {
          title: "Order INT-2026-0048290-A",
          description: "Kaffeerösterei Süd · Opened on Monday",
          icon: ShoppingCart,
        },
        {
          title: "Invoice 2026-10-INT-0009388",
          description: "Kaffeerösterei Süd · Opened on Monday",
          icon: Receipt,
        },
      ],
      links: [
        { title: "Price list 2026 for Northern and Central Europe", icon: Tag },
        { title: "Delivery times and customs regulations", icon: Package },
        { title: "Contract templates", icon: FileText },
        { title: "Handbook for new colleagues", icon: BookOpen },
        { title: "Contact support", icon: LifeBuoy },
      ],
    },
    operations: {
      header: {
        heading: "Home",
        description:
          "Thursday, 3 December · All locations in Northern and Central Europe · Updated at 09:40",
      },
      metrics: [
        {
          label: "To ship today, including partial deliveries",
          value: 12840,
          comparison: "3,206 not packed yet",
        },
        {
          label: "Late orders",
          value: 1318,
          comparison: "204 more than yesterday",
        },
        {
          label: "Failed payments",
          value: 9417,
          comparison: "1,120 fewer than on an average Thursday",
        },
        {
          label: "Waiting for customs clearance",
          value: 486,
          comparison: "Same as yesterday",
        },
      ],
      chart: {
        title: "Orders received at all locations",
        days: days([
          14120, 3980, 3105, 15260, 14870, 14015, 14690, 22480, 9870, 8240,
          16350, 15020, 14780, 5210,
        ]),
      },
      lists: [
        list("Late orders", "Order", ["customer", "due", "amount"], 1318, [
          {
            title: "Order INT-2026-0048291-B (partial delivery 3 of 12)",
            status: "Waiting for customs clearance",
            customer: longCustomer,
            due: "2026-11-20",
            amount: 1204500,
          },
          {
            title: "Order INT-2026-0048290-A",
            status: "Out of stock",
            customer: longFreight,
            due: "2026-11-27",
            amount: 986200,
          },
          {
            title: "Order INT-2026-0048112-A",
            status: "With carrier",
            customer: "Kaffeerösterei Süd",
            due: "2026-12-01",
            amount: 74300,
          },
        ]),
        list(
          "Failed payments",
          "Transaction",
          ["customer", "failed", "amount"],
          9417,
          [
            {
              title: "TX-0009417-INT-2026-11-0048291-B",
              status: "Rejected by the receiving bank",
              customer: longCustomer,
              failed: "2026-12-02",
              amount: 12480900,
            },
            {
              title: "TX-0009388-INT-2026-10-0048290-A",
              status: "Insufficient funds",
              customer: "Kaffeerösterei Süd",
              failed: "2026-12-02",
              amount: 986200,
            },
          ]
        ),
      ],
    },
    personal: {
      header: {
        heading: "Good morning, Dr. von Hohenberg-Schwarzenfeld",
        description: "Thursday, 3 December",
      },
      actions: ["Edit page", "Show the page of my team"],
      briefing: {
        text: [
          "Four of your customers need an answer today. ",
          { action: `Send the missing customs documents for ${longCustomer}` },
          ", so the third of twelve partial deliveries can continue. ",
          { action: `Answer the dispute of ${longFreight}` },
          ", and ",
          { action: "follow up on two contracts" },
          " that end this week.",
        ],
        source:
          "Written by AI at 08:55, from your customers, their orders, invoices and contracts",
      },
      suggestions: [
        {
          title:
            "Send me the list of open and disputed invoices in Northern and Central Europe every Monday",
          description:
            "As a spreadsheet by email, at 08:00 in your time zone, with one sheet for each location.",
          reason:
            "You exported this list with the same filters on the last 12 Mondays",
          action: "Set up weekly email",
          icon: Receipt,
        },
        {
          title: "Assign new customers from Berlin-Hohenschönhausen to me",
          description: "You get a notification for each one.",
          reason: "You assigned the last 27 to yourself",
          action: "Set up assignment",
          icon: UserPlus,
        },
        {
          title: "Attach the contract template to each new framework agreement",
          description:
            "Always the latest version, in the language of the customer.",
          reason: "You attached it by hand to the last 9 agreements",
          action: "Set up attachment",
          icon: FileText,
        },
      ],
      list: {
        ...list(
          "My customers in Northern and Central Europe without a recent order",
          "Customer",
          ["lastOrder", "revenue"],
          318,
          [
            {
              title: "Tidewater Marine Insurance",
              status: "Waiting for approval by legal department",
              lastOrder: "2026-09-14",
              revenue: 158000000,
            },
            {
              title: "Rivera, Castellanos, Montgomery & Associates Legal",
              status: "Ended",
              lastOrder: "2026-09-02",
              revenue: 3100000,
            },
            {
              title: "Oakridge Books",
              status: "Paused",
              revenue: 12000,
            },
          ]
        ),
        note: "Added by you",
      },
      often: [
        {
          title: longCustomer,
          description: "Opened 48 times this week",
          icon: Building2,
        },
        {
          title: "Failed payments",
          description: "Opened every morning",
          icon: Receipt,
        },
        {
          title: "Price list 2026 for Northern and Central Europe",
          description: "Pinned by you",
          icon: Tag,
        },
      ],
    },
  },
};

export const start = (version: ContentVersion) => versions[version];
