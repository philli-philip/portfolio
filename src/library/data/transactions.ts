import type { ContentVersion, Field, OverviewItem } from "./defineDataSet";

/** Columns of the result page. The first one is the title of a row. */
const columns = {
  reference: { label: "Reference", type: "text" },
  date: { label: "Date", type: "date" },
  customer: { label: "Customer", type: "text" },
  method: { label: "Method", type: "text" },
  reason: { label: "Reason", type: "text" },
  amount: { label: "Amount", type: "money" },
} as const;

/** What people can search by. `status` is a choice from a list. */
const conditions = {
  from: { label: "From", type: "date" },
  to: { label: "To", type: "date" },
  status: { label: "Status", type: "status" },
  method: { label: "Method", type: "status" },
  minimum: { label: "Amount from", type: "money" },
  maximum: { label: "Amount to", type: "money" },
  customer: { label: "Customer", type: "text" },
  reference: { label: "Reference", type: "text" },
} as const;

type Value<T extends string> = T extends "money" ? number : string;
type Values<C extends Record<string, { type: string }>> = {
  -readonly [K in keyof C]: Value<C[K]["type"]>;
};
type Conditions = Partial<Values<typeof conditions>>;

type Version = {
  savedSearches: string[];
  conditions: Conditions;
  total: number;
  /** Newest first. Only the first batch. */
  rows: Values<typeof columns>[];
};

const versions: Record<ContentVersion, Version> = {
  normal: {
    savedSearches: ["Failed this month", "Large transfers", "Refunds to check"],
    conditions: {
      from: "2026-03-01",
      to: "2026-03-31",
      status: "Failed",
      minimum: 500,
    },
    total: 1240,
    rows: [
      {
        reference: "TX-86120991",
        date: "2026-03-31",
        customer: "Kestrel Logistics",
        method: "Direct debit",
        reason: "Insufficient funds",
        amount: 14200,
      },
      {
        reference: "TX-86118204",
        date: "2026-03-30",
        customer: "Fjord Outdoor AS",
        method: "Card",
        reason: "Card expired",
        amount: 2450,
      },
      {
        reference: "TX-86110377",
        date: "2026-03-28",
        customer: "Nordlicht Energie",
        method: "Bank transfer",
        reason: "Wrong account number",
        amount: 28900,
      },
      {
        reference: "TX-86102816",
        date: "2026-03-26",
        customer: "Alma Coffee GmbH",
        method: "Direct debit",
        reason: "Insufficient funds",
        amount: 1850,
      },
      {
        reference: "TX-86097540",
        date: "2026-03-24",
        customer: "Tidewater Insurance",
        method: "Bank transfer",
        reason: "Rejected by bank",
        amount: 13100,
      },
      {
        reference: "TX-86093122",
        date: "2026-03-23",
        customer: "Umbra Lighting",
        method: "Card",
        reason: "Limit exceeded",
        amount: 3690,
      },
      {
        reference: "TX-86081765",
        date: "2026-03-19",
        customer: "Sable Interiors",
        method: "Card",
        reason: "Card expired",
        amount: 920,
      },
      {
        reference: "TX-86074018",
        date: "2026-03-17",
        customer: "Papier & Co.",
        method: "Direct debit",
        reason: "Insufficient funds",
        amount: 760,
      },
      {
        reference: "TX-86066359",
        date: "2026-03-13",
        customer: "Kestrel Logistics",
        method: "Direct debit",
        reason: "Insufficient funds",
        amount: 14200,
      },
      {
        reference: "TX-86051487",
        date: "2026-03-09",
        customer: "Willow & Finch",
        method: "Card",
        reason: "Limit exceeded",
        amount: 655,
      },
      {
        reference: "TX-86043290",
        date: "2026-03-05",
        customer: "Rivera Legal",
        method: "Bank transfer",
        reason: "Rejected by bank",
        amount: 2580,
      },
      {
        reference: "TX-86031874",
        date: "2026-03-02",
        customer: "Brightside Dental",
        method: "Card",
        reason: "Card expired",
        amount: 1030,
      },
    ],
  },
  max: {
    savedSearches: [
      "Failed international transfers above the approval limit of the regional managing director",
      "Large transfers",
      "Refunds to check",
      "Card payments without a matching invoice",
      "Month-end closing",
    ],
    conditions: {
      from: "2026-11-01",
      to: "2026-11-30",
      status: "Failed after several attempts",
      minimum: 500,
      maximum: 1500000000,
    },
    total: 4203118,
    rows: [
      {
        reference: "TX-0009417-INT-2026-11-0048291-B",
        date: "2026-11-30",
        customer:
          "Internationale Kaffeerösterei und Handelsgesellschaft Alma & Söhne GmbH & Co. KG",
        method: "International direct debit with extended confirmation period",
        reason:
          "Rejected by the correspondent bank because the reference of the framework agreement is missing",
        amount: 1284950000,
      },
      {
        reference: "TX-0009416-INT-2026-11-0048288-A",
        date: "2026-11-30",
        customer:
          "Kestrel Logistics and Temperature-Controlled Freight Forwarding Ltd.",
        method: "Bank transfer",
        reason:
          "Rejected by the correspondent bank because the reference of the framework agreement is missing",
        amount: 948120400,
      },
      {
        reference: "TX-0009402",
        date: "2026-11-28",
        customer: "Fjord Outdoor AS",
        method: "Card",
        reason: "Card expired",
        amount: 86500,
      },
      {
        reference: "TX-0009399-INT-2026-11-0048120-C",
        date: "2026-11-27",
        customer:
          "Internationale Kaffeerösterei und Handelsgesellschaft Alma & Söhne GmbH & Co. KG",
        method: "International direct debit with extended confirmation period",
        reason: "Insufficient funds",
        amount: 74300,
      },
      {
        reference: "TX-0009391",
        date: "2026-11-25",
        customer: "Nordlicht Energie Beteiligungsgesellschaft mbH",
        method: "Bank transfer",
        reason: "Wrong account number",
        amount: 340000000,
      },
      {
        reference: "TX-0009388-INT-2026-11-0048290-A",
        date: "2026-11-22",
        customer:
          "Kestrel Logistics and Temperature-Controlled Freight Forwarding Ltd.",
        method: "International direct debit with extended confirmation period",
        reason: "Limit exceeded",
        amount: 986200,
      },
      {
        reference: "TX-0009371",
        date: "2026-11-19",
        customer: "Papier & Co.",
        method: "Direct debit",
        reason: "Insufficient funds",
        amount: 9200,
      },
      {
        reference: "TX-0009364",
        date: "2026-11-14",
        customer: "Lumen Studio",
        method: "Card",
        reason: "Card expired",
        amount: 500,
      },
      {
        reference: "TX-0009350-INT-2026-11-0047731-A",
        date: "2026-11-09",
        customer:
          "Internationale Kaffeerösterei und Handelsgesellschaft Alma & Söhne GmbH & Co. KG",
        method: "Bank transfer",
        reason:
          "Rejected by the correspondent bank because the reference of the framework agreement is missing",
        amount: 12480900,
      },
      {
        reference: "TX-0009342",
        date: "2026-11-03",
        customer: "Willow & Finch",
        method: "Card",
        reason: "Limit exceeded",
        amount: 7900,
      },
    ],
  },
};

