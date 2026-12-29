/** Every attribute type and the raw value it expects. Blocks decide how to show it. */
type ValueByType = {
  text: string;
  /** Several sentences */
  longText: string;
  status: string;
  person: string;
  email: string;
  phone: string;
  /** Without protocol, e.g. "alma.example" */
  url: string;
  /** Whole euros */
  money: number;
  /** ISO date, e.g. "2027-03-01" */
  date: string;
};

type AttributeType = keyof ValueByType;
type Attributes = Record<
  string,
  {
    label: string;
    type: AttributeType;
    /** Marked in forms. All other fields are required. */
    optional?: boolean;
  }
>;

/** Which version of the values is shown. */
export const contentVersions = ["normal", "max"] as const;
export type ContentVersion = (typeof contentVersions)[number];

/** Objects linked to this one, such as its orders. */
type Related = {
  /** All linked objects. Only the latest are listed in `items`. */
  total: number;
  items: LinkedObject[];
};

export type LinkedObject = {
  title: string;
  /** Shown below the title. If left out, amount and status are shown. */
  description?: string;
  status?: string;
  /** ISO date */
  date?: string;
  /** Whole euros */
  amount?: number;
};

/** What a list of linked objects can show. A missing value is shown as "–". */
const linkedAttributes = {
  status: { label: "Status", type: "status" },
  date: { label: "Date", type: "date" },
  amount: { label: "Amount", type: "money" },
} as const;
type LinkedAttribute = keyof typeof linkedAttributes;

type Version<A extends Attributes, R extends string, Action extends string> = {
  values: { [K in keyof A]: ValueByType[A[K]["type"]] };
  related: Record<R, Related>;
  /** The label of every action. */
  actions: Record<Action, string>;
  /** Other objects of the same kind. A value that is left out is shown as missing. */
  siblings: { [K in keyof A]?: ValueByType[A[K]["type"]] }[];
  /** All objects of this kind. Only one page of them is part of the data. */
  collection: {
    total: number;
    /** The groups of each attribute that is used for tabs or area navigation. */
    groups: { [K in keyof A]?: Group[] };
  };
};

export type Group = { title: string; total: number };

/** `K` are the attributes, `R` the linked objects and `Action` the actions to choose from. */
type Header<K> = { title: K; status?: K };
type Sections<K> = Record<string, readonly K[]>;
/** A section with the latest linked objects, newest first. */
type ListDefinition<R> = {
  list: R;
  /** Header of the first column, such as "Order". */
  itemName: string;
  /** The other columns. The status always comes first. */
  attributes: readonly LinkedAttribute[];
};
/** The first action is the primary one. */
type Actions<Action> = readonly [Action, ...Action[]];

/** What each example shows in its areas, in this order. */
type Details<K, R, Action> = {
  dialog: {
    header: Header<K>;
    content: readonly K[];
    actions: Actions<Action>;
  };
  drawer: {
    header: Header<K>;
    content: readonly K[];
    actions: Actions<Action>;
  };
  page: {
    header: Header<K>;
    /** Each one shows either attributes or a list of linked objects. */
    sections: Record<string, readonly K[] | ListDefinition<R>>;
    actions: Actions<Action>;
  };
  complexPage: {
    header: Header<K>;
    /** Tabs after the overview. */
    tabs: readonly R[];
    /** Shown in the overview. */
    sections: Sections<K>;
    /** Shown beside the overview. */
    linkedObjects: readonly R[];
    actions: Actions<Action>;
  };
};

/** `heading` names the task, `object` is the attribute that says what it is about. */
type FormHeader<K> = { heading: string; description?: string; object?: K };
/** Messages for fields that are shown empty and with an error. */
type Errors<K extends PropertyKey> = { [Key in K]?: string };

