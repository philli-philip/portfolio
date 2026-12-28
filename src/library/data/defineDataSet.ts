/** Every attribute type and the raw value it expects. Blocks decide how to show it. */
type ValueByType = {
  text: string;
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
type Attributes = Record<string, { label: string; type: AttributeType }>;

/** Which version of the values is shown. */
export const contentVersions = ["normal", "max"] as const;
export type ContentVersion = (typeof contentVersions)[number];

/** Objects linked to this one, such as its orders. */
type Related = {
  /** All linked objects. Only the latest are listed in `items`. */
  total: number;
  items: { title: string; description: string }[];
};

type Version<A extends Attributes, R extends string, Action extends string> = {
  values: { [K in keyof A]: ValueByType[A[K]["type"]] };
  related: Record<R, Related>;
  /** The label of every action. */
  actions: Record<Action, string>;
  /** Other objects in the list this one was opened from. */
  siblings: string[];
};

/** `K` are the attributes, `R` the linked objects and `Action` the actions to choose from. */
type Header<K> = { title: K; status?: K };
type Sections<K> = Record<string, readonly K[]>;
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
    sections: Sections<K>;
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

type DataSetDefinition<
  A extends Attributes,
  R extends string,
  Action extends string
> = {
  /** What exists: every attribute, defined once. */
  attributes: A;
  /** Names of the linked objects. */
  related: Record<R, string>;
  /** Names of the actions. Their labels are part of each version. */
  actions: readonly Action[];
  details: Details<NoInfer<keyof A>, NoInfer<R>, NoInfer<Action>>;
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
    value: ValueByType[T];
  };
}[AttributeType];

export type FieldSection = { title: string; fields: Field[] };
export type RelatedGroup = Related & { key: string; title: string };

type Base = {
  header: { title: string; status?: string };
  actions: [string, ...string[]];
};

/** For the dialog and drawer. */
export type PanelExample = Base & { content: Field[]; siblings: string[] };
export type PageExample = Base & { sections: FieldSection[] };
export type ComplexPageExample = PageExample & {
  tabs: RelatedGroup[];
  linkedObjects: RelatedGroup[];
};

/** One data set with the values of one version, ready for the templates. */
export type DataSet = {
  details: (version: ContentVersion) => {
    dialog: PanelExample;
    drawer: PanelExample;
    page: PageExample;
    complexPage: ComplexPageExample;
  };
};

export function defineDataSet<
  const A extends Attributes,
  const R extends string,
  const Action extends string
>(definition: DataSetDefinition<A, R, Action>): DataSet {
  return {
    details(version) {
      const { values, related, siblings } = definition.versions[version];
      const { dialog, drawer, page, complexPage } = definition.details;

      const label = (action: Action) =>
        definition.versions[version].actions[action];

      const base = ({
        header: { title, status },
        actions: [primary, ...others],
      }: {
        header: Header<keyof A>;
        actions: Actions<Action>;
      }): Base => ({
        header: {
          title: String(values[title]),
          status: status === undefined ? undefined : String(values[status]),
        },
        actions: [label(primary), ...others.map(label)],
      });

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

      const sections = (groups: Sections<keyof A>) =>
        Object.entries(groups).map(([title, keys]) => ({
          title,
          fields: fields(keys),
        }));

      const linked = (keys: readonly R[]) =>
        keys.map((key) => ({
          key,
          title: definition.related[key],
          ...related[key],
        }));

      return {
        dialog: {
          ...base(dialog),
          content: fields(dialog.content),
          siblings,
        },
        drawer: {
          ...base(drawer),
          content: fields(drawer.content),
          siblings,
        },
        page: { ...base(page), sections: sections(page.sections) },
        complexPage: {
          ...base(complexPage),
          tabs: linked(complexPage.tabs),
          sections: sections(complexPage.sections),
          linkedObjects: linked(complexPage.linkedObjects),
        },
      };
    },
  };
}
