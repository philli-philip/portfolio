import ActionBar from "../blocks/ActionBar";
import Briefing from "../blocks/Briefing";
import LinkList from "../blocks/LinkList";
import ListSection from "../blocks/ListSection";
import PageHeader from "../blocks/PageHeader";
import Suggestions from "../blocks/Suggestions";
import type { App } from "../data/app";
import type { PersonalExample } from "../data/start";
import StartLayout from "../layouts/StartLayout";
import StartPage from "./StartPage";

type Props = { app: App; example: PersonalExample };

/** Follows what one person does, and what they added themselves. */
export default function StartPersonal({ app, example }: Props) {
  const { list } = example;

  return (
    <StartPage app={app}>
      <StartLayout
        header={<PageHeader {...example.header} isPage />}
        actions={<ActionBar actions={example.actions} hasNoPrimary />}
        areas={[
          { region: "Briefing", content: <Briefing {...example.briefing} /> },
          {
            region: "Suggestions",
            content: <Suggestions suggestions={example.suggestions} />,
          },
          {
            region: "Own section",
            content: <ListSection section={list} note={list.note} />,
          },
        ]}
        side={{
          region: "Often opened",
          content: <LinkList title="Often opened" links={example.often} />,
        }}
      />
    </StartPage>
  );
}
