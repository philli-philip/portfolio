import { MoreVertical } from "lucide-react";

type Props = {
  /** The first action is the primary one. */
  actions: [string, ...string[]];
};

const button =
  "min-h-[2.5rem] rounded-md px-4 py-2 text-sm font-medium leading-tight";

/** Two actions stay visible, all others move into a menu. */
export default function ActionBar({ actions }: Props) {
  const [primary, secondary, ...more] = actions;

  return (
    <div className="flex flex-wrap gap-2 sm:flex-nowrap">
      <button
        type="button"
        className={`${button} w-full bg-tpl-accent text-tpl-on-accent sm:w-auto`}
      >
        {primary}
      </button>
      {secondary && (
        <button
          type="button"
          className={`${button} grow border border-tpl-border sm:grow-0`}
        >
          {secondary}
        </button>
      )}
      {more.length > 0 && (
        <button
          type="button"
          aria-label="More actions"
          className={`${button} border border-tpl-border px-3 sm:ml-auto`}
        >
          <MoreVertical size={18} aria-hidden />
        </button>
      )}
    </div>
  );
}
