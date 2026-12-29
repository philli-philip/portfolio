import DayChart from "../blocks/DayChart";
import ListSection from "../blocks/ListSection";
import Metrics from "../blocks/Metrics";
import PageHeader from "../blocks/PageHeader";
import type { App } from "../data/app";
import type { OperationsExample } from "../data/start";
import StartLayout from "../layouts/StartLayout";
import StartPage from "./StartPage";

type Props = { app: App; example: OperationsExample };

/** The same page for everyone, about the work and not about the person. */
export default function StartOperations({ app, example }: Props) {
  return (
    <StartPage app={app}>
      <StartLayout
        header={<PageHeader {...example.header} isPage />}
        areas={[
          {
            region: "Key numbers",
            content: <Metrics metrics={example.metrics} />,
          },
          ...example.lists.map((section) => ({
            region: section.title,
            content: <ListSection section={section} />,
          })),
          { region: "Chart", content: <DayChart {...example.chart} /> },
        ]}
      />
    </StartPage>
  );
}
