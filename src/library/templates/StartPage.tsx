import type { ReactNode } from "react";
import AppHeader from "../blocks/AppHeader";
import AppNavigation from "../blocks/AppNavigation";
import type { App } from "../data/app";
import AppLayout from "../layouts/AppLayout";

type Props = {
  app: App;
  /** The page has its own search, so the one in the sidebar is left out. */
  hasSearch?: boolean;
  children: ReactNode;
};

/** The app around every start page, with "Home" selected. */
export default function StartPage({ app, hasSearch, children }: Props) {
  return (
    <AppLayout
      region="App navigation"
      top={<AppHeader name={app.name} search={hasSearch ? null : undefined} />}
      navigation={<AppNavigation app={app} current="Home" />}
      mobileTitle={app.name}
    >
      {children}
    </AppLayout>
  );
}
