import AppHeader from "../blocks/AppHeader";
import { approximateCount } from "../blocks/format";
import MatchList from "../blocks/MatchList";
import SearchField from "../blocks/SearchField";
import type { App } from "../data/app";
import type { SearchExample } from "../data/search";
import ListBehind from "./ListBehind";

type Props = {
  app: App;
  example: SearchExample;
  listTitle: string;
  siblings: string[];
};

/** From `lg` upwards the matches open below the field, otherwise both fill the screen. */
export default function SearchSuggestions({
  app,
  example,
  listTitle,
  siblings,
}: Props) {
  const { query } = example;

  return (
    <div className="relative h-screen overflow-hidden bg-tpl-canvas text-tpl-text">
      <ListBehind
        app={app}
        title={listTitle}
        siblings={siblings}
        header={
          <AppHeader
            name={app.name}
            search={
              <div className="relative">
                <div data-region="Search field" className="relative">
                  <SearchField query={query} matchesId="suggestions" />
                </div>
                <div
                  data-region="Suggestions"
                  className="absolute left-0 top-full mt-2 w-[28rem] rounded-lg border border-tpl-border bg-tpl-surface shadow-2xl"
                >
                  <Suggestions id="suggestions" example={example} />
                </div>
              </div>
            }
          />
        }
      />

      <section
        aria-label="Search"
        className="absolute inset-0 z-30 flex flex-col bg-tpl-surface lg:hidden"
      >
        <div
          data-region="Search field"
          className="relative flex shrink-0 items-center gap-2 border-b border-tpl-border p-2"
        >
          <SearchField query={query} matchesId="suggestions-mobile" isPlain />
          <button
            type="button"
            className="h-10 shrink-0 px-3 text-sm font-medium"
          >
            Cancel
          </button>
        </div>
        <div
          data-region="Suggestions"
          className="relative flex min-h-0 flex-col"
        >
          <div className="overflow-y-auto">
            <Suggestions id="suggestions-mobile" example={example} />
          </div>
        </div>
      </section>
    </div>
  );
}

function Suggestions({ id, example }: { id: string; example: SearchExample }) {
  const { query, groups, total } = example;

  return (
    <>
      <MatchList
        id={id}
        query={query}
        groups={groups.map(({ title, results }) => ({
          title,
          matches: results,
        }))}
      />
      <a
        href="#"
        className="block border-t border-tpl-border px-5 py-3 text-sm font-medium"
      >
        See all {approximateCount(total)} results
      </a>
    </>
  );
}
