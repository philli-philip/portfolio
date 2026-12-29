import ActionBar from "../blocks/ActionBar";
import BackLink from "../blocks/BackLink";
import PageHeader from "../blocks/PageHeader";
import FormSections from "../blocks/FormSections";
import StepList from "../blocks/StepList";
import type { MultiStepExample } from "../data/defineDataSet";
import FormLayout from "../layouts/FormLayout";

export default function ProcessMultiStep({
  example,
}: {
  example: MultiStepExample;
}) {
  return (
    <FormLayout
      navigation={<BackLink label="Save and close" />}
      header={<PageHeader {...example.header} isPage />}
      steps={<StepList steps={example.steps} current={example.currentStep} />}
      content={<FormSections sections={[example.section]} />}
      actions={<ActionBar actions={example.actions} />}
    />
  );
}
