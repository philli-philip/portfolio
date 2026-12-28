import ActionBar from "../blocks/ActionBar";
import BackLink from "../blocks/BackLink";
import FieldSections from "../blocks/FieldSections";
import ObjectHeader from "../blocks/ObjectHeader";
import ObjectTabs from "../blocks/ObjectTabs";
import RelatedObjects from "../blocks/RelatedObjects";
import type { ComplexPageExample } from "../data/defineDataSet";
import PageLayout from "../layouts/PageLayout";

export default function DetailTabs({
  example,
}: {
  example: ComplexPageExample;
}) {
  return (
    <PageLayout
      navigation={<BackLink label="Customers" />}
      header={<ObjectHeader {...example.header} isPage />}
      actions={<ActionBar actions={example.actions} />}
      tabs={<ObjectTabs groups={example.tabs} />}
      content={<FieldSections sections={example.sections} />}
      side={<RelatedObjects groups={example.linkedObjects} />}
    />
  );
}