/** What each example of a process shows in its areas, in this order. */
type Process<K extends PropertyKey, Action> = {
  dialog: {
    header: FormHeader<K>;
    content: readonly K[];
    actions: Actions<Action>;
  };
  drawer: {
    header: FormHeader<K>;
    content: readonly K[];
    actions: Actions<Action>;
  };
  page: {
    header: FormHeader<K>;
    sections: Sections<K>;
    errors?: Errors<K>;
    actions: Actions<Action>;
  };
  multiStep: {
    header: FormHeader<K>;
    /** One section per step. A review is added as the last step. */
    steps: Sections<K>;
    /** The step that is shown, counted from 1. */
    currentStep: number;
    errors?: Errors<K>;
    actions: Actions<Action>;
  };
};

/** An overview grows by adding areas, so all examples share the same options. */
type OverviewDefinition<K, Action> = {
  header: { heading: string; description?: string };
  /** The first action is the primary one. */
  actions: Actions<Action>;
  /** One item. Attributes are columns, or lines on small screens. */
  item: { title: K; status?: K; attributes: readonly K[] };
  sort: K;
  /** Adds a checkbox and a menu to each item. */
  selectable?: boolean;
  /** Adds search, these filters and sorting. */
  filters?: readonly K[];
  /** One tab for each group of this attribute. */
  tabs?: K;
  /** Replaces the main navigation: one section for each attribute, with its groups. */
  areaNavigation?: readonly K[];
  /** Splits the items into pages. Otherwise all are shown. */
  pagination?: boolean;
};

/** What each example of an overview shows in its areas. */
type Overview<K, Action> = {
  simple: OverviewDefinition<K, Action>;
  filters: OverviewDefinition<K, Action>;
  tabs: OverviewDefinition<K, Action>;
  areaNavigation: OverviewDefinition<K, Action>;
};

type DataSetDefinition<
  A extends Attributes,
  R extends string,
  Action extends string
> = {
  /** Name of all objects of this kind, as in the navigation of the app. */
  title: string;
  /** What exists: every attribute, defined once. */
  attributes: A;
  /** Names of the linked objects. */
  related: Record<R, string>;
  /** Names of the actions. Their labels are part of each version. */
  actions: readonly Action[];
  details: Details<NoInfer<keyof A>, NoInfer<R>, NoInfer<Action>>;
  process: Process<NoInfer<keyof A>, NoInfer<Action>>;
  overview: Overview<NoInfer<keyof A>, NoInfer<Action>>;
  /** The values. All versions have to fill the same attributes and actions. */
  versions: Record<
    ContentVersion,
    Version<NoInfer<A>, NoInfer<R>, NoInfer<Action>>
  >;
};

export type Field = {
  [T in AttributeType]: {
    key: string;
    label: string;
    type: T;
    optional?: boolean;
    value: ValueByType[T];
  };
}[AttributeType];

export type FieldSection = { title: string; fields: Field[] };
/** The same parts as an overview, for a few items. */
export type ListSection = Pick<
  OverviewExample,
  "columns" | "items" | "sort" | "total"
> & { title: string };
export type RelatedGroup = Related & { key: string; title: string };

type Base = {
  /** Name of the list the object belongs to. */
  listTitle: string;
  header: { title: string; status?: string };
  actions: [string, ...string[]];
};

/** For the dialog and drawer. */
export type PanelExample = Base & { content: Field[]; siblings: string[] };
export type PageExample = Base & {
  sections: (FieldSection | ListSection)[];
};
export type ComplexPageExample = Base & {
  sections: FieldSection[];
  tabs: RelatedGroup[];
  linkedObjects: RelatedGroup[];
};

export type FormField = Field & { error?: string };
export type FormSection = { title: string; fields: FormField[] };

type FormBase = {
  /** Name of the list the object belongs to. */
  listTitle: string;
  header: { heading: string; description?: string; object?: string };
  actions: [string, ...string[]];
};

/** For the dialog and drawer. */
export type FormPanelExample = FormBase & {
  content: FormField[];
  /** Name of the object in the list behind the form. */
  selected: string;
  siblings: string[];
};
export type FormPageExample = FormBase & { sections: FormSection[] };
export type MultiStepExample = FormBase & {
  steps: string[];
  /** Counted from 1. */
  currentStep: number;
  /** The section of the current step. */
  section: FormSection;
};

export type OverviewItem = {
  title: string;
  status?: string;
  /** In the order of `columns.attributes`, `undefined` if the value is missing. */
  fields: (Field | undefined)[];
};

