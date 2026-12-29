import type { ReactNode } from "react";
import AppHeader from "../blocks/AppHeader";
import AppNavigation from "../blocks/AppNavigation";
import ObjectList from "../blocks/ObjectList";
import type { App } from "../data/app";
import AppLayout from "../layouts/AppLayout";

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
  header = <AppHeader name={app.name} />,
}: Props) {
  return (
    <AppLayout
      top={header}
      navigation={<AppNavigation app={app} current={title} />}
      mobileTitle={app.name}
    >
      <ObjectList title={title} items={siblings} selected={selected} />
    </AppLayout>
  );
}
