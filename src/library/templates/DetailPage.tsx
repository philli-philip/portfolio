import ActionBar from "../blocks/ActionBar";
import BackLink from "../blocks/BackLink";
import FieldSections from "../blocks/FieldSections";
import ObjectHeader from "../blocks/ObjectHeader";
import type { App } from "../data/app";
import type { PageExample } from "../data/defineDataSet";
import PageLayout from "../layouts/PageLayout";
import AppPage from "./AppPage";

type Props = { app: App; example: PageExample };

export default function DetailPage({ app, example }: Props) {
  return (
    <AppPage app={app} current={example.listTitle}>
      <PageLayout
        navigation={<BackLink label={example.listTitle} />}
        header={<ObjectHeader {...example.header} isPage />}
        actions={<ActionBar actions={example.actions} />}
        content={<FieldSections sections={example.sections} />}
      />
    </AppPage>
  );
}
