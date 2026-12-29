import { CornerDownLeft, Search, Zap } from "lucide-react";
import { approximateCount } from "../blocks/format";
import MatchList, { type MatchGroup } from "../blocks/MatchList";
import SearchField from "../blocks/SearchField";
import type { App } from "../data/app";
import type { SearchExample } from "../data/search";
import CommandLayout from "../layouts/CommandLayout";
import ListBehind from "./ListBehind";

type Props = {
  app: App;
  example: SearchExample;
  listTitle: string;
  siblings: string[];
};

export default function SearchCommand({
  app,
  example,
  listTitle,
  siblings,
}: Props) {
  const { query, groups, total } = example;

  const actions: MatchGroup = {
    title: "Actions",
    matches: example.actions.map((action) => ({ ...action, icon: Zap })),
  };
  const found: MatchGroup[] = groups.map(({ title, results }) => ({
    title,
    matches: results,
  }));
  const all: MatchGroup = {
    title: "All results",
    matches: [
      {
        title: `See all ${approximateCount(total)} results for ‘${query}’`,
        icon: Search,
      },
    ],
  };

  return (
    <CommandLayout
      behind={<ListBehind app={app} title={listTitle} siblings={siblings} />}
      field={
        <SearchField
          query={query}
          placeholder="Search or type a command"
          matchesId="matches"
          isPlain
        />
      }
      content={
        <MatchList
          id="matches"
          query={query}
          groups={[...found, actions, all]}
        />
      }
      hints={
        <ul className="flex gap-5 text-xs text-tpl-text-muted">
          <li>↑ ↓ Move</li>
          <li className="flex items-center gap-1">
            <CornerDownLeft size={12} aria-label="Enter" /> Open
          </li>
          <li>Esc Close</li>
        </ul>
      }
    />
  );
}
