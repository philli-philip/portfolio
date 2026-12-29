import { defineDataSet } from "./defineDataSet";

export const customer = defineDataSet({
  attributes: {
    name: { label: "Name", type: "text" },
    status: { label: "Status", type: "status" },
    owner: { label: "Account owner", type: "person" },
    email: { label: "Email", type: "email" },
    phone: { label: "Phone", type: "phone" },
    revenue: { label: "Annual revenue", type: "money" },
    plan: { label: "Plan", type: "text" },
    renewal: { label: "Renewal date", type: "date" },
    website: { label: "Website", type: "url", optional: true },
    address: { label: "Address", type: "text" },
    customerSince: { label: "Customer since", type: "date" },
    lastContact: { label: "Last contact", type: "date" },
    paymentTerms: { label: "Payment terms", type: "text" },
    vat: { label: "VAT number", type: "text" },
    industry: { label: "Industry", type: "text" },
    companySize: { label: "Company size", type: "text" },
    language: { label: "Language", type: "text" },
    notes: { label: "Notes", type: "longText", optional: true },
  },

  related: {
    orders: "Orders",
    contacts: "Contacts",
    invoices: "Invoices",
    activity: "Activity",
  },

  actions: [
    "edit",
    "note",
    "export",
    "changeOwner",
    "requestApproval",
    "merge",
    "archive",
    "delete",
    "save",
    "create",
    "continue",
    "back",
    "cancel",
  ],

  details: {
    dialog: {
      header: { title: "name" },
      content: ["status", "owner", "email", "phone", "revenue"],
      actions: ["edit"],
    },
    drawer: {
      header: { title: "name", status: "status" },
      content: [
        "owner",
        "email",
        "phone",
        "revenue",
        "plan",
        "renewal",
        "website",
        "address",
        "customerSince",
        "lastContact",
      ],
      actions: ["edit", "note"],
    },
    page: {
      header: { title: "name", status: "status" },
      sections: {
        Contact: [
          "owner",
          "email",
          "phone",
          "website",
          "address",
          "language",
          "lastContact",
        ],
        Contract: [
          "plan",
          "revenue",
          "renewal",
          "paymentTerms",
          "customerSince",
        ],
        Company: ["industry", "companySize", "vat", "notes"],
      },
      actions: ["edit", "note", "export"],
    },
    complexPage: {
      header: { title: "name", status: "status" },
      tabs: ["orders", "contacts", "invoices", "activity"],
      sections: {
        Contact: [
          "owner",
          "email",
          "phone",
          "website",
          "address",
          "language",
          "lastContact",
        ],
        Contract: [
          "plan",
          "revenue",
          "renewal",
          "paymentTerms",
          "customerSince",
        ],
        Company: ["industry", "companySize", "vat", "notes"],
      },
      linkedObjects: ["contacts", "orders", "invoices"],
      actions: [
        "edit",
        "note",
        "export",
        "changeOwner",
        "requestApproval",
        "merge",
        "archive",
        "delete",
      ],
    },
  },

  process: {
    dialog: {
      header: { heading: "Change account owner", object: "name" },
      content: ["owner", "email"],
      actions: ["changeOwner", "cancel"],
    },
    drawer: {
      header: { heading: "Edit contact details", object: "name" },
      content: ["owner", "email", "phone", "website", "address"],
      actions: ["save", "cancel"],
    },
    page: {
      header: {
        heading: "New customer",
        description:
          "The account owner is notified once the customer is created.",
      },
      sections: {
        Company: ["name", "industry", "companySize", "vat"],
        Contact: ["email", "phone", "website", "address", "language"],
        Contract: ["owner", "plan", "paymentTerms", "renewal", "notes"],
      },
      errors: { vat: "Enter the VAT number" },
      actions: ["create", "cancel"],
    },
    multiStep: {
      header: {
        heading: "New customer",
        description: "Your answers are saved after each step.",
      },
      steps: {
        Company: ["name", "industry", "companySize", "vat"],
        Contact: ["email", "phone", "website", "address", "language"],
        Contract: ["owner", "plan", "paymentTerms", "renewal", "notes"],
      },
      currentStep: 2,
      errors: { phone: "Enter a phone number" },
      actions: ["continue", "back"],
    },
  },

  versions: {
    normal: {
      values: {
        name: "Alma Coffee GmbH",
        status: "Active",
        owner: "Jonas Weber",
        email: "hello@alma.example",
        phone: "+49 30 23125 014",
        revenue: 48000,
        plan: "Business",
        renewal: "2027-03-01",
        website: "alma.example",
        address: "Torstraße 12, 10119 Berlin",
        customerSince: "2021-05-14",
        lastContact: "2026-12-02",
        paymentTerms: "30 days",
        vat: "DE999999999",
        industry: "Food and drink",
        companySize: "11–50 employees",
        language: "German",
        notes: "Prefers to be contacted by email.",
      },
      related: {
        orders: {
          total: 12,
          items: [
            { title: "Order 1042", description: "€3,200 · Delivered" },
            { title: "Order 1037", description: "€1,850 · Delivered" },
            { title: "Order 1021", description: "€4,100 · Delivered" },
          ],
        },
        contacts: {
          total: 2,
          items: [
            { title: "Mira Lindner", description: "Purchasing" },
            { title: "Tom Adler", description: "Finance" },
          ],
        },
        invoices: {
          total: 9,
          items: [
            { title: "Invoice 2026-118", description: "€3,200 · Open" },
            { title: "Invoice 2026-097", description: "€1,850 · Paid" },
            { title: "Invoice 2026-081", description: "€4,100 · Paid" },
          ],
        },
        activity: {
          total: 24,
          items: [{ title: "Call with Mira Lindner", description: "2 Dec" }],
        },
      },
      actions: {
        edit: "Edit",
        note: "Add note",
        export: "Export",
        changeOwner: "Change owner",
        requestApproval: "Request approval",
        merge: "Merge",
        archive: "Archive",
        delete: "Delete",
        save: "Save",
        create: "Create customer",
        continue: "Continue",
        back: "Back",
        cancel: "Cancel",
      },
      siblings: [
        "Brightside Dental",
        "Fjord Outdoor AS",
        "Kestrel Logistics",
        "Lumen Studio",
        "Nordlicht Energie",
        "Papier & Co.",
        "Rivera Legal",
      ],
    },
    max: {
      values: {
        name: "Internationale Kaffeerösterei und Handelsgesellschaft Alma & Söhne GmbH & Co. KG",
        status: "Waiting for approval by legal department",
        owner: "Dr. Maximiliane von Hohenberg-Schwarzenfeld",
        email:
          "accounts-payable.international@kaffeeroesterei-alma-und-soehne.example",
        phone: "+49 30 23125 014 ext. 48291",
        revenue: 1284950000,
        plan: "Enterprise Plus with extended support, dedicated infrastructure and custom data retention",
        renewal: "2027-09-30",
        website:
          "www.kaffeeroesterei-alma-und-soehne.example/international/wholesale/partners",
        address:
          "Gewerbepark Berlin-Hohenschönhausen, Building 14b, 3rd floor, Marzahner Chaussee 1048–1052, 13053 Berlin, Germany",
        customerSince: "1998-11-23",
        lastContact: "2026-12-28",
        paymentTerms:
          "90 days after receipt of a complete and approved collective invoice, 2% discount within 14 days",
        vat: "DE999999999, ATU99999999, CHE-999.999.999 MWST",
        industry:
          "Import, roasting, wholesale and retail of coffee, tea, cocoa and related equipment",
        companySize: "10,000+ employees in 46 countries",
        language: "German, English, Italian, Brazilian Portuguese",
        notes:
          "All contract changes need written approval from the legal department and from the regional managing director. Deliveries to the Hohenschönhausen warehouse are only possible on weekdays between 6:00 and 9:30, and have to be announced two working days in advance. Invoices are only accepted with a purchase order number.",
      },
      related: {
        orders: {
          total: 12840,
          items: [
            {
              title: "Order INT-2026-0048291-B (partial delivery 3 of 12)",
              description:
                "€1,204,500 · Waiting for customs clearance documents",
            },
            {
              title: "Order INT-2026-0048290-A",
              description: "€986,200 · In production",
            },
            {
              title: "Order INT-2026-0048112-A",
              description: "€74,300 · Returned",
            },
          ],
        },
        contacts: {
          total: 318,
          items: [
            {
              title: "Prof. Dr. Konstantin-Alexander Freiherr von Rautenberg",
              description:
                "Regional Managing Director, Northern and Eastern Europe",
            },
            {
              title: "Maria Fernanda de Albuquerque Cavalcanti",
              description: "Head of International Purchasing",
            },
            { title: "Li Na", description: "Finance" },
          ],
        },
        invoices: {
          total: 9417,
          items: [
            {
              title: "Collective invoice 2026-11-INT-0009417",
              description: "€12,480,900 · Overdue by 42 days",
            },
            {
              title: "Invoice 2026-10-INT-0009388",
              description: "€986,200 · Disputed",
            },
            {
              title: "Invoice 2026-10-INT-0009371",
              description: "€74,300 · Credited",
            },
          ],
        },
        activity: {
          total: 56203,
          items: [
            { title: "Contract sent for approval", description: "Today" },
          ],
        },
      },
      actions: {
        edit: "Edit customer details",
        note: "Add an internal note",
        export: "Export all customer data",
        changeOwner: "Change account owner",
        requestApproval: "Request contract approval",
        merge: "Merge with another customer",
        archive: "Archive customer",
        delete: "Delete customer permanently",
        save: "Save customer details",
        create: "Create customer and notify owner",
        continue: "Save and continue to contract",
        back: "Back to company details",
        cancel: "Cancel without saving",
      },
      siblings: [
        "Brightside Dental and Orthodontics Partnership of Greater Manchester",
        "Fjord Outdoor AS",
        "Kestrel Logistics and Temperature-Controlled Freight Forwarding Ltd.",
        "Lumen Studio",
        "Nordlicht Energie Beteiligungsgesellschaft mbH",
        "Papier & Co.",
        "Rivera, Castellanos, Montgomery & Associates Legal",
        "Sable Interiors",
        "Tidewater Marine Insurance",
        "Umbra Lighting",
        "Vantage Point Surveying",
        "Willow & Finch",
      ],
    },
  },
});
