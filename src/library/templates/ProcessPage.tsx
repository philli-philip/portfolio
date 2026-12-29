import ActionBar from "../blocks/ActionBar";
import BackLink from "../blocks/BackLink";
import FormHeader from "../blocks/FormHeader";
import FormSections from "../blocks/FormSections";
import type { FormPageExample } from "../data/defineDataSet";
import FormLayout from "../layouts/FormLayout";

export default function ProcessPage({ example }: { example: FormPageExample }) {
  return (
    <FormLayout
      navigation={<BackLink label="Customers" />}
      header={<FormHeader {...example.header} isPage />}
      content={<FormSections sections={example.sections} />}
      actions={<ActionBar actions={example.actions} />}
    />
  );
}
