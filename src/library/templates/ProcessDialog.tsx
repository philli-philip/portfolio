import ActionBar from "../blocks/ActionBar";
import FormFields from "../blocks/FormFields";
import PageHeader from "../blocks/PageHeader";
import type { App } from "../data/app";
import type { FormPanelExample } from "../data/defineDataSet";
import DialogLayout from "../layouts/DialogLayout";
import ListBehind from "./ListBehind";

type Props = { app: App; example: FormPanelExample };

export default function ProcessDialog({ app, example }: Props) {
  return (
    <DialogLayout
      behind={
        <ListBehind
          app={app}
          title={example.listTitle}
          selected={example.selected}
          siblings={example.siblings}
        />
      }
      label={example.header.heading}
      header={<PageHeader {...example.header} />}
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
