import type { ReactNode } from "react";
import AppHeader from "../blocks/AppHeader";
import AppNavigation from "../blocks/AppNavigation";
import type { App } from "../data/app";
import AppLayout from "../layouts/AppLayout";

type Props = {
  app: App;
  /** Title of the entry in the navigation the page belongs to, if there is one. */
  current?: string;
  /** Replaces the top of the sidebar, such as with an open search. */
  header?: ReactNode;
  /** The page is behind a dialog, so the catalog does not name its navigation. */
  isBehind?: boolean;
  children: ReactNode;
};

/** A page inside the app, with the main navigation beside it. */
export default function AppPage({
  app,
  current,
  header = <AppHeader name={app.name} />,
  isBehind,
  children,
}: Props) {
  return (
    <AppLayout
      region={isBehind ? undefined : "App navigation"}
      top={header}
      navigation={<AppNavigation app={app} current={current} />}
      mobileTitle={app.name}
    >
      {children}
    </AppLayout>
  );
}
