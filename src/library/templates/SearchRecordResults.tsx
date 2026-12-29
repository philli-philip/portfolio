import ActionBar from "../blocks/ActionBar";
import AppHeader from "../blocks/AppHeader";
import AppNavigation from "../blocks/AppNavigation";
import BackLink from "../blocks/BackLink";
import ConditionChips from "../blocks/ConditionChips";
import { approximateCount } from "../blocks/format";
import ItemList from "../blocks/ItemList";
import LoadMore from "../blocks/LoadMore";
import PageHeader from "../blocks/PageHeader";
import type { App } from "../data/app";
import type { RecordSearchExample } from "../data/transactions";
import AppLayout from "../layouts/AppLayout";
import OverviewLayout from "../layouts/OverviewLayout";

type Props = { app: App; example: RecordSearchExample };

/** A table of records, with the conditions that led to it. */
export default function SearchRecordResults({ app, example }: Props) {
  const { active, columns, items, total } = example;

  return (
    <AppLayout
      region="App navigation"
      top={<AppHeader name={app.name} />}
      navigation={<AppNavigation app={app} current="Transaction search" />}
      mobileTitle={app.name}
    >
      <OverviewLayout
        navigation={<BackLink label="Transaction search" />}
        header={
          <PageHeader
            heading={`${approximateCount(total)} transactions`}
            isPage
          />
        }
        actions={<ActionBar actions={["Save search", "Export"]} />}
        regions={{ filters: "Conditions", pagination: "Load more" }}
        filters={<ConditionChips conditions={active} />}
        content={
          <ItemList
            columns={columns}
            items={items}
            sort="Date"
            isDescending
            selectable={false}
          />
        }
        pagination={<LoadMore shown={items.length} total={total} />}
      />
    </AppLayout>
  );
}
