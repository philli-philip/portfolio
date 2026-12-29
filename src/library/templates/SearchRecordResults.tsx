import ActionBar from "../blocks/ActionBar";
import BackLink from "../blocks/BackLink";
import ConditionChips from "../blocks/ConditionChips";
import { approximateCount } from "../blocks/format";
import ItemList from "../blocks/ItemList";
import LoadMore from "../blocks/LoadMore";
import PageHeader from "../blocks/PageHeader";
import type { App } from "../data/app";
import type { RecordSearchExample } from "../data/transactions";
import OverviewLayout from "../layouts/OverviewLayout";
import AppPage from "./AppPage";

type Props = { app: App; example: RecordSearchExample };

/** A table of records, with the conditions that led to it. */
export default function SearchRecordResults({ app, example }: Props) {
  const { active, columns, items, total } = example;

  return (
    <AppPage app={app} current="Transaction search">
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
    </AppPage>
  );
}
