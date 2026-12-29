import type { ReactNode } from "react";
import type { GuideSection } from "../templates/guides";

/** Free text about the questions behind the choice, in lines that are easy to read. */
export function Guide({ sections }: { sections: GuideSection[] }) {
  return (
    <div className="flex max-w-[65ch] flex-col gap-10 py-10 leading-relaxed">
      {sections.map(({ title, blocks }) => (
        <section key={title} className="flex flex-col gap-3">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
            {title}
          </h2>
          {blocks.map((block, index) =>
            typeof block === "string" ? (
              <p key={index}>{block}</p>
            ) : (
              <List key={index} items={block} />
            )
          )}
        </section>
      ))}
    </div>
  );
}

export function Guidance({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div>
      <h3 className="pb-1.5 font-semibold text-gray-800 dark:text-gray-200">
        {title}
      </h3>
      {children}
    </div>
  );
}

export function List({ items }: { items: string[] }) {
  return (
    <ul className="flex list-disc flex-col gap-1.5 pl-5">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
