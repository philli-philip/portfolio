import { ArrowDown, ArrowUp } from "lucide-react";
import {
  ItemCheckbox,
  ItemFields,
  type ItemsProps,
  ItemMenu,
  ItemStatus,
  ItemValue,
} from "./ItemParts";

const frame = "rounded-lg border border-tpl-border bg-tpl-surface text-sm";

/**
 * A table from `md` upwards, which scrolls sideways if the columns do not fit.
 * Below that each row stacks its attributes.
 */
export default function ItemList(props: ItemsProps) {
  return (
    <>
      <Table {...props} />
      <Rows {...props} />
    </>
  );
}

function Table({
  columns,
  items,
  sort,
  selectable,
  isDescending,
  isInSection,
}: ItemsProps) {
  const Arrow = isDescending ? ArrowDown : ArrowUp;
  const cell = "px-3 py-3";
  const labels = [
    { label: columns.title, isNumber: false },
    ...(columns.status ? [{ label: columns.status, isNumber: false }] : []),
    ...columns.attributes.map(({ label, type }) => ({
      label,
      isNumber: type === "money",
    })),
  ];

  return (
    <div
      className={`${
        isInSection ? "" : frame
      } relative hidden overflow-x-auto md:block`}
    >
      <table
        className={`w-full text-left ${
          // Lines up with the title of the section
          isInSection ? "[&_th:first-child]:pl-6 [&_tr>:last-child]:pr-6" : ""
        }`}
      >
        <thead className="border-b border-tpl-border text-tpl-text-muted">
          <tr>
            {selectable && (
              <th scope="col" className="w-10 py-3 pl-4">
                <ItemCheckbox title="all" />
              </th>
            )}
            {labels.map(({ label, isNumber }, index) => (
              <th
                key={label}
                scope="col"
                aria-sort={
                  label !== sort
                    ? undefined
                    : isDescending
                    ? "descending"
                    : "ascending"
                }
                className={`${cell} font-medium ${
                  index === 0 ? "w-[28%]" : ""
                } ${isNumber ? "text-right" : ""}`}
              >
                {label}
                {label === sort && (
                  <Arrow size={14} aria-hidden className="ml-1 inline" />
                )}
              </th>
            ))}
            {selectable && (
              <th scope="col" className="w-12">
                <span className="sr-only">Actions</span>
              </th>
            )}
          </tr>
        </thead>
        <tbody className="divide-y divide-tpl-border">
          {items.map(({ title, status, fields }) => (
            <tr key={title} className="align-top">
              {selectable && (
                <td className="py-3 pl-4">
                  <ItemCheckbox title={title} />
                </td>
              )}
              <th scope="row" className={`${cell} font-medium`}>
                <a href="#">{title}</a>
              </th>
              {columns.status && (
                <td className={cell}>
                  <ItemStatus status={status} />
                </td>
              )}
              {columns.attributes.map(({ key, type }, index) => (
                <td
                  key={key}
                  className={`${cell} ${
                    type === "money" ? "text-right tabular-nums" : ""
                  } ${
                    // Broken over two lines, a number is easily misread.
                    type === "money" || type === "date"
                      ? "whitespace-nowrap"
                      : ""
                  }`}
                >
                  <div className="line-clamp-2">
                    <ItemValue field={fields[index]} />
                  </div>
                </td>
              ))}
              {selectable && (
                <td className="py-3 pr-2">
                  <ItemMenu title={title} />
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Rows({ columns, items, selectable, isInSection }: ItemsProps) {
  return (
    <ul
      className={`${
        isInSection ? "" : frame
      } divide-y divide-tpl-border md:hidden`}
    >
      {items.map(({ title, status, fields }) => (
        <li
          key={title}
          className={`flex gap-3 px-4 py-3 ${isInSection ? "sm:px-6" : ""}`}
        >
          {selectable && <ItemCheckbox title={title} />}
          <div className="flex min-w-0 grow flex-col gap-2">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <a href="#" className="font-medium [overflow-wrap:anywhere]">
                {title}
              </a>
              {columns.status && <ItemStatus status={status} />}
            </div>
            <ItemFields columns={columns.attributes} fields={fields} />
          </div>
          {selectable && <ItemMenu title={title} />}
        </li>
      ))}
    </ul>
  );
}
