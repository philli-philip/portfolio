import ActionTiles from "../blocks/ActionTiles";
import LinkList from "../blocks/LinkList";
import PageHeader from "../blocks/PageHeader";
import SearchField from "../blocks/SearchField";
import type { App } from "../data/app";
import type { ShortcutsExample } from "../data/start";
import StartLayout from "../layouts/StartLayout";
import StartPage from "./StartPage";

type Props = { app: App; example: ShortcutsExample };

export default function StartShortcuts({ app, example }: Props) {
  return (
    <StartPage app={app} hasSearch>
      <StartLayout
        header={<PageHeader heading={example.heading} isPage />}
        lead={{
          region: "Search",
          content: (
            <SearchField
              placeholder="Search customers, orders and invoices"
              shortcut="⌘K"
            />
          ),
        }}
        areas={[
          {
            region: "Quick actions",
            content: <ActionTiles actions={example.actions} />,
          },
          {
            region: "Recently opened",
            content: (
              <LinkList title="Recently opened" links={example.recent} />
            ),
          },
        ]}
        side={{
          region: "Links",
          content: <LinkList title="Useful links" links={example.links} />,
        }}
      />
    </StartPage>
  );
}
