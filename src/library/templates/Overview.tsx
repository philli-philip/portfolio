import ActionBar from "../blocks/ActionBar";
import AppHeader from "../blocks/AppHeader";
import AppNavigation from "../blocks/AppNavigation";
import AreaNavigation from "../blocks/AreaNavigation";
import FilterBar from "../blocks/FilterBar";
import PageHeader from "../blocks/PageHeader";
import ItemList from "../blocks/ItemList";
import Pagination from "../blocks/Pagination";
import Tabs from "../blocks/Tabs";
import type { App } from "../data/app";
import type { OverviewExample } from "../data/defineDataSet";
import AppLayout from "../layouts/AppLayout";
import OverviewLayout from "../layouts/OverviewLayout";

type Props = { app: App; example: OverviewExample };

/** All sizes of an overview. An area is only there if the example has it. */
export default function Overview({ app, example }: Props) {
  const { header, tabs, areaNavigation, filters, items, total } = example;

  const page = (
    <OverviewLayout
      header={<PageHeader {...header} isPage />}
      actions={<ActionBar actions={example.actions} />}
      tabs={tabs && <Tabs tabs={tabs} />}
      filters={filters && <FilterBar filters={filters} sort={example.sort} />}
      content={
        <ItemList
          columns={example.columns}
          items={items}
          sort={example.sort}
          selectable={example.selectable}
        />
      }
      pagination={
        example.pagination && <Pagination shown={items.length} total={total} />
      }
    />
  );

  if (areaNavigation) {
    const all = { title: `All ${header.heading.toLowerCase()}`, total };
    return (
      <AppLayout
        region="Area navigation"
        navigation={
          <AreaNavigation
            title={header.heading}
            all={all}
            sections={areaNavigation}
          />
        }
        mobileTitle={all.title}
      >
        {page}
      </AppLayout>
    );
  }

  return (
    <AppLayout
      region="App navigation"
      top={<AppHeader name={app.name} />}
      navigation={<AppNavigation app={app} current={header.heading} />}
      mobileTitle={app.name}
    >
      {page}
    </AppLayout>
  );
}
