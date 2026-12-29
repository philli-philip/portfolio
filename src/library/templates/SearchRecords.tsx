import { Bookmark } from "lucide-react";
import ActionBar from "../blocks/ActionBar";
import AppHeader from "../blocks/AppHeader";
import AppNavigation from "../blocks/AppNavigation";
import ConditionForm from "../blocks/ConditionForm";
import PageHeader from "../blocks/PageHeader";
import type { App } from "../data/app";
import type { RecordSearchExample } from "../data/transactions";
import AppLayout from "../layouts/AppLayout";
import OverviewLayout from "../layouts/OverviewLayout";

type Props = { app: App; example: RecordSearchExample };

/** Conditions first. The results follow on a page of their own. */
export default function SearchRecords({ app, example }: Props) {
  const { form, savedSearches } = example;

  return (
    <AppLayout
      region="App navigation"
      top={<AppHeader name={app.name} />}
      navigation={<AppNavigation app={app} current="Transaction search" />}
      mobileTitle={app.name}
    >
      <OverviewLayout
        header={
          <PageHeader
            heading="Transaction search"
            description="Choose at least a period. Everything else narrows it down."
            isPage
          />
        }
        filters={
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <h2 className="w-full font-medium">Saved searches</h2>
            {savedSearches.map((title) => (
              <a
                key={title}
                href="#"
                className="flex min-h-[2.5rem] max-w-full items-center gap-2 rounded-md border border-tpl-border bg-tpl-surface px-3 py-2"
              >
                <Bookmark size={16} aria-hidden className="shrink-0" />
                <span className="line-clamp-2 min-w-0">{title}</span>
              </a>
            ))}
          </div>
        }
        content={<ConditionForm form={form} />}
        pagination={
          <ActionBar actions={["Show transactions", "Clear conditions"]} />
        }
        regions={{ filters: "Saved searches", pagination: "Actions" }}
      />
    </AppLayout>
  );
}
