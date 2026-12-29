import type { ReactNode } from "react";
import AppHeader from "../blocks/AppHeader";
import type { App } from "../data/app";
import AppPage from "./AppPage";

type Props = {
  app: App;
  /** The page has its own search, so the one in the sidebar is left out. */
  hasSearch?: boolean;
  children: ReactNode;
};

/** The app around every start page, with "Home" selected. */
export default function StartPage({ app, hasSearch, children }: Props) {
  return (
    <AppPage
      app={app}
      current="Home"
      header={
        hasSearch ? <AppHeader name={app.name} search={null} /> : undefined
      }
    >
      {children}
    </AppPage>
  );
}
