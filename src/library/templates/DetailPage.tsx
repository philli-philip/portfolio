import ActionBar from "../blocks/ActionBar";
import BackLink from "../blocks/BackLink";
import FieldSections from "../blocks/FieldSections";
import ObjectHeader from "../blocks/ObjectHeader";
import type { PageExample } from "../data/defineDataSet";
import PageLayout from "../layouts/PageLayout";

export default function DetailPage({ example }: { example: PageExample }) {
  return (
    <PageLayout
      navigation={<BackLink label="Customers" />}
      header={<ObjectHeader {...example.header} isPage />}
      actions={<ActionBar actions={example.actions} />}
      content={<FieldSections sections={example.sections} />}
    />
  );
}
