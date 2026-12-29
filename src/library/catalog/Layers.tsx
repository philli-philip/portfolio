import { cn } from "../../utils/cn";

const layers = [
  {
    title: "Patterns",
    description: "Rules that affect many pages at once.",
    example: "A payment needs the approval of a second person.",
    isCovered: true,
  },
  {
    title: "Page templates",
    description: "Which page fits a task, and what belongs on it.",
    example: "A short form opens in a drawer, a long one has its own page.",
    isCovered: true,
  },
  {
    title: "Components",
    description: "The parts of a page, and how they behave.",
    example: "Buttons, inputs, tables and menus.",
    isCovered: false,
  },
  {
    title: "Tokens",
    description: "The values that carry your brand.",
    example: "Colours, type and spacing.",
    isCovered: false,
  },
];

/** What a product is made of, from the whole down to the details. */
export default function Layers() {
  return (
    <ul className="flex flex-col gap-3 pt-10">
      {layers.map(({ title, description, example, isCovered }) => (
        <li
          key={title}
          className={cn(
            "grid gap-x-8 gap-y-2 rounded-lg border p-5 md:grid-cols-[1fr_2fr_auto] md:items-baseline md:p-6",
            isCovered
              ? "border-gray-300 bg-white dark:border-gray-600 dark:bg-gray-800"
              : "border-dashed border-gray-400 dark:border-gray-500"
          )}
        >
          <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
            {title}
          </h3>
          <div>
            <p className="text-gray-800 dark:text-gray-200">{description}</p>
            <p>{example}</p>
          </div>
          <p
            className={cn(
              // As wide as the longer text, so the columns of all layers line up
              "text-sm md:w-28 md:text-right",
              isCovered && "font-medium text-orange-700 dark:text-orange-400"
            )}
          >
            {isCovered ? "In this library" : "From you"}
          </p>
        </li>
      ))}
    </ul>
  );
}
