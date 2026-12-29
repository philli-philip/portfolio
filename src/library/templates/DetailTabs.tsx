import ActionBar from "../blocks/ActionBar";
import AppHeader from "../blocks/AppHeader";
import AppNavigation from "../blocks/AppNavigation";
import BackLink from "../blocks/BackLink";
import FieldSections from "../blocks/FieldSections";
import ObjectHeader from "../blocks/ObjectHeader";
import RelatedObjects from "../blocks/RelatedObjects";
import Tabs from "../blocks/Tabs";
import type { App } from "../data/app";
import type { ComplexPageExample } from "../data/defineDataSet";
import AppLayout from "../layouts/AppLayout";
import PageLayout from "../layouts/PageLayout";

type Props = { app: App; example: ComplexPageExample };

export default function DetailTabs({ app, example }: Props) {
  return (
    <AppLayout
      region="App navigation"
      top={<AppHeader name={app.name} />}
      navigation={<AppNavigation app={app} current={example.listTitle} />}
      mobileTitle={app.name}
    >
      <PageLayout
        navigation={<BackLink label={example.listTitle} />}
        header={<ObjectHeader {...example.header} isPage />}
        actions={<ActionBar actions={example.actions} />}
        tabs={<Tabs tabs={[{ title: "Overview" }, ...example.tabs]} />}
        content={<FieldSections sections={example.sections} />}
        side={<RelatedObjects groups={example.linkedObjects} />}
      />
    </AppLayout>
  );
}
