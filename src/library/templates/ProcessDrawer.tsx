import ActionBar from "../blocks/ActionBar";
import FormFields from "../blocks/FormFields";
import FormHeader from "../blocks/FormHeader";
import ObjectList from "../blocks/ObjectList";
import type { FormPanelExample } from "../data/defineDataSet";
import DrawerLayout from "../layouts/DrawerLayout";

export default function ProcessDrawer({
  example,
}: {
  example: FormPanelExample;
}) {
  return (
    <DrawerLayout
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
        <div className="py-4">
          <FormFields fields={example.content} />
        </div>
      }
      actions={<ActionBar actions={example.actions} />}
    />
  );
}
