import ActionBar from "../blocks/ActionBar";
import FieldList from "../blocks/FieldList";
import ObjectHeader from "../blocks/ObjectHeader";
import type { App } from "../data/app";
import type { PanelExample } from "../data/defineDataSet";
import DrawerLayout from "../layouts/DrawerLayout";
import ListBehind from "./ListBehind";

type Props = { app: App; example: PanelExample };

export default function DetailDrawer({ app, example }: Props) {
  return (
    <DrawerLayout
      behind={
        <ListBehind
          app={app}
          title={example.listTitle}
          selected={example.header.title}
          siblings={example.siblings}
        />
      }
      label={example.header.title}
      header={<ObjectHeader {...example.header} />}
      content={<FieldList fields={example.content} />}
      actions={<ActionBar actions={example.actions} />}
    />
  );
}