export type RecordSearchExample = {
  savedSearches: string[];
  /** All conditions, `field` is missing if one is not set. */
  form: { key: string; label: string; type: Field["type"]; field?: Field }[];
  /** Only the conditions that are set. */
  active: Field[];
  total: number;
  columns: {
    title: string;
    attributes: { key: string; label: string; type: Field["type"] }[];
  };
  items: OverviewItem[];
};

/** Searching transactions, for the form and the result page. */
export function transactions(version: ContentVersion): RecordSearchExample {
  const data = versions[version];
  const values = data.conditions;

  // Values are checked against `conditions` and `columns` above.
  const form = Object.entries(conditions).map(([key, condition]) => {
    const value = values[key as keyof typeof conditions];
    const field =
      value === undefined ? undefined : ({ key, ...condition, value } as Field);
    return { key, ...condition, field };
  });
  const active = form.flatMap(({ field }) => field ?? []);

  const { reference, ...attributes } = columns;
  const entries = Object.entries(attributes) as [
    keyof typeof attributes,
    { label: string; type: Field["type"] }
  ][];

  return {
    savedSearches: data.savedSearches,
    form,
    active,
    total: data.total,
    columns: {
      title: reference.label,
      attributes: entries.map(([key, column]) => ({ key, ...column })),
    },
    items: data.rows.map((row) => ({
      title: row.reference,
      fields: entries.map(
        ([key, column]) => ({ key, ...column, value: row[key] } as Field)
      ),
    })),
  };
}
