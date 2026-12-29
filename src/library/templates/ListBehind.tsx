import type { ReactNode } from "react";
import ObjectList from "../blocks/ObjectList";
import type { App } from "../data/app";
import AppPage from "./AppPage";

type Props = {
  app: App;
  /** Also the entry in the navigation. */
  title: string;
  selected?: string;
  siblings: string[];
  /** Replaces the top of the sidebar, such as with an open search. */
  header?: ReactNode;
};

/** The page a dialog, drawer or search was opened from. */
export default function ListBehind({
  app,
  title,
  selected,
  siblings,
  header,
}: Props) {
  return (
    <AppPage app={app} current={title} header={header} isBehind>
      <ObjectList title={title} items={siblings} selected={selected} />
    </AppPage>
  );
}
