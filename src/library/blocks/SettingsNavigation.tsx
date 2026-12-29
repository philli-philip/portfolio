import type { SettingsSection } from "../data/start";
import BackLink from "./BackLink";

type Props = {
  sections: SettingsSection[];
  /** Title of the entry that is open. */
  current: string;
};

/** Replaces the main navigation inside the settings, with a way back at the top. */
export default function SettingsNavigation({ sections, current }: Props) {
  return (
    <nav
      aria-label="Settings"
      className="flex flex-col gap-6 px-3 py-5 text-sm"
    >
      <div className="flex flex-col gap-4 px-3">
        <BackLink label="Main menu" />
        <p className="text-base font-semibold">Settings</p>
      </div>
      {sections.map(({ title, entries }) => (
        <div key={title}>
          <h2 className="px-3 pb-1 font-semibold">{title}</h2>
          <ul>
            {entries.map((entry) => (
              <li key={entry}>
                <a
                  href="#"
                  aria-current={entry === current ? "page" : undefined}
                  className={`block rounded-md px-3 py-2 [overflow-wrap:anywhere] ${
                    entry === current
                      ? "bg-tpl-muted font-medium"
                      : "text-tpl-text-muted"
                  }`}
                >
                  {entry}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}
