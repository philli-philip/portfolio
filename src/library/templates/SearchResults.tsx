import AppHeader from "../blocks/AppHeader";
import AppNavigation from "../blocks/AppNavigation";
import { approximateCount } from "../blocks/format";
import Highlight from "../blocks/Highlight";
import PageHeader from "../blocks/PageHeader";
import Tabs from "../blocks/Tabs";
import type { App } from "../data/app";
import type { SearchExample } from "../data/search";
import AppLayout from "../layouts/AppLayout";
import OverviewLayout from "../layouts/OverviewLayout";

type Props = { app: App; example: SearchExample };

/** Everything that matches, the best matches of each kind first. */
export default function SearchResults({ app, example }: Props) {
  const { query, groups, total } = example;

  return (
    <AppLayout
      region="App navigation"
      top={<AppHeader name={app.name} />}
      navigation={<AppNavigation app={app} />}
      mobileTitle={app.name}
    >
      <OverviewLayout
        header={<PageHeader heading={`Search results for ‘${query}’`} isPage />}
        tabs={
          <Tabs
            tabs={[
              { title: "All", total: approximateCount(total) },
              ...groups.map(({ title, total }) => ({
                title,
                total: approximateCount(total),
              })),
            ]}
          />
        }
        content={
          <div className="flex flex-col gap-6">
            {groups.map((group) => (
              <ResultGroup key={group.title} query={query} {...group} />
            ))}
          </div>
        }
      />
    </AppLayout>
  );
}

function ResultGroup({
  query,
  title,
  total,
  results,
}: SearchExample["groups"][number] & { query: string }) {
  return (
    <section className="rounded-lg border border-tpl-border bg-tpl-surface text-sm">
      <h2 className="px-4 pb-2 pt-4 font-semibold">{title}</h2>
      <ul className="divide-y divide-tpl-border">
        {results.map(({ title, description, icon: Icon }) => (
          <li key={title} className="flex gap-3 px-4 py-3">
            <Icon
              size={18}
              aria-hidden
              className="mt-px shrink-0 text-tpl-text-muted"
            />
            <div className="min-w-0 [overflow-wrap:anywhere]">
              <a href="#" className="font-medium">
                <Highlight text={title} query={query} />
              </a>
              <p className="text-tpl-text-muted">
                <Highlight text={description} query={query} />
              </p>
            </div>
          </li>
        ))}
      </ul>
      {total > results.length && (
        <a
          href="#"
          className="block border-t border-tpl-border px-4 py-3 font-medium"
        >
          See all {approximateCount(total)} {title.toLowerCase()}
        </a>
      )}
    </section>
  );
}
