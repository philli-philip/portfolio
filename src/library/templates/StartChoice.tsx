import ActionBar from "../blocks/ActionBar";
import ChoiceList from "../blocks/ChoiceList";
import PageHeader from "../blocks/PageHeader";
import SettingsNavigation from "../blocks/SettingsNavigation";
import type { StartChoiceExample } from "../data/start";
import AppLayout from "../layouts/AppLayout";
import StartLayout from "../layouts/StartLayout";

type Props = { example: StartChoiceExample };

/** Instead of a start page, people choose one of the existing pages in the settings. */
export default function StartChoice({ example }: Props) {
  const { header, settings, choices, actions } = example;

  return (
    <AppLayout
      region="Settings navigation"
      navigation={
        <SettingsNavigation sections={settings} current={header.heading} />
      }
      mobileTitle={header.heading}
    >
      <StartLayout
        header={<PageHeader {...header} isPage />}
        areas={[
          {
            region: "Pages",
            content: (
              <div className="max-w-2xl">
                <ChoiceList
                  name="default-page"
                  label={header.heading}
                  choices={choices}
                />
              </div>
            ),
          },
          { region: "Save", content: <ActionBar actions={actions} /> },
        ]}
      />
    </AppLayout>
  );
}
