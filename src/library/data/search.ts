import {
  ArrowLeftRight,
  Building2,
  type LucideIcon,
  Receipt,
  ShoppingCart,
} from "lucide-react";
import type { ContentVersion } from "./defineDataSet";

type Entry = { title: string; description: string };
type Kind = "customers" | "orders" | "invoices" | "transactions";

/** Everything that can be found. The order is the order of the results. */
const kinds: Record<Kind, { title: string; icon: LucideIcon }> = {
  customers: { title: "Customers", icon: Building2 },
  orders: { title: "Orders", icon: ShoppingCart },
  invoices: { title: "Invoices", icon: Receipt },
  transactions: { title: "Transactions", icon: ArrowLeftRight },
};

/** How many matches of each kind an example shows. Kinds left out are not shown. */
const examples: Record<
  "suggestions" | "command" | "results",
  Partial<Record<Kind, number>>
> = {
  suggestions: { customers: 2, orders: 2, invoices: 1 },
  command: { customers: 2, orders: 1, invoices: 1 },
  results: { customers: 3, orders: 3, invoices: 3, transactions: 3 },
};

type Version = {
  query: string;
  /** Offered by the command dialog, such as an action for the best match. */
  actions: { title: string; shortcut?: string }[];
  matches: Record<Kind, { total: number; items: Entry[] }>;
};

const versions: Record<ContentVersion, Version> = {
  normal: {
    query: "alma",
    actions: [
      { title: "Create order for Alma Coffee GmbH" },
      { title: "Add note to Alma Coffee GmbH" },
    ],
    matches: {
      customers: {
        total: 2,
        items: [
          { title: "Alma Coffee GmbH", description: "Active · Berlin" },
          { title: "Palma Yachting SL", description: "Paused · Palma" },
        ],
      },
      orders: {
        total: 12,
        items: [
          { title: "Order 1042", description: "Alma Coffee GmbH · €3,200" },
          { title: "Order 1037", description: "Alma Coffee GmbH · €1,850" },
          { title: "Order 1021", description: "Alma Coffee GmbH · €4,100" },
        ],
      },
      invoices: {
        total: 9,
        items: [
          { title: "Invoice 2026-118", description: "Alma Coffee GmbH · Open" },
          { title: "Invoice 2026-097", description: "Alma Coffee GmbH · Paid" },
          { title: "Invoice 2026-081", description: "Alma Coffee GmbH · Paid" },
        ],
      },
      transactions: {
        total: 214,
        items: [
          {
            title: "TX-88120437",
            description: "Alma Coffee GmbH · €3,200 · 2 Dec 2026",
          },
          {
            title: "TX-88097712",
            description: "Alma Coffee GmbH · €1,850 · 14 Nov 2026",
          },
          {
            title: "TX-88041925",
            description: "Alma Coffee GmbH · €4,100 · 30 Oct 2026",
          },
        ],
      },
    },
  },
  max: {
    query: "Kaffeerösterei",
    actions: [
      {
        title:
          "Create order for Internationale Kaffeerösterei und Handelsgesellschaft Alma & Söhne GmbH & Co. KG",
      },
      { title: "Request contract approval" },
    ],
    matches: {
      customers: {
        total: 318,
        items: [
          {
            title:
              "Internationale Kaffeerösterei und Handelsgesellschaft Alma & Söhne GmbH & Co. KG",
            description:
              "Waiting for approval by legal department · Berlin-Hohenschönhausen",
          },
          { title: "Kaffeerösterei Süd", description: "Active · Freiburg" },
          {
            title: "Kleine Kaffeerösterei am Markt",
            description: "Ended · Bad Tölz",
          },
        ],
      },
      orders: {
        total: 12840,
        items: [
          {
            title: "Order INT-2026-0048291-B (partial delivery 3 of 12)",
            description:
              "Internationale Kaffeerösterei und Handelsgesellschaft Alma & Söhne GmbH & Co. KG · €1,204,500",
          },
          {
            title: "Order INT-2026-0048290-A",
            description: "Kaffeerösterei Süd · €986,200",
          },
          {
            title: "Order INT-2026-0048112-A",
            description: "Kaffeerösterei Süd · €74,300",
          },
        ],
      },
      invoices: {
        total: 9417,
        items: [
          {
            title: "Collective invoice 2026-11-INT-0009417",
            description:
              "Internationale Kaffeerösterei und Handelsgesellschaft Alma & Söhne GmbH & Co. KG · Overdue by 42 days",
          },
          {
            title: "Invoice 2026-10-INT-0009388",
            description: "Kaffeerösterei Süd · Disputed",
          },
          {
            title: "Invoice 2026-10-INT-0009371",
            description: "Kaffeerösterei Süd · Credited",
          },
        ],
      },
      transactions: {
        total: 4203118,
        items: [
          {
            title: "TX-0009417-INT-2026-11-0048291-B",
            description:
              "Internationale Kaffeerösterei und Handelsgesellschaft Alma & Söhne GmbH & Co. KG · €12,480,900",
          },
          {
            title: "TX-0009388-INT-2026-10-0048290-A",
            description: "Kaffeerösterei Süd · €986,200",
          },
          {
            title: "TX-0009371-INT-2026-10-0048112-A",
            description: "Kaffeerösterei Süd · €74,300",
          },
        ],
      },
    },
  },
};

export type Result = Entry & { icon: LucideIcon };
export type ResultGroup = { title: string; total: number; results: Result[] };

export type SearchExample = {
  query: string;
  actions: { title: string; shortcut?: string }[];
  groups: ResultGroup[];
  /** All matches, including those that are not shown. */
  total: number;
};

/** One example, ready for the templates. */
export function search(
  example: keyof typeof examples,
  version: ContentVersion
): SearchExample {
  const data = versions[version];
  const shown = Object.entries(examples[example]) as [Kind, number][];
  const groups = shown.map(([kind, count]) => ({
    ...kinds[kind],
    total: data.matches[kind].total,
    results: data.matches[kind].items
      .slice(0, count)
      .map((item) => ({ ...item, icon: kinds[kind].icon })),
  }));

  return {
    query: data.query,
    actions: data.actions,
    groups,
    total: Object.values(data.matches).reduce((sum, m) => sum + m.total, 0),
  };
}
