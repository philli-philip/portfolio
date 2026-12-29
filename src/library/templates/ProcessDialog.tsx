import ActionBar from "../blocks/ActionBar";
import FormFields from "../blocks/FormFields";
import FormHeader from "../blocks/FormHeader";
import ObjectList from "../blocks/ObjectList";
import type { FormPanelExample } from "../data/defineDataSet";
import DialogLayout from "../layouts/DialogLayout";

export default function ProcessDialog({
  example,
}: {
  example: FormPanelExample;
}) {
  return (
    <DialogLayout
      behind={
        <ObjectList
          title="Customers"
          items={example.siblings}
          selected={example.selected}
        />
      }
      header={<FormHeader {...example.header} />}
      contentLabel="Form"
      content={
        <div className="pb-4 pt-1">
          <FormFields fields={example.content} />
        </div>
      }
      actions={<ActionBar actions={example.actions} />}
    />
  );
}
