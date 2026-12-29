import { app } from "../data/app";
import { customer } from "../data/customer";
import { search } from "../data/search";
import { transactions } from "../data/transactions";
import type { Template } from ".";
import SearchCommand from "./SearchCommand";
import SearchRecordResults from "./SearchRecordResults";
import SearchRecords from "./SearchRecords";
import SearchResults from "./SearchResults";
import SearchSuggestions from "./SearchSuggestions";

export const searchTemplates: Template[] = [
  {
    type: "search",
    variant: "suggestions",
    layout: "searchSuggestions",
    title: "Search with suggestions",
    summary:
      "A field in the main navigation, which suggests a few matches while typing. Leads straight to an object, or to the result page.",
    guidance: {
      useWhen: [
        "People look for one object, and know part of its name or number.",
        "Many people are new or rarely use the app, and need to see that there is a search.",
        "The search covers everything in the app.",
      ],
      avoidWhen: [
        "People search for many objects at once, such as all failed payments.",
        "The field only searches the current page. Place it above the list instead.",
      ],
      larger:
        "Open the command dialog from the same field once people also want to start actions with the keyboard.",
    },
    render: (version) => (
      <SearchSuggestions
        app={app[version]}
        example={search("suggestions", version)}
        listTitle={customer.details(version).dialog.listTitle}
        siblings={customer.details(version).dialog.siblings}
      />
    ),
  },
  {
    type: "search",
    variant: "command",
    layout: "searchCommand",
    title: "Command dialog",
    summary:
      "Opens over any page with ⌘K, to find an object or start an action without the mouse. The result page is optional.",
    guidance: {
      useWhen: [
        "People use the app every day, and switch between objects all the time.",
        "The same actions are needed on many pages.",
        "People already work with the keyboard.",
      ],
      avoidWhen: [
        "It would be the only way to search or to start an action, as it is hidden.",
        "The app has few objects and few actions.",
        "An action needs several inputs. Open a process from here instead.",
      ],
      smaller:
        "Use suggestions if there are no actions to offer. Avoid two different searches in one app.",
    },
    render: (version) => (
      <SearchCommand
        app={app[version]}
        example={search("command", version)}
        listTitle={customer.details(version).dialog.listTitle}
        siblings={customer.details(version).dialog.siblings}
      />
    ),
  },
  {
    type: "search",
    variant: "records",
    layout: "searchRecords",
    title: "Record search",
    summary:
      "Asks for conditions first, to find some records among millions, such as transactions. Always leads to the result page for records.",
    guidance: {
      useWhen: [
        "There are far too many records to list, and most are never opened.",
        "People describe what they look for, such as a period, status or amount.",
        "People repeat the same searches, such as every month.",
      ],
      avoidWhen: [
        "People know the number of the record. Suggestions are faster.",
        "There are a few thousand items. An overview with filters shows results at once.",
      ],
      smaller:
        "Use an overview with filters if a first page of items is useful without any conditions.",
    },
    render: (version) => (
      <SearchRecords app={app[version]} example={transactions(version)} />
    ),
  },
  {
    type: "search",
    variant: "results",
    layout: "searchResults",
    title: "Result page",
    summary:
      "Shows the results of a global search, across different data types such as customers, orders and invoices. Suggestions and the command dialog lead here.",
    guidance: {
      useWhen: [
        "The match was not among the suggestions.",
        "People do not know which data type holds what they look for.",
        "People open several matches, one after the other.",
      ],
      avoidWhen: [
        "People almost always choose a suggestion. Then it can be left out.",
        "All results have the same data type. Use the result page for records.",
      ],
      larger:
        "Lead to the result page for records once people choose one data type, and want to compare or filter its results.",
    },
    render: (version) => (
      <SearchResults app={app[version]} example={search("results", version)} />
    ),
  },
  {
    type: "search",
    variant: "record-results",
    layout: "searchRecordResults",
    title: "Result page for records",
    summary:
      "Shows results within one data type, such as transactions, in a table with the conditions above it. The record search leads here.",
    guidance: {
      useWhen: [
        "All results share the same attributes, so people can compare them in columns.",
        "People change the conditions a few times until the result fits.",
        "The result is exported, or checked again later.",
      ],
      avoidWhen: [
        "People look for one object by name.",
        "People need totals and trends. Use a report.",
      ],
      smaller: "Use the result page if the search covers different data types.",
    },
    render: (version) => (
      <SearchRecordResults app={app[version]} example={transactions(version)} />
    ),
  },
];
