import ActionBar from "../blocks/ActionBar";
import FieldList from "../blocks/FieldList";
import ObjectHeader from "../blocks/ObjectHeader";
import ObjectList from "../blocks/ObjectList";
import type { PanelExample } from "../data/defineDataSet";
import DrawerLayout from "../layouts/DrawerLayout";

export default function DetailDrawer({ example }: { example: PanelExample }) {
  return (
    <DrawerLayout
      behind={
        <ObjectList
          title="Customers"
          items={example.siblings}
          selected={example.header.title}
        />
      }
      header={<ObjectHeader {...example.header} />}
      content={<FieldList fields={example.content} />}
      actions={<ActionBar actions={example.actions} />}
    />
  );
}
