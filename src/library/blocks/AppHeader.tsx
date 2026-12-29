import type { ReactNode } from "react";
import SearchField from "./SearchField";

type Props = {
  name: string;
  /** Replaces the closed search field, such as with an open one. */
  search?: ReactNode;
};

/** Name of the app and search, at the top of the main sidebar. */
export default function AppHeader({
  name,
  search = <SearchField shortcut="⌘K" />,
}: Props) {
  return (
    <div className="flex flex-col gap-4 px-3 pb-4 pt-5">
      <p className="px-3 text-sm font-semibold [overflow-wrap:anywhere]">
        {name}
      </p>
      {search}
    </div>
  );
}
