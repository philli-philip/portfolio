type Props = { title: string; items: string[]; selected?: string };

/** The list an object was opened from, as context behind a dialog, drawer or search. */
export default function ObjectList({ title, items, selected }: Props) {
  return (
    <div className="p-6">
      <h1 className="pb-4 text-xl font-semibold">{title}</h1>
      <ul className="divide-y divide-tpl-border rounded-lg border border-tpl-border bg-tpl-surface text-sm">
        {(selected ? [selected, ...items] : items).map((item) => (
          <li
            key={item}
            className={`truncate px-4 py-3 ${
              item === selected ? "bg-tpl-muted font-medium" : ""
            }`}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
