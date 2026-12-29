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
  process: Process<NoInfer<keyof A>, NoInfer<Action>>;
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

export type FormField = Field & { error?: string };
export type FormSection = { title: string; fields: FormField[] };

type FormBase = {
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
};

export function defineDataSet<
  const A extends Attributes,
  const R extends string,
  const Action extends string
>(definition: DataSetDefinition<A, R, Action>): DataSet {
  /** Looks up names from the definition in one version. */
  function lookUp(version: ContentVersion) {
    const { values, related, actions: labels } = definition.versions[version];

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

    return {
      text: (key: keyof A) => String(values[key]),
      fields,
      sections: (groups: Sections<keyof A>) =>
        Object.entries(groups).map(([title, keys]) => ({
          title,
          fields: fields(keys),
        })),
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
      const { siblings } = definition.versions[version];
      const { dialog, drawer, page, complexPage } = definition.details;
      const { text, fields, sections, linked, actions } = lookUp(version);

      const base = (example: {
        header: Header<keyof A>;
        actions: Actions<Action>;
      }): Base => ({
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
        page: { ...base(page), sections: sections(page.sections) },
        complexPage: {
          ...base(complexPage),
          tabs: linked(complexPage.tabs),
          sections: sections(complexPage.sections),
          linkedObjects: linked(complexPage.linkedObjects),
        },
      };
    },

    process(version) {
      const { siblings } = definition.versions[version];
      const { dialog, drawer, page, multiStep } = definition.process;
      const { text, fields, sections, actions } = lookUp(version);

      const base = (example: {
        header: FormHeader<keyof A>;
        actions: Actions<Action>;
      }): FormBase => ({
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
  };
}