export type OverviewExample = {
  header: { heading: string; description?: string };
  actions: [string, ...string[]];
  columns: {
    title: string;
    status?: string;
    attributes: { key: string; label: string; type: AttributeType }[];
  };
  items: OverviewItem[];
  /** Label of the attribute the items are sorted by. */
  sort: string;
  selectable: boolean;
  filters?: string[];
  tabs?: Group[];
  areaNavigation?: { title: string; groups: Group[] }[];
  total: number;
  pagination: boolean;
};

/** One data set with the values of one version, ready for the templates. */
export type DataSet = {
  details: (version: ContentVersion) => {
    dialog: PanelExample;
    drawer: PanelExample;
    page: PageExample;
    complexPage: ComplexPageExample;
  };
  process: (version: ContentVersion) => {
    dialog: FormPanelExample;
    drawer: FormPanelExample;
    page: FormPageExample;
    multiStep: MultiStepExample;
  };
  overview: (version: ContentVersion) => {
    simple: OverviewExample;
    filters: OverviewExample;
    tabs: OverviewExample;
    areaNavigation: OverviewExample;
  };
};

export function defineDataSet<
  const A extends Attributes,
  const R extends string,
  const Action extends string
>(definition: DataSetDefinition<A, R, Action>): DataSet {
  /** Looks up names from the definition in one version. */
  function lookUp(version: ContentVersion) {
    const {
      values,
      related,
      actions: labels,
      siblings,
    } = definition.versions[version];

    // `values` is checked against `attributes` above, so type and value match.
    const fields = (keys: readonly (keyof A)[]) =>
      keys.map(
        (key) =>
          ({
            key,
            ...definition.attributes[key],
            value: values[key],
          } as Field)
      );

    const title = definition.details.dialog.header.title;

    return {
      text: (key: keyof A) => String(values[key]),
      /** The names of the other objects, for the list behind a dialog or drawer. */
      siblings: siblings.map((sibling) => String(sibling[title])),
      fields,
      sections: (groups: Sections<keyof A>) =>
        Object.entries(groups).map(([title, keys]) => ({
          title,
          fields: fields(keys),
        })),
      list: (title: string, definition: ListDefinition<R>): ListSection => {
        const { total, items } = related[definition.list];
        const keys = definition.attributes.filter((key) => key !== "status");
        return {
          title,
          total,
          columns: {
            title: definition.itemName,
            status: definition.attributes.includes("status")
              ? linkedAttributes.status.label
              : undefined,
            attributes: keys.map((key) => ({ key, ...linkedAttributes[key] })),
          },
          items: items.map((item) => ({
            title: item.title,
            status: item.status,
            fields: keys.map((key) =>
              item[key] === undefined
                ? undefined
                : ({ key, ...linkedAttributes[key], value: item[key] } as Field)
            ),
          })),
          sort: linkedAttributes.date.label,
        };
      },
      linked: (keys: readonly R[]) =>
        keys.map((key) => ({
          key,
          title: definition.related[key],
          ...related[key],
        })),
      actions: ([primary, ...others]: Actions<Action>): [
        string,
        ...string[]
      ] => [labels[primary], ...others.map((action) => labels[action])],
    };
  }

  return {
    details(version) {
      const { dialog, drawer, page, complexPage } = definition.details;
      const { text, fields, sections, list, linked, actions, siblings } =
        lookUp(version);

      const base = (example: {
        header: Header<keyof A>;
        actions: Actions<Action>;
      }): Base => ({
        listTitle: definition.title,
        header: {
          title: text(example.header.title),
          status:
            example.header.status === undefined
              ? undefined
              : text(example.header.status),
        },
        actions: actions(example.actions),
      });

      return {
        dialog: { ...base(dialog), content: fields(dialog.content), siblings },
        drawer: { ...base(drawer), content: fields(drawer.content), siblings },
        page: {
          ...base(page),
          sections: Object.entries(page.sections).map(([title, section]) =>
            "list" in section
              ? list(title, section)
              : { title, fields: fields(section) }
          ),
        },
        complexPage: {
          ...base(complexPage),
          tabs: linked(complexPage.tabs),
          sections: sections(complexPage.sections),
          linkedObjects: linked(complexPage.linkedObjects),
        },
      };
    },

    process(version) {
      const { dialog, drawer, page, multiStep } = definition.process;
      const { text, fields, sections, actions, siblings } = lookUp(version);

      const base = (example: {
        header: FormHeader<keyof A>;
        actions: Actions<Action>;
      }): FormBase => ({
        listTitle: definition.title,
        header: {
          ...example.header,
          object:
            example.header.object === undefined
              ? undefined
              : text(example.header.object),
        },
        actions: actions(example.actions),
      });

      const formSections = (
        groups: Sections<keyof A>,
        errors: Errors<keyof A> = {}
      ): FormSection[] =>
        sections(groups).map(({ title, fields }) => ({
          title,
          fields: fields.map((field) => ({
            ...field,
            error: errors[field.key as keyof A],
          })),
        }));

      const behind = {
        selected: text(definition.details.dialog.header.title),
        siblings,
      };

      const steps = formSections(multiStep.steps, multiStep.errors);
      const section = steps[multiStep.currentStep - 1];
      if (!section) throw new Error("`currentStep` has to be one of the steps");

      return {
        dialog: { ...base(dialog), content: fields(dialog.content), ...behind },
        drawer: { ...base(drawer), content: fields(drawer.content), ...behind },
        page: {
          ...base(page),
          sections: formSections(page.sections, page.errors),
        },
        multiStep: {
          ...base(multiStep),
          steps: [...steps.map(({ title }) => title), "Review"],
          currentStep: multiStep.currentStep,
          section,
        },
      };
    },

    overview(version) {
      const { values, siblings, collection } = definition.versions[version];
      const { attributes } = definition;
      const { actions } = lookUp(version);

      const groups = (key: keyof A): Group[] => {
        const found = collection.groups[key];
        if (!found) {
          throw new Error(`Add "${String(key)}" to \`collection.groups\``);
        }
        return found;
      };

      const example = (
        overview: OverviewDefinition<keyof A, Action>
      ): OverviewExample => {
        const { item, sort, filters, tabs, areaNavigation } = overview;
        const rows: (typeof siblings)[number][] = [values, ...siblings];
        const attribute = (key: keyof A) => attributes[key] as A[keyof A];
        const label = (key: keyof A) => attribute(key).label;

        const items = [...rows]
          .sort((a, b) => compare(a[sort], b[sort]))
          .map((row) => ({
            title: String(row[item.title] ?? "–"),
            status: item.status && (row[item.status] as string | undefined),
            fields: item.attributes.map((key) =>
              row[key] === undefined
                ? undefined
                : ({ key, ...attributes[key], value: row[key] } as Field)
            ),
          }));

        return {
          header: overview.header,
          actions: actions(overview.actions),
          columns: {
            title: label(item.title),
            status: item.status && label(item.status),
            attributes: item.attributes.map((key) => ({
              key: String(key),
              label: label(key),
              type: attribute(key).type,
            })),
          },
          items,
          sort: label(sort),
          selectable: overview.selectable ?? false,
          filters: filters?.map(label),
          tabs: tabs && [
            { title: "All", total: collection.total },
            ...groups(tabs),
          ],
          areaNavigation: areaNavigation?.map((key) => ({
            title: label(key),
            groups: groups(key),
          })),
          total:
            overview.pagination || tabs || areaNavigation
              ? collection.total
              : items.length,
          pagination: overview.pagination ?? false,
        };
      };

      const { simple, filters, tabs, areaNavigation } = definition.overview;
      return {
        simple: example(simple),
        filters: example(filters),
        tabs: example(tabs),
        areaNavigation: example(areaNavigation),
      };
    },
  };
}

/** Ascending, with missing values at the end. */
function compare(a?: string | number, b?: string | number) {
  if (a === undefined || b === undefined) {
    return Number(a === undefined) - Number(b === undefined);
  }
  return typeof a === "number" && typeof b === "number"
    ? a - b
    : String(a).localeCompare(String(b), "en");
}
