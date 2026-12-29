import ActionBar from "../blocks/ActionBar";
import BackLink from "../blocks/BackLink";
import FieldSections from "../blocks/FieldSections";
import ObjectHeader from "../blocks/ObjectHeader";
import RelatedObjects from "../blocks/RelatedObjects";
import Tabs from "../blocks/Tabs";
import type { App } from "../data/app";
import type { ComplexPageExample } from "../data/defineDataSet";
import PageLayout from "../layouts/PageLayout";
import AppPage from "./AppPage";

type Props = { app: App; example: ComplexPageExample };

export default function DetailTabs({ app, example }: Props) {
  return (
    <AppPage app={app} current={example.listTitle}>
      <PageLayout
        navigation={<BackLink label={example.listTitle} />}
        header={<ObjectHeader {...example.header} isPage />}
        actions={<ActionBar actions={example.actions} />}
        tabs={<Tabs tabs={[{ title: "Overview" }, ...example.tabs]} />}
        content={<FieldSections sections={example.sections} />}
        side={<RelatedObjects groups={example.linkedObjects} />}
      />
    </AppPage>
  );
}
